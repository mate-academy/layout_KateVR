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
      const dialog = link.closest('dialog');

      if (dialog && dialog.open) {
        event.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));

        dialog.close();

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
