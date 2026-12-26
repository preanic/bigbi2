const buttons = document.querySelectorAll('.sandwich-btn');
const saveBtn = document.getElementById('saveBtn');
const menu = document.getElementById('bigbi_day_menu');

const sandwichDayImage = document.getElementById('sandwichDayImage');
const bigComboImage = document.getElementById('bigComboImage');
const meatComboImage = document.getElementById('meatComboImage');
const seafoodComboImage = document.getElementById('seafoodComboImage');
const vcComboImage = document.getElementById('vcComboImage');

bigComboImage.src = getImagePath(`2/big_combo/1.png`);
meatComboImage.src = getImagePath(`2/meat_combo/1.png`);
seafoodComboImage.src = getImagePath(`2/seafood_combo/1.png`);
vcComboImage.src = getImagePath(`2/vc_combo/1.png`);

// По умолчанию выбран первый BIGBI
let selectedId = buttons[0].dataset.id;

function showBigbiDayMenu() {
  menu.style.display = 'block';
}

function selectButton(id) {
  selectedId = id;

  buttons.forEach(button => {
    button.classList.toggle('active', button.dataset.id === id);
  });
}

function getImagePath(path) {
  const orientation = localStorage.getItem('menuOrientation') || 'landscape';

  return `screens/${orientation}/${path}`;
}

function updateMenuImages(id) {
  // BIGBI дня
  sandwichDayImage.src = getImagePath(`2/bigbi_day/${id}.png`);

  // Возвращаем все комбо к изображениям по умолчанию
  bigComboImage.src = getImagePath(`2/big_combo/1.png`);
  meatComboImage.src = getImagePath(`2/meat_combo/1.png`);
  seafoodComboImage.src = getImagePath(`2/seafood_combo/1.png`);
  vcComboImage.src = getImagePath(`2/vc_combo/1.png`);

  // Подменяем нужное комбо
  switch (id) {
    case '2':
      meatComboImage.src = getImagePath(`2/meat_combo/2.png`);
      break;
    case '3':
      bigComboImage.src = getImagePath(`2/big_combo/2.png`);
      break;
    case '5':
      seafoodComboImage.src = getImagePath(`2/seafood_combo/2.png`);
      break;
    case '10':
      vcComboImage.src = getImagePath(`2/vc_combo/2.png`);
      break;
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    selectButton(button.dataset.id);
  });
});

saveBtn.addEventListener('click', () => {
  updateMenuImages(selectedId);
  menu.style.display = 'none';
});

// Подсветить первую кнопку при загрузке страницы
selectButton(selectedId);
