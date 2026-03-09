Use this folder for images you import into React components (they will be bundled by the build).

Recommended usage:

- Import in JS/JSX:
  import logo from '../assets/images/logo.png';
  <img src={logo} alt="Logo" />

- Use in CSS (import/URL handled by bundler):
  .hero { background-image: url('../assets/images/hero.jpg'); }

Why use this folder?
- Images placed here are processed by the build (hashing, optimization depending on your toolchain).
- Preferred for icons, component-level images, and assets you import directly.

Naming and tips:
- Use lowercase, hyphens, and descriptive names: riverton-dairy-hero.jpg
- Keep multiple sizes (e.g., logo@1x.png, logo@2x.png) or use responsive images srcset
- Optimize images for web to reduce bundle size (compress, appropriate format)

