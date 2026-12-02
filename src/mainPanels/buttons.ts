

import { closeMenuBar, openMenuBar } from '../componetsIndex/menu-bar';

const btnApp = document.querySelector<HTMLButtonElement>('.btn-app');
const btnComments = document.querySelector<HTMLButtonElement>('.btn-comments');
const btnBarClose = document.querySelector<HTMLButtonElement>('.btn-barClose');
const temple = document.querySelector<HTMLButtonElement>('.temple');
const returned = document.querySelector<HTMLButtonElement>('.returned');

const infoBlock = document.querySelector<HTMLElement>('.info-block');
const comments = document.querySelector<HTMLElement>('.comments');
const privacyView = document.querySelector<HTMLElement>('#privacy-view');
const blockMenu = document.querySelector<HTMLElement>('.block-menu');
const Subscrip = document.querySelector<HTMLElement>('.Subscrip');
const btnSupport = document.querySelector<HTMLButtonElement>('.btn-support');
const donatBlock = document.querySelector<HTMLElement>('.donat-block');
const container = document.querySelector<HTMLElement>('.container');
const contact = document.querySelector<HTMLElement>('.contact');
const btnContact = document.querySelector<HTMLButtonElement>('.btn-contact');
const reg = document.querySelector<HTMLButtonElement>('#reg');
const btnSub = document.querySelector<HTMLButtonElement>('.btn-sub');
const subscrip = document.querySelector<HTMLElement>('.subscrip');

const contentPanels = [infoBlock, comments, contact, donatBlock, privacyView, subscrip]
    .filter((panel): panel is HTMLElement => panel !== null);

function hideContentPanels(): void {
    contentPanels.forEach((panel) => { panel.style.display = 'none'; });
}

function openContentPanel(panel: HTMLElement, display: 'flex' | 'block' = 'flex'): void {
    hideContentPanels();
    panel.style.display = display;
    if (blockMenu) blockMenu.style.display = 'none';
    if (container) container.style.display = 'none';
    if (reg) reg.style.display = 'flex';
    closeMenuBar();
}

function returnToBurgerMenu(): void {
    hideContentPanels();
    if (container) container.style.display = 'none';
    if (reg) reg.style.display = 'flex';
    openMenuBar();
}

function returnToHomePage(): void {
    hideContentPanels();
    if (blockMenu) blockMenu.style.display = 'none';
    if (container) container.style.display = 'flex';
    if (reg) reg.style.display = 'flex';
    closeMenuBar();
}

btnBarClose?.addEventListener('click', returnToHomePage);



btnSupport?.addEventListener('click', () => {
    if (donatBlock) openContentPanel(donatBlock);
})

subscrip?.addEventListener('click', () => {
    alert('Цей розділ перебуває у розробці')
})

Subscrip?.addEventListener('click', () => {
    if (subscrip) openContentPanel(subscrip);
})

btnSub?.addEventListener('click', () => {
    returnToBurgerMenu();
})

//Про додаток
btnApp?.addEventListener('click', () => {
    if (infoBlock) openContentPanel(infoBlock);
})
//Назад
document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const btn = event.target.closest<HTMLElement>('.back');
    if (!btn || privacyView?.contains(btn)) return;

    if (!contentPanels.some((panel) => panel.contains(btn))) return;
    returnToBurgerMenu();
});

//Коменти
btnComments?.addEventListener('click', () => {
    if (comments) openContentPanel(comments, 'block');
})
//Контакти
btnContact?.addEventListener('click', () => {
    if (contact) openContentPanel(contact);
})
//Шаблони
temple?.addEventListener('click', () => {
      window.location.href = './example.html?from=buttons&showTemplates=1';
})
// Назад общая
returned?.addEventListener('click', () => {
        window.location.href = './index.html';   
});

const savetemple = document.querySelector<HTMLElement>('.savetemple');

savetemple?.addEventListener('click', () => {
    window.location.href = './ascetic.html?from=buttons';
});
