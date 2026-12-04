const menuBar = document.querySelector<HTMLElement>('#menu-bar');
const menuBarOpen = document.querySelector<HTMLElement>('.menu-barOpen');
const btnBarClose = document.querySelector<HTMLButtonElement>('.btn-barClose');
const blockMenu = document.querySelector<HTMLElement>('.block-menu');



function restoreBurgerMenu(): void {
    const shouldOpenMenu = sessionStorage.getItem('openBurgerMenu');

    if (shouldOpenMenu === 'true') {
        sessionStorage.removeItem('openBurgerMenu');
        openMenuBar();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreBurgerMenu);
} else {
    restoreBurgerMenu();
}

function setMenuOpen(open: boolean): void {
  if (!menuBarOpen) return;
  menuBarOpen.classList.toggle('is-open', open);
  menuBar?.setAttribute('aria-expanded', String(open));
}

export function closeMenuBar(): void {
  setMenuOpen(false);
}

export function openMenuBar(): void {
  if (blockMenu) blockMenu.style.display = 'flex';
  setMenuOpen(true);
}

menuBar?.addEventListener('click', () => {
  if (!menuBarOpen) return;
  const opening = !menuBarOpen.classList.contains('is-open');
  if (opening) {
    openMenuBar();
    return;
  }
  closeMenuBar();
});

btnBarClose?.addEventListener('click', () => {
  closeMenuBar();
});
