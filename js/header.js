document.addEventListener('DOMContentLoaded', async () => {
  const mount = document.getElementById('site-header');
  if (!mount) return;
  try {
    const res = await fetch('components/header.html');
    mount.outerHTML = await res.text();
  } catch (e) {
    console.error('Не удалось загрузить шапку', e);
  }
});