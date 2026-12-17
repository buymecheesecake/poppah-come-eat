const pages = [
  { file: 'cover', title: 'Cover', alt: 'POPPAH, Come EAT! Pigu’s recipes, written down as we go. Author: Pigu.' },
  { file: 'preface', title: 'Preface' },
  { file: 'chicken', title: 'Chicken & mushrooms' },
  { file: 'tomato', title: 'Tomato & eggs' },
  { file: 'dumplings', title: 'Dumplings' },
  { file: 'steamed-egg', title: 'Steamed egg' },
  { file: 'beans', title: 'Garlic chili green beans' },
  { file: 'closing', title: 'Closing page', alt: 'to be continued..' }
];

const art = page => 'art/' + page.file + '.png?v=scallions';
const page = document.querySelector('#page');
const book = document.querySelector('.book');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const counter = document.querySelector('#counter');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let turning = false;

function makeContent(entry) {
  const img = new Image();
  img.src = art(entry);
  img.alt = entry.alt || entry.title;
  img.draggable = false;
  if (entry.file !== 'cover') return img;
  const photo = new Image();
  photo.src = 'art/cover-photo.webp';
  photo.alt = '';
  photo.draggable = false;
  photo.className = 'cover-photo';
  const cover = document.createDocumentFragment();
  cover.append(img, photo);
  return cover;
}

function render() {
  const entry = pages[index];
  page.replaceChildren(makeContent(entry));
  counter.textContent = `${entry.title} · ${index + 1} / ${pages.length}`;
  back.disabled = index === 0;
  next.disabled = index === pages.length - 1;
}

async function turn(direction) {
  const target = index + direction;
  if (turning || target < 0 || target >= pages.length) return;
  turning = true;
  try {
    if (reduced.matches) {
      index = target;
      render();
      return;
    }
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.setAttribute('aria-hidden', 'true');
    const front = document.createElement('div');
    front.className = 'face front';
    front.append(makeContent(pages[direction > 0 ? index : target]));
    const reverse = document.createElement('div');
    reverse.className = 'face reverse';
    leaf.append(front, reverse);
    book.append(leaf);
    if (direction > 0) {
      index = target;
      render();
    }
    const frames = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-178deg)' }];
    try {
      await leaf.animate(direction > 0 ? frames : frames.reverse(), {
        duration: 680,
        easing: 'cubic-bezier(.42,.06,.27,.99)',
        fill: 'both'
      }).finished;
    } finally {
      leaf.remove();
      index = target;
      render();
    }
  } finally {
    turning = false;
  }
}

back.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    turn(event.key === 'ArrowRight' ? 1 : -1);
  }
});
let touchStart;
book.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null;
}, { passive: true });
book.addEventListener('touchend', event => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart[0];
  const dy = touch.clientY - touchStart[1];
  touchStart = null;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) turn(dx < 0 ? 1 : -1);
}, { passive: true });
render();
for (const entry of pages.filter(entry => entry.file)) { const img = new Image(); img.src = art(entry); }
