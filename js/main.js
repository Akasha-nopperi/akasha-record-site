const html = document.documentElement;
const themeButton = document.querySelector('#theme');
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(value) {
  html.dataset.theme = value;
  themeButton?.setAttribute('aria-pressed', String(value === 'dark'));
  themeButton?.setAttribute(
    'aria-label',
    value === 'dark' ? 'ライトモードに切り替え' : 'ダークモードに切り替え'
  );
  if (themeColor) {
    themeColor.content = value === 'dark' ? '#1c191d' : '#ffffff';
  }
}

// The initial theme is set by the inline script in index.html before first
// paint; here we only sync the button state and handle toggling.
setTheme(html.dataset.theme === 'dark' ? 'dark' : 'light');

themeButton?.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try {
    localStorage.setItem('akasha-theme', next);
  } catch {
    // Storage may be unavailable (e.g. private browsing); theme still applies.
  }
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const dialog = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxCaption = document.querySelector('#lightbox-caption');

if (dialog && lightboxImage && lightboxCaption) {
  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      const thumb = button.querySelector('img');
      lightboxImage.src = button.dataset.lightbox;
      lightboxImage.alt = thumb?.alt || '拡大画像';
      lightboxCaption.textContent =
        button.dataset.caption ||
        button.querySelector('b')?.textContent ||
        thumb?.alt ||
        '';
      dialog.showModal();
    });
  });

  document
    .querySelector('#close-lightbox')
    ?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => lightboxImage.removeAttribute('src'));
}
