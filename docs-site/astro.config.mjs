import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Set DOCS_BASE=/repository-name/ when hosting under a subpath.
export default defineConfig({
  site: process.env.DOCS_SITE || undefined,
  base: process.env.DOCS_BASE || '/',
  integrations: [starlight({
    title: 'TINY11 / DOCS',
    description: 'Hướng dẫn build Tiny11, cấu hình an toàn và thử nghiệm Flow Lab.',
    defaultLocale: 'root',
    locales: { root: { label: 'Tiếng Việt', lang: 'vi' } },
    logo: { src: './src/assets/mark.svg', alt: '' },
    favicon: '/favicon.svg',
    customCss: ['./src/styles/custom.css'],
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/MoLik-Labs/TINY11-AUTOMATION' }],
    editLink: { baseUrl: 'https://github.com/MoLik-Labs/TINY11-AUTOMATION/edit/main/docs-site/' },
    sidebar: [
      { label: 'Bắt đầu', items: ['bat-dau/tong-quan', 'bat-dau/chon-profile'] },
      { label: 'Tạo ISO', items: ['build/github-actions', 'build/custom-iso', 'build/local', 'build/kiem-thu'] },
      { label: 'Profile & an toàn', items: ['profiles/standard', 'profiles/core-nano'] },
      { label: 'Phòng thử nghiệm', items: ['lab/pico', 'lab/flow'] },
      { label: 'Dự án', items: ['du-an/phan-phoi', 'du-an/dong-gop'] },
    ],
  })],
  // Only the hosted preview domain is added to Vite's default host allowlist.
  vite: { server: { allowedHosts: ['.e2b.app'] }, preview: { allowedHosts: ['.e2b.app'] } },
});
