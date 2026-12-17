import LearninglVideo from '../assets/video/video-5.mp4';

const cardAscetic = document.querySelector<HTMLElement>('.card-ascetic');
const btnClose = document.querySelector<HTMLElement>('.btn');
const showTemplates = () => {
    if (!cardAscetic || !btnClose) return;
    cardAscetic.style.display = 'block';
    btnClose.style.display = 'block';   
};

if (new URLSearchParams(window.location.search).has('showTemplates')) {
  showTemplates();
}
btnClose?.addEventListener('click', () => {
    const params = new URLSearchParams(window.location.search);
    const from = params.get('from');
    if (from === 'buttons') {
        sessionStorage.setItem('openBurgerMenu', 'true');
        window.location.href = './index.html';
    }
});
// Отправляет шаблоны в форму при нажатии на кнопки
document.querySelectorAll<HTMLButtonElement>('.template-use').forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCard = button.closest<HTMLElement>('.template-card');
    if (!selectedCard) return;

    document.querySelectorAll('.template-card').forEach((card) => {
      card.classList.remove('selected');
      card.querySelector('.template-use')!.textContent = 'Обрати';
    });   
  });
});
// Обучающее видео
const btnVideo =  document.querySelector<HTMLButtonElement>('.btn-video'); 
btnVideo?.addEventListener('click', () => {
  video();
})
function video() {
  const overlay = document.createElement('div');
  overlay.className = 'video-overlay';

  overlay.innerHTML = `
    <div class="video-modal">
      <button class="close-video">✖</button>
      <video controls autoplay playsinline>
        <source src="${LearninglVideo}" type="video/mp4">
      </video>
    </div>
  `;
  document.body.append(overlay);
    const closeVideo = overlay.querySelector('.close-video');
  closeVideo?.addEventListener('click', () => {
    overlay.remove();
  });
}

