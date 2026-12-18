(() => {
  const dialog = document.getElementById('releaseDescription');
  const title = document.getElementById('releaseDescriptionTitle');
  const text = document.getElementById('releaseDescriptionText');
  const close = document.getElementById('releaseDescriptionClose');
  let opener;

  document.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-release-description]');
    if (!trigger || dialog.open) return;
    opener = trigger;
    title.textContent = trigger.dataset.descriptionTitle || trigger.closest('.episode-info').querySelector('h2').textContent;
    text.textContent = trigger.dataset.releaseDescription;
    text.parentElement.scrollTop = 0;
    dialog.showModal();
  });

  close.addEventListener('click', () => dialog.close());
  let pressedOutside = false;
  function outside(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  }
  dialog.addEventListener('pointerdown', event => { pressedOutside = outside(event); });
  dialog.addEventListener('click', event => {
    if (pressedOutside && outside(event)) dialog.close();
    pressedOutside = false;
  });
  dialog.addEventListener('close', () => {
    if (opener?.isConnected) opener.focus({preventScroll: true});
    opener = undefined;
  });
  window.addEventListener('hashchange', () => {
    if (dialog.open) dialog.close();
  });
})();
