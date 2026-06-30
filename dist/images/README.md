Use this folder for truly static assets you want available at predictable URLs.

Access pattern:
- <img src="/images/hero-large.jpg" alt="Hero" />
- Or using PUBLIC_URL in code: process.env.PUBLIC_URL + '/images/hero-large.jpg'

When to use this folder:
- Large background images or files you don't want bundled or processed by the build.
- Files you want to reference from meta tags or static HTML (e.g., in public/index.html).

Notes:
- Files here are served as-is; filenames are not hashed by the build.
- Good for CMS-ish or user-uploaded static assets you place manually.

