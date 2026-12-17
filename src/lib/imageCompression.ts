export interface CompressionResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  wasCompressed: boolean;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Compresses raster images in-browser via Canvas (WebP with JPEG fallback)
 * while preserving the image's natural aspect ratio.
 */
export async function compressImageFile(
  file: File,
  options: { maxDimension?: number; quality?: number } = {}
): Promise<CompressionResult> {
  const maxDimension = options.maxDimension ?? 1400;
  const quality = options.quality ?? 0.82;
  const originalBytes = file.size;

  // Skip SVGs/GIFs or already tiny files (< 40 KB)
  if (
    !file.type.startsWith('image/') ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif' ||
    originalBytes < 40 * 1024
  ) {
    return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Image load failed'));
        image.src = objectUrl;
      });

      const { naturalWidth, naturalHeight } = img;
      if (!naturalWidth || !naturalHeight) {
        return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
      }

      const scale = Math.min(1, maxDimension / Math.max(naturalWidth, naturalHeight));
      const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
      const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const targetMime = file.type === 'image/png' ? 'image/webp' : 'image/webp';
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), targetMime, quality)
      );

      const fallbackBlob =
        blob && blob.size > 0
          ? blob
          : await new Promise<Blob | null>((resolve) =>
              canvas.toBlob((b) => resolve(b), 'image/jpeg', quality)
            );

      if (!fallbackBlob || fallbackBlob.size >= originalBytes) {
        return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
      }

      const ext = fallbackBlob.type === 'image/webp' ? 'webp' : 'jpg';
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload';
      const compressedFile = new File([fallbackBlob], `${baseName}.${ext}`, {
        type: fallbackBlob.type,
        lastModified: Date.now(),
      });

      return {
        file: compressedFile,
        originalBytes,
        compressedBytes: compressedFile.size,
        wasCompressed: true,
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    // Graceful fallback in non-canvas / restricted environments
    return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
  }
}
