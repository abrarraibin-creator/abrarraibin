import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import { CloudinaryImageField } from './components/CloudinaryImageField';
import { AppProvider } from './context/AppContext';
import { DEFAULT_SITE_DATA } from './data/siteData';
import {
  DEFAULT_CLOUDINARY_CLOUD_NAME,
  DEFAULT_CLOUDINARY_UPLOAD_PRESET,
  uploadImageToCloudinary,
} from './lib/api';

describe('Md Abrar Raibin Creator Website', () => {
  it('has every portfolio and studio image file present in public/images', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const heroImage = path.join(publicDir, 'images', 'hero-studio.jpg');
    expect(fs.existsSync(heroImage)).toBe(true);
    expect(fs.statSync(heroImage).size).toBeGreaterThan(10_000);

    for (const item of DEFAULT_SITE_DATA.portfolio) {
      const relativeImg = item.image.replace(/^\//, '');
      const fullPath = path.join(publicDir, relativeImg);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(10_000);
    }
  });

  it('renders homepage with Md Abrar Raibin identity, pillars, portfolio, and calculator', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getAllByText('Md Abrar Raibin').length).toBeGreaterThan(0);
    expect(screen.getByText(DEFAULT_SITE_DATA.profile.heroTitle.en)).toBeInTheDocument();
    expect(screen.getByText('Adobe Stock & Contributor Sites')).toBeInTheDocument();
    expect(screen.getByText('Frosted Glass Ribbons & Iridescent Spheres')).toBeInTheDocument();
  });

  it('switches cleanly between English and Bengali across the site', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const langBtn = screen.getByRole('button', {
      name: /Toggle language between English and Bengali/i,
    });
    fireEvent.click(langBtn);

    expect(screen.getByText(DEFAULT_SITE_DATA.profile.heroTitle.bn)).toBeInTheDocument();
    expect(screen.getAllByText('পোর্টফোলিও').length).toBeGreaterThanOrEqual(2);
    expect(document.documentElement.lang).toBe('bn');

    fireEvent.click(langBtn);
    expect(screen.getByText(DEFAULT_SITE_DATA.profile.heroTitle.en)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('toggles light and dark mode on the root element', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const themeBtn = screen.getByRole('button', { name: /Toggle light and dark theme/i });
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('opens Admin Login Modal on logo double-click and protects /admin when unauthenticated', () => {
    window.history.pushState({}, '', '/');
    const { unmount } = render(<App />);

    // Single click does not open Admin Login
    const brandText = screen.getAllByText('Md Abrar Raibin')[0];
    const logoLink = brandText.closest('a');
    expect(logoLink).not.toBeNull();
    fireEvent.click(logoLink!);
    expect(screen.queryByRole('dialog', { name: /Admin Panel Login/i })).not.toBeInTheDocument();

    // Double click on logo opens Gmail + Password login modal
    fireEvent.doubleClick(logoLink!);
    expect(screen.getByRole('dialog', { name: /Admin Panel Login/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Admin Gmail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
    unmount();

    // Direct navigation to /admin without login shows authentication gate
    window.history.pushState({}, '', '/admin');
    const adminGate = render(<App />);
    expect(screen.getByText('Admin Authentication Required')).toBeInTheDocument();
    expect(screen.queryByText('Master Admin Control Panel')).not.toBeInTheDocument();
    adminGate.unmount();

    // When logged in (session in localStorage), NO Admin label appears on Homepage/Navbar,
    // and double-clicking the logo enters /admin directly without the login modal!
    localStorage.setItem(
      'abrar_admin_session_v1',
      JSON.stringify({
        token: 'fake.jwt.token',
        email: 'mdabrarraibin@gmail.com',
        expiresAt: Date.now() + 60_000,
      })
    );
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.queryByRole('link', { name: /^Admin$/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/^Admin Panel$/i)).not.toBeInTheDocument();

    const savedLogo = screen.getAllByText('Md Abrar Raibin')[0].closest('a')!;
    fireEvent.doubleClick(savedLogo);
    expect(screen.queryByRole('dialog', { name: /Admin Panel Login/i })).not.toBeInTheDocument();
    expect(screen.getByText('Master Admin Control Panel')).toBeInTheDocument();
  });

  it('renders top-right ProfileTiltCard and responds to mouse hover tilt', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const card = screen.getByTestId('profile-tilt-card');
    expect(card).toBeInTheDocument();

    Object.defineProperty(card, 'getBoundingClientRect', {
      value: () => ({ left: 0, top: 0, width: 400, height: 300, right: 400, bottom: 300 }),
    });
    fireEvent.mouseMove(card, { clientX: 320, clientY: 60 });
    const inner = card.querySelector('.liquid-glass') as HTMLElement;
    expect(inner.style.transform).toContain('rotateX');
    expect(inner.style.transform).toContain('rotateY');

    fireEvent.mouseLeave(card);
    expect(inner.style.transform).toContain('rotateX(0deg) rotateY(0deg)');
  });

  it('opens and closes portfolio modal with specs and SEO keywords', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const cardHeading = screen.getByText('Frosted Glass Ribbons & Iridescent Spheres');
    fireEvent.click(cardHeading);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('4000 × 3000 px • High-Res JPG / PNG')).toBeInTheDocument();
    expect(screen.getByText('#glassmorphism')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('updates EarningCalculator estimates dynamically when sliders change', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByText('480')).toBeInTheDocument();
    const uploadSlider = screen.getByLabelText(/Approved Assets Uploaded \/ Month/i);
    fireEvent.change(uploadSlider, { target: { value: '100' } });
    expect(screen.getByText('1,200')).toBeInTheDocument();
  });

  it('supports Portfolio filtering, YouTube topic suggestions, Guides detail, and Contact form', () => {
    window.history.pushState({}, '', '/portfolio');
    const { unmount } = render(<App />);
    const searchInput = screen.getByPlaceholderText(/Search assets/i);
    fireEvent.change(searchInput, { target: { value: 'Botanical' } });
    expect(screen.getByText('Terracotta Botanical Arches & Gold Rings')).toBeInTheDocument();
    expect(screen.queryByText('Isometric Modular Cloud Workspace')).not.toBeInTheDocument();
    unmount();

    window.history.pushState({}, '', '/youtube');
    const ytRender = render(<App />);
    const topicInput = screen.getByPlaceholderText(/How to withdraw Adobe Stock/i);
    fireEvent.change(topicInput, { target: { value: 'Adobe Stock AI guidelines 2026' } });
    fireEvent.click(screen.getByRole('button', { name: /Submit Topic/i }));
    expect(screen.getByText('Adobe Stock AI guidelines 2026')).toBeInTheDocument();
    ytRender.unmount();

    window.history.pushState({}, '', '/blog/getting-approved-adobe-stock-beginners');
    const blogRender = render(<App />);
    expect(
      screen.getByText('How Beginners Can Consistently Get Approved on Adobe Stock')
    ).toBeInTheDocument();
    blogRender.unmount();

    window.history.pushState({}, '', '/contact');
    render(<App />);
    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Test Client' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'client@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Interested in custom thumbnail graphics!' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText('Message saved successfully!')).toBeInTheDocument();
  });

  it('displays About Me, WhatsApp, Gmail, natural-size ProfileTiltCard, and animated Foreign Client Feedback', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const fb of DEFAULT_SITE_DATA.testimonials) {
      const fullPath = path.join(publicDir, fb.avatar.replace(/^\//, ''));
      expect(fs.existsSync(fullPath)).toBe(true);
    }

    window.history.pushState({}, '', '/');
    render(<App />);

    // About Me section + WhatsApp + Gmail
    expect(screen.getByText('ABOUT ME')).toBeInTheDocument();
    expect(screen.getByText(/WhatsApp: \+8801867885092/)).toBeInTheDocument();
    expect(screen.getAllByText('mdabrarraibin@gmail.com').length).toBeGreaterThan(0);

    // ProfileTiltCard uses natural aspect ratio (object-contain, no forced crop)
    const tiltCard = screen.getByTestId('profile-tilt-card');
    const profileImg = tiltCard.querySelector('img') as HTMLImageElement;
    expect(profileImg.className).toContain('object-contain');

    // Foreign Client Feedback marquee + Pause/Resume toggle
    expect(screen.getByText('GLOBAL CLIENT FEEDBACK')).toBeInTheDocument();
    expect(screen.getAllByText('Daniel Mercer').length).toBeGreaterThan(0);
    expect(screen.getAllByText('United States').length).toBeGreaterThan(0);

    const toggleAnimBtn = screen.getByRole('button', { name: /Pause Animation/i });
    fireEvent.click(toggleAnimBtn);
    expect(screen.getByRole('button', { name: /Resume Animation/i })).toBeInTheDocument();
  });

  it('allows adding new Foreign Client Feedback in Admin Panel', async () => {
    localStorage.setItem(
      'abrar_admin_session_v1',
      JSON.stringify({
        token: 'fake.jwt.token',
        email: 'mdabrarraibin@gmail.com',
        expiresAt: Date.now() + 60_000,
      })
    );
    window.history.pushState({}, '', '/admin');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Client Feedback/i }));
    fireEvent.change(screen.getByPlaceholderText(/Client Name/i), {
      target: { value: 'Elena Rostova' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Country \(USA\)/i), {
      target: { value: 'Australia' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Feedback Quote/i), {
      target: { value: 'Outstanding creative delivery!' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Add & Publish Feedback/i }));

    await waitFor(() => {
      expect(screen.getByText(/Elena Rostova/)).toBeInTheDocument();
    });
  });

  it('uses configured Cloudinary defaults and triggers auto-save callback on image upload', async () => {
    expect(DEFAULT_CLOUDINARY_CLOUD_NAME).toBe('hmojhfbu');
    expect(DEFAULT_CLOUDINARY_UPLOAD_PRESET).toBe('abrarraibin');

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        secure_url: 'https://res.cloudinary.com/hmojhfbu/image/upload/auto-saved.webp',
        public_id: 'auto-saved',
        width: 800,
        height: 1000,
      }),
    });
    const prevFetch = globalThis.fetch;
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    try {
      const file = new File(['abc'], 'passport.jpg', { type: 'image/jpeg' });
      const res = await uploadImageToCloudinary(file, null);
      expect(res.secureUrl).toBe('https://res.cloudinary.com/hmojhfbu/image/upload/auto-saved.webp');

      const onChange = vi.fn();
      const onAutoSave = vi.fn();
      const { container } = render(
        <AppProvider>
          <CloudinaryImageField
            label="Profile Photo"
            value=""
            onChange={onChange}
            onAutoSave={onAutoSave}
          />
        </AppProvider>
      );
      const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          'https://res.cloudinary.com/hmojhfbu/image/upload/auto-saved.webp'
        );
        expect(onAutoSave).toHaveBeenCalledWith(
          'https://res.cloudinary.com/hmojhfbu/image/upload/auto-saved.webp'
        );
      });
    } finally {
      globalThis.fetch = prevFetch;
    }
  });
});
