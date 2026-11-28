const menuBar = document.querySelector<HTMLElement>('#menu-bar');
const menuBarOpen = document.querySelector<HTMLElement>('.menu-barOpen');
const btnBarClose = document.querySelector<HTMLButtonElement>('.btn-barClose');

menuBar?.addEventListener('click', () => {
  if (!menuBarOpen) return;
  menuBarOpen.style.opacity = '1';
  menuBarOpen.style.visibility = 'visible';
  menuBarOpen.style.pointerEvents = 'auto';
});

btnBarClose?.addEventListener('click', () => {
  if (!menuBarOpen) return;
  menuBarOpen.style.opacity = '0';
  menuBarOpen.style.visibility = 'hidden';
  menuBarOpen.style.pointerEvents = 'none';
});
