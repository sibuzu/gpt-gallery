// Each gallery maintains its own list during its normal build.
const coverRefreshInterval = 60_000;

document.querySelectorAll('.gallery').forEach((gallery) => {
  const cover = gallery.querySelector('.cover');
  const base = new URL(gallery.href);
  const manifestUrl = new URL('/latest-manifest.json', base);
  let currentPath;
  let refreshing = false;

  async function refreshCover() {
    if (refreshing) return;
    refreshing = true;

    try {
      const response = await fetch(manifestUrl, { cache: 'no-store' });
      if (!response.ok) return;
      const manifest = await response.json();
      if (!Array.isArray(manifest.images)) return;
      const paths = manifest.images.filter((path) =>
        typeof path === 'string' && path.startsWith('images/') && path !== currentPath
      );
      if (!paths.length) return;

      const path = paths[Math.floor(Math.random() * paths.length)];
      const url = new URL(path.split('/').map(encodeURIComponent).join('/'), base);
      if (url.origin !== base.origin || !url.pathname.startsWith('/images/')) return;

      const image = new Image();
      image.src = url.href;
      await image.decode();
      cover.src = url.href;
      currentPath = path;
    } catch {
      // Keep the displayed cover when the next one is unavailable.
    } finally {
      refreshing = false;
    }
  }

  refreshCover();
  setInterval(refreshCover, coverRefreshInterval);
});
