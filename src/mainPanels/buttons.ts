

import { closeMenuBar } from '../componetsIndex/menu-bar';

const btnApp = document.querySelector<HTMLButtonElement>('.btn-app');
const btnComments = document.querySelector<HTMLButtonElement>('.btn-comments');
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
const menuBarOpen = document.querySelector<HTMLElement>('.menu-barOpen');
const contact = document.querySelector<HTMLElement>('.contact');
const btnContact = document.querySelector<HTMLButtonElement>('.btn-contact');
const reg = document.querySelector<HTMLButtonElement>('#reg');


btnSupport?.addEventListener('click', () => {
    if (!donatBlock || !blockMenu || !container || !menuBarOpen || !reg) return;
    if (infoBlock) infoBlock.style.display = 'none';
    if (comments) comments.style.display = 'none';
    if (contact) contact.style.display = 'none';
    if (privacyView) privacyView.style.display = 'none';
    donatBlock.style.display = 'flex';
    blockMenu.style.display = 'none';
    container.style.display = 'none';
    closeMenuBar();
    reg.style.display = 'flex';
})

Subscrip?.addEventListener('click', () => {
    alert('Цей розділ перебуває в розробці.');
})

//Про додаток
btnApp?.addEventListener('click', () => {
    if(!infoBlock || !blockMenu || !container || !menuBarOpen || !reg) return      
    if (comments) comments.style.display = 'none';
    if (contact) contact.style.display = 'none';
    if (privacyView) privacyView.style.display = 'none';
    if (donatBlock) donatBlock.style.display = 'none';
    infoBlock.style.display = 'flex';
    blockMenu.style.display = 'none'; 
    container.style.display = 'none';
    closeMenuBar();
    reg.style.display = 'flex';
})
//Назад
document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const btn = event.target.closest<HTMLElement>('.back');
    if (!btn || privacyView?.contains(btn)) return;

    if (donatBlock && donatBlock.contains(btn)) {
        donatBlock.style.display = 'none';
        if (blockMenu) blockMenu.style.display = 'flex';
        if (container) container.style.display = 'flex';
        if (reg) reg.style.display = 'flex';
        return;
    }
    if(!infoBlock || !container || !blockMenu || !comments || !contact || !reg) return;
    infoBlock.style.display = 'none';
    container.style.display = 'flex';
    blockMenu.style.display = 'flex';
    comments.style.display = 'none';
    contact.style.display = 'none';
    reg.style.display = 'flex';
});

//Коменти
btnComments?.addEventListener('click', () => {
    if(!comments || !blockMenu ||!container || !menuBarOpen || !reg) return;
    if (infoBlock) infoBlock.style.display = 'none';
    if (contact) contact.style.display = 'none';
    if (privacyView) privacyView.style.display = 'none';
    if (donatBlock) donatBlock.style.display = 'none';
    comments.style.display = 'block';
    blockMenu.style.display = 'none';
    container.style.display = 'none';
    closeMenuBar();
     reg.style.display = 'flex';
})
//Контакти
btnContact?.addEventListener('click', () => {
    if(!contact || !blockMenu ||!container ||  !menuBarOpen || !container || !reg ) return;
    if (infoBlock) infoBlock.style.display = 'none';
    if (comments) comments.style.display = 'none';
    if (privacyView) privacyView.style.display = 'none';
    if (donatBlock) donatBlock.style.display = 'none';
    contact.style.display = 'flex';
    blockMenu.style.display = 'none';
    container.style.display = 'none';
    closeMenuBar();
    reg.style.display = 'flex';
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
