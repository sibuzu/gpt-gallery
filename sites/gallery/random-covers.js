// Each gallery maintains its own list during its normal build.
document.querySelectorAll('.gallery').forEach(async (gallery) => {
  const cover = gallery.querySelector('.cover');
  const base = new URL(gallery.href);
  try {
    const response = await fetch(new URL('/latest-manifest.json', base), { cache: 'no-store' });
    if (!response.ok) return;
    const manifest = await response.json();
    if (!Array.isArray(manifest.images)) return;
    // Only use image paths within the gallery that supplied the list.
    const paths = manifest.images.filter((path) => typeof path === 'string' && path.startsWith('images/'));
    if (!paths.length) return;
    const path = paths[Math.floor(Math.random() * paths.length)];
    const url = new URL(path.split('/').map(encodeURIComponent).join('/'), base);
    if (url.origin !== base.origin || !url.pathname.startsWith('/images/')) return;
    const image = new Image();
    image.onload = () => { cover.src = url.href; };
    image.src = url.href;
  } catch (_) {
    // Keep the existing fallback when a gallery is temporarily unavailable.
  }
});
