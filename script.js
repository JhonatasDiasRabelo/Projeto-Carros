let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');

let container = document.querySelector('.container');
let items = container.querySelectorAll('.list .item');

let indicator = document.querySelector('.indicators');
let dots = indicator.querySelectorAll('ul li');
let numberDisplay = indicator.querySelector('.number');

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

function setSlider() {
    // Remove a classe active do item atual
    let itemOld = container.querySelector('.list .item.active');
    if (itemOld) itemOld.classList.remove('active');

    // Remove a classe active da barrinha atual
    let dotOld = indicator.querySelector('ul li.active');
    if (dotOld) dotOld.classList.remove('active');

    // Ativa o novo item e a nova barrinha
    items[active].classList.add('active');
    dots[active].classList.add('active');

    // Atualiza o número (01, 02, 03...)
    numberDisplay.textContent = `0${active + 1}`;
}

nextButton.onclick = () => {
    active = active + 1 > lastPosition ? firstPosition : active + 1;
    setSlider();
};

prevButton.onclick = () => {
    active = active - 1 < firstPosition ? lastPosition : active - 1;
    setSlider();
};