const VIDEO_ID = 'trC_Q48LERE';

export function initDialogs() {
  const videoDialog = document.getElementById('dialog-video');
  const videoIframe = videoDialog
    ? videoDialog.querySelector('.video__iframe')
    : null;

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-dialog-open]');

    if (opener) {
      const id = opener.dataset.dialogOpen;
      const dialog = document.getElementById(`dialog-${id}`);

      if (dialog) {
        document.querySelectorAll('dialog[open]').forEach((openDialog) => {
          if (openDialog !== dialog) {
            openDialog.close();
          }
        });

        if (id === 'video' && videoIframe) {
          videoIframe.src = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;
        }

        dialog.showModal();
      }

      return;
    }

    const closer = event.target.closest('[data-dialog-close]');

    if (closer) {
      closer.closest('dialog').close();
      return;
    }

    const link = event.target.closest('a[href^="#"]');

    if (link) {
      const hash = link.getAttribute('href');
      const dialog = link.closest('dialog');
      const isOpen = Boolean(dialog && dialog.open);
      const isHome = link.hasAttribute('data-home');

      if (hash === '#' && !isHome) {
        event.preventDefault();

        return;
      }

      if (isOpen || isHome) {
        event.preventDefault();
      }

      if (isOpen) {
        dialog.close();
      }

      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.querySelector(hash);

        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog && dialog.id !== 'dialog-order') {
        dialog.close();
      }
    });
  });

  if (videoDialog) {
    videoDialog.addEventListener('close', () => {
      if (videoIframe) {
        videoIframe.src = '';
      }
    });
  }
}
