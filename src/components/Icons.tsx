export function YouTubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="4.5" width="20" height="15" rx="4.2" fill="currentColor" />
      <path d="M10 9.2L15.5 12L10 14.8V9.2Z" fill="#ffffff" />
    </svg>
  );
}
