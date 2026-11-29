/* Distance thresholds are in viewport pixels, as requested. Object layout is in style.css. */
const NEAR_DISTANCE = 200;
const ACTIVE_DISTANCE = 100;
const OBJECT_DISTANCE = 65;
const scene = document.querySelector('.scene');
const tv = document.querySelector('.tv');
const objects = [...document.querySelectorAll('.object')];
const hand = document.querySelector('.hand');
let awakened = false;
let timers = [];
let lastPointer = null;
let frame = null;

// Keep the cropped layers aligned when the A4 poster changes size.
function alignArtwork() {
  const room = scene.getBoundingClientRect();
  for (const object of objects) {
    // offset metrics ignore the TV's animated scale, preventing alignment drift.
    object.style.setProperty('--bgw', `${room.width}px`);
    object.style.setProperty('--bgh', `${room.height}px`);
    object.style.setProperty('--bgx', `${-object.offsetLeft}px`);
    object.style.setProperty('--bgy', `${-object.offsetTop}px`);
  }
}
new ResizeObserver(alignArtwork).observe(scene);

// A TV intervention permanently wakes the room until Reset is selected.
function awakenRoom() {
  if (awakened) return;
  awakened = true;
  tv.setAttribute('aria-pressed', 'true');
  document.querySelector('.state').textContent = '02 / INTERVENTION';
  document.querySelector('.instruction').textContent = 'STILLNESS BECOMES LIFE';
  document.querySelector('#announcement').textContent = 'The television is on. The room begins to move.';
  scene.classList.add('awakened');
  ['plant', 'cat', 'coffee', 'book'].forEach((name, index) => {
    timers.push(setTimeout(() => document.querySelector(`.${name}`).classList.add('living'), 700 + index * 400));
  });
}

function updatePointer() {
  frame = null;
  if (!lastPointer) return;
  const { x, y } = lastPointer;
  hand.style.left = `${x}px`;
  hand.style.top = `${y}px`;
  const room = scene.getBoundingClientRect();
  const inside = x >= room.left && x <= room.right && y >= room.top && y <= room.bottom;
  document.body.classList.toggle('custom-cursor', inside);
  // Use unscaled layout center: scale transitions must not change the activation target.
  const centerX = room.left + tv.offsetLeft + tv.offsetWidth / 2;
  const centerY = room.top + tv.offsetTop + tv.offsetHeight / 2;
  const distance = Math.hypot(x - centerX, y - centerY);
  tv.classList.toggle('near', inside && distance <= NEAR_DISTANCE);
  tv.classList.toggle('active', inside && distance <= ACTIVE_DISTANCE);
  if (inside && distance <= ACTIVE_DISTANCE) awakenRoom();
  for (const object of objects.filter(object => object !== tv)) {
    const dx = x - (room.left + object.offsetLeft + object.offsetWidth / 2);
    const dy = y - (room.top + object.offsetTop + object.offsetHeight / 2);
    if (!awakened) object.classList.toggle('living', inside && Math.hypot(dx, dy) <= OBJECT_DISTANCE);
  }
}

// Batch mousemove updates into a single animation frame for smooth cursor motion.
document.addEventListener('mousemove', event => {
  lastPointer = { x: event.clientX, y: event.clientY };
  if (!frame) frame = requestAnimationFrame(updatePointer);
});
window.addEventListener('scroll', () => { if (lastPointer && !frame) frame = requestAnimationFrame(updatePointer); }, { passive: true });
document.addEventListener('mouseleave', () => {
  lastPointer = null;
  document.body.classList.remove('custom-cursor');
  tv.classList.remove('near', 'active');
  if (!awakened) objects.forEach(object => object.classList.remove('living'));
});
// Real buttons provide touch and keyboard alternatives to the hand proximity interaction.
objects.forEach(object => object.addEventListener('click', () => {
  if (object === tv) { tv.classList.add('near', 'active'); awakenRoom(); }
  else object.classList.toggle('living');
}));
document.querySelector('.reset').addEventListener('click', () => {
  timers.forEach(clearTimeout); timers = []; awakened = false; lastPointer = null;
  scene.classList.remove('awakened');
  objects.forEach(object => object.classList.remove('living', 'near', 'active'));
  tv.setAttribute('aria-pressed', 'false');
  document.querySelector('.state').textContent = '01 / OBSERVATION';
  document.querySelector('.instruction').textContent = 'MOVE YOUR HAND CLOSER';
  document.querySelector('#announcement').textContent = 'The room is still again.';
});
alignArtwork();
