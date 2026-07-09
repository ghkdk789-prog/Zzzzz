const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const hud = { health: byId('health'), score: byId('score'), wave: byId('wave'), enemies: byId('enemies') };
const startScreen = byId('startScreen');
const playButton = byId('playButton');
const installButton = byId('installButton');
const message = byId('message');
const keys = new Set();
const map = [
  '1111111111111111',
  '1000000000100001',
  '1011110110101101',
  '1000010100000001',
  '1111010101110101',
  '1000000100010101',
  '1011111101010101',
  '1000000001000001',
  '1010111111011101',
  '1010000000000001',
  '1011110111110101',
  '1000000100000101',
  '1010111101110101',
  '1000000000010001',
  '1001111111000001',
  '1111111111111111'
];
const state = { running:false, over:false, x:2.5, y:2.5, a:0, health:100, score:0, wave:1, cooldown:0, shake:0, enemies:[] };
const input = { moveX:0, moveY:0, lookX:0, firing:false };
let last = performance.now();
let installPrompt;

function byId(id){ return document.getElementById(id); }
function wallAt(x,y){ return map[Math.floor(y)]?.[Math.floor(x)] === '1'; }
function clamp(value,min,max){ return Math.max(min, Math.min(max, value)); }
function show(text){ message.textContent = text; message.classList.add('show'); clearTimeout(show.timer); show.timer = setTimeout(() => message.classList.remove('show'), 1600); }

function resize(){
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth * scale);
  canvas.height = Math.floor(innerHeight * scale);
}
addEventListener('resize', resize); resize();

function startGame(){
  Object.assign(state, { running:true, over:false, x:2.5, y:2.5, a:0, health:100, score:0, wave:1, cooldown:0, enemies:[] });
  startScreen.classList.add('hidden');
  spawnWave();
  canvas.requestPointerLock?.();
  show('Волна 1 началась');
}

function spawnWave(){
  const spawns = [[13.5,2.5],[12.5,7.5],[3.5,13.5],[9.5,13.5],[6.5,9.5],[13.5,13.5]];
  state.enemies = Array.from({ length: Math.min(3 + state.wave, 10) }, (_, i) => {
    const [x,y] = spawns[(i + state.wave) % spawns.length];
    return { x:x + (Math.random()-.5)*.4, y:y + (Math.random()-.5)*.4, hp:45 + state.wave*10, flash:0 };
  });
}

function move(dt){
  const forward = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) + input.moveY;
  const side = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + input.moveX;
  const speed = 3.1 * dt;
  const sin = Math.sin(state.a), cos = Math.cos(state.a);
  const nx = state.x + (cos * forward + Math.cos(state.a + Math.PI/2) * side) * speed;
  const ny = state.y + (sin * forward + Math.sin(state.a + Math.PI/2) * side) * speed;
  if (!wallAt(nx, state.y)) state.x = nx;
  if (!wallAt(state.x, ny)) state.y = ny;
  state.a += input.lookX * dt * 2.8;
  input.lookX *= .82;
}

function updateEnemies(dt){
  for (const enemy of state.enemies) {
    const dx = state.x - enemy.x, dy = state.y - enemy.y;
    const dist = Math.hypot(dx, dy);
    enemy.flash = Math.max(0, enemy.flash - dt);
    if (dist > .75) {
      const step = (1.15 + state.wave * .08) * dt;
      const nx = enemy.x + dx / dist * step;
      const ny = enemy.y + dy / dist * step;
      if (!wallAt(nx, enemy.y)) enemy.x = nx;
      if (!wallAt(enemy.x, ny)) enemy.y = ny;
    } else {
      state.health = clamp(state.health - (16 + state.wave * 2) * dt, 0, 100);
      state.shake = .08;
      document.body.classList.add('damage');
      setTimeout(() => document.body.classList.remove('damage'), 120);
    }
  }
  if (!state.enemies.length) {
    state.wave += 1;
    show(`Волна ${state.wave}`);
    spawnWave();
  }
  if (state.health <= 0 && !state.over) endGame();
}

function shoot(){
  if (state.cooldown > 0 || !state.running) return;
  state.cooldown = .22;
  state.shake = .045;
  let best = null, bestAngle = .09, bestDist = Infinity;
  for (const enemy of state.enemies) {
    const dx = enemy.x - state.x, dy = enemy.y - state.y;
    const angle = Math.atan2(dy, dx);
    const delta = Math.abs(Math.atan2(Math.sin(angle - state.a), Math.cos(angle - state.a)));
    const dist = Math.hypot(dx, dy);
    if (delta < bestAngle && dist < bestDist && hasLineOfSight(enemy.x, enemy.y)) { best = enemy; bestDist = dist; }
  }
  if (best) {
    best.hp -= 38;
    best.flash = .12;
    if (best.hp <= 0) {
      state.enemies = state.enemies.filter(enemy => enemy !== best);
      state.score += 100 + state.wave * 25;
      show('+ очки');
    }
  }
}

function hasLineOfSight(x,y){
  const steps = Math.ceil(Math.hypot(x-state.x, y-state.y) * 8);
  for (let i=1; i<steps; i++) {
    const t = i / steps;
    if (wallAt(state.x + (x-state.x)*t, state.y + (y-state.y)*t)) return false;
  }
  return true;
}

function castRay(angle){
  let dist = 0;
  while (dist < 18) {
    dist += .035;
    const x = state.x + Math.cos(angle) * dist;
    const y = state.y + Math.sin(angle) * dist;
    if (wallAt(x,y)) return { dist, shade: (Math.floor(x + y) % 2) * 30 };
  }
  return { dist:18, shade:0 };
}

function render(){
  const w = canvas.width, h = canvas.height;
  const shake = state.shake ? (Math.random() - .5) * state.shake * h : 0;
  ctx.clearRect(0,0,w,h);
  const sky = ctx.createLinearGradient(0,0,0,h/2);
  sky.addColorStop(0,'#17264a'); sky.addColorStop(1,'#080d18');
  ctx.fillStyle = sky; ctx.fillRect(0,0,w,h/2 + shake);
  const floor = ctx.createLinearGradient(0,h/2,0,h);
  floor.addColorStop(0,'#101827'); floor.addColorStop(1,'#03050a');
  ctx.fillStyle = floor; ctx.fillRect(0,h/2 + shake,w,h/2);

  const fov = Math.PI / 3;
  for (let x=0; x<w; x+=2) {
    const angle = state.a - fov/2 + (x / w) * fov;
    const ray = castRay(angle);
    const corrected = ray.dist * Math.cos(angle - state.a);
    const height = Math.min(h, h / corrected * .9);
    const light = clamp(230 - corrected * 16 - ray.shade, 35, 230);
    ctx.fillStyle = `rgb(${Math.floor(light*.35)},${Math.floor(light*.75)},${light})`;
    ctx.fillRect(x, (h-height)/2 + shake, 2, height);
  }
  drawEnemies(w,h,fov,shake);
  drawWeapon(w,h);
}

function drawEnemies(w,h,fov,shake){
  const list = [...state.enemies].sort((a,b)=>Math.hypot(b.x-state.x,b.y-state.y)-Math.hypot(a.x-state.x,a.y-state.y));
  for (const enemy of list) {
    const dx = enemy.x - state.x, dy = enemy.y - state.y;
    const dist = Math.hypot(dx, dy);
    let angle = Math.atan2(dy, dx) - state.a;
    angle = Math.atan2(Math.sin(angle), Math.cos(angle));
    if (Math.abs(angle) > fov*.62 || !hasLineOfSight(enemy.x, enemy.y)) continue;
    const size = h / dist * .7;
    const sx = w/2 + (angle / (fov/2)) * w/2 - size/2;
    const sy = h/2 - size/2 + shake;
    ctx.fillStyle = enemy.flash ? '#ffffff' : '#ff3df2';
    ctx.shadowColor = '#ff3df2'; ctx.shadowBlur = 18;
    ctx.fillRect(sx, sy, size, size);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2aff90';
    ctx.fillRect(sx + size*.25, sy + size*.22, size*.16, size*.12);
    ctx.fillRect(sx + size*.6, sy + size*.22, size*.16, size*.12);
  }
}

function drawWeapon(w,h){
  ctx.fillStyle = '#0a0f1d';
  ctx.fillRect(w*.56, h*.68, w*.2, h*.12);
  ctx.fillStyle = state.cooldown > .12 ? '#ffd166' : '#31e8ff';
  ctx.fillRect(w*.52, h*.64, w*.18, h*.06);
  if (state.cooldown > .16) {
    ctx.fillStyle = '#fff2a8';
    ctx.beginPath(); ctx.arc(w*.5, h*.51, h*.04, 0, Math.PI*2); ctx.fill();
  }
}

function endGame(){
  state.over = true; state.running = false;
  startScreen.classList.remove('hidden');
  startScreen.querySelector('.subtitle').textContent = `Игра окончена. Счёт: ${state.score}. Нажми «Играть», чтобы начать заново.`;
  document.exitPointerLock?.();
}

function loop(now){
  const dt = Math.min((now - last) / 1000, .05); last = now;
  if (state.running) {
    move(dt); updateEnemies(dt);
    state.cooldown = Math.max(0, state.cooldown - dt);
    state.shake = Math.max(0, state.shake - dt);
    if (input.firing || keys.has('Space')) shoot();
  }
  render();
  hud.health.textContent = Math.ceil(state.health);
  hud.score.textContent = state.score;
  hud.wave.textContent = state.wave;
  hud.enemies.textContent = state.enemies.length;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

playButton.addEventListener('click', startGame);
addEventListener('keydown', event => { keys.add(event.code); if (event.code === 'Space') event.preventDefault(); });
addEventListener('keyup', event => keys.delete(event.code));
addEventListener('mousemove', event => { if (document.pointerLockElement === canvas) state.a += event.movementX * .0024; });
canvas.addEventListener('click', () => state.running ? shoot() : startGame());

function bindStick(){
  const stick = byId('moveStick'), knob = stick.querySelector('span');
  let id = null;
  const reset = () => { id = null; input.moveX = 0; input.moveY = 0; knob.style.transform = ''; };
  stick.addEventListener('pointerdown', event => { id = event.pointerId; stick.setPointerCapture(id); });
  stick.addEventListener('pointermove', event => {
    if (event.pointerId !== id) return;
    const rect = stick.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width/2;
    const dy = event.clientY - rect.top - rect.height/2;
    input.moveX = clamp(dx / 48, -1, 1);
    input.moveY = clamp(-dy / 48, -1, 1);
    knob.style.transform = `translate(${input.moveX*34}px, ${-input.moveY*34}px)`;
  });
  stick.addEventListener('pointerup', reset); stick.addEventListener('pointercancel', reset);
}
function bindLook(){
  const pad = byId('lookPad'); let id = null, lastX = 0;
  pad.addEventListener('pointerdown', event => { id = event.pointerId; lastX = event.clientX; pad.setPointerCapture(id); });
  pad.addEventListener('pointermove', event => { if (event.pointerId !== id) return; input.lookX += (event.clientX - lastX) * .018; lastX = event.clientX; });
  pad.addEventListener('pointerup', () => id = null); pad.addEventListener('pointercancel', () => id = null);
}
bindStick(); bindLook();
byId('fireButton').addEventListener('pointerdown', () => input.firing = true);
byId('fireButton').addEventListener('pointerup', () => input.firing = false);
byId('fireButton').addEventListener('pointercancel', () => input.firing = false);

addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; installButton.hidden = false; });
installButton.addEventListener('click', async () => { if (!installPrompt) return show('В Chrome: меню ⋮ → Добавить на главный экран'); installPrompt.prompt(); installPrompt = null; installButton.hidden = true; });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
