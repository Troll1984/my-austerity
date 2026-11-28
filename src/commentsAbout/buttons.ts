

const btnApp = document.querySelector<HTMLButtonElement>('.btn-app');
const btnComments = document.querySelector<HTMLButtonElement>('.btn-comments');
const temple = document.querySelector<HTMLButtonElement>('.temple');
const returned = document.querySelector<HTMLButtonElement>('.returned');

const infoBlock = document.querySelector<HTMLElement>('.info-block');
const comments = document.querySelector<HTMLElement>('.comments');
const back = document.querySelectorAll<HTMLElement>('.back');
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
     if(!donatBlock || !blockMenu) return;
    donatBlock.style.display = 'flex';
    blockMenu.style.display = 'none';
})

Subscrip?.addEventListener('click', () => {
    alert('Цей розділ перебуває в розробці.');
})

//Про додаток
btnApp?.addEventListener('click', () => {
    if(!infoBlock || !blockMenu || !container || !menuBarOpen || !reg) return      
    infoBlock.style.display = 'flex';
    blockMenu.style.display = 'none'; 
    container.style.display = 'none';
    menuBarOpen.style.opacity = '0';
    menuBarOpen.style.visibility = 'hidden';
    reg.style.display = 'flex';
})
//Назад
back?.forEach((btn) => {
    btn.addEventListener('click', () => {  
         if (donatBlock && donatBlock.contains(btn)) {
            donatBlock.style.display = 'none';
            if (blockMenu) blockMenu.style.display = 'flex';
            return;
         }
         if(!infoBlock || !container || !blockMenu ||  !comments || !contact || !reg) return     
       infoBlock.style.display = 'none';
       container.style.display = 'block';  
       blockMenu.style.display = 'flex';      
       comments.style.display = 'none'  
       contact.style.display = 'none';
       reg.style.display = 'flex';
        })
    });

//Коменти
btnComments?.addEventListener('click', () => {
    if(!comments || !blockMenu ||!container || !menuBarOpen || !reg) return;
    comments.style.display = 'block';
    blockMenu.style.display = 'none';
    container.style.display = 'none';
    menuBarOpen.style.opacity = '0';
    menuBarOpen.style.visibility = 'hidden';
     reg.style.display = 'flex';
})
//Контакти
btnContact?.addEventListener('click', () => {
    if(!contact || !blockMenu ||!container ||  !menuBarOpen || !container || !reg ) return;
    contact.style.display = 'flex';
    blockMenu.style.display = 'none';
    container.style.display = 'none';
    menuBarOpen.style.opacity = '0';
    menuBarOpen.style.visibility = 'hidden';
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
