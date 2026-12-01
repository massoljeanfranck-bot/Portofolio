const icons = {
  'Re:Zero': {
    d: 'M11 9.17Q8.91 5.07 12 1Q15.09 5.07 13 9.17ZM13.95 9.73Q17.46 7.36 21.53 6.5Q19.47 10.84 14.95 11.46ZM14.95 12.54Q19.47 13.16 21.53 17.5Q17.46 16.64 13.95 14.27ZM13 14.83Q15.09 18.93 12 23Q8.91 18.93 11 14.83ZM10.05 14.27Q6.54 16.64 2.47 17.5Q4.53 13.16 9.05 12.54ZM9.05 11.46Q4.53 10.84 2.47 6.5Q6.54 7.36 10.05 9.73ZM12 9.2L14.4 12L12 14.8L9.6 12Z',
    evenodd: true
  },
  Figma: {
    d: 'M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z',
    evenodd: false
  },
  'VS Code': {
    d: 'M17 16.47V7.39l-6 4.54M2.22 9.19a.86.86 0 0 1-.02-1.15l1.2-1.11c.2-.18.69-.26 1.05 0l3.42 2.61l7.93-7.25c.32-.32.87-.45 1.5-.12l4 1.91c.36.21.7.54.7 1.15v13.5c0 .4-.29.83-.6 1l-4.4 2.1c-.32.13-.92.01-1.13-.2l-8.02-7.3l-3.4 2.6c-.38.26-.85.19-1.05 0l-1.2-1.1c-.32-.33-.28-.87.05-1.2l3-2.7',
    evenodd: true
  },
  'Hack Club': {
    d: 'M12 0C2.4 0 0 2.4 0 12s2.4 12 12 12 12-2.4 12-12S21.6 0 12 0zm4.5 19.5094h-3.3094V13.003c0-.975-.1875-1.6218-.8343-1.6218-.7125 0-1.575 1.003-1.575 2.625v5.503H7.5V4.9689l3.2906-.5625v5.428c.7125-.6468 1.7063-.928 2.7188-.928 2.1562 0 2.9906 1.4156 2.9906 3.628z',
    evenodd: true
  },
  Arch: {
    d: 'M11.39.605C10.376 3.092 9.764 4.72 8.635 7.132c.693.734 1.543 1.589 2.923 2.554-1.484-.61-2.496-1.224-3.252-1.86C6.86 10.842 4.596 15.138 0 23.395c3.612-2.085 6.412-3.37 9.021-3.862a6.61 6.61 0 01-.171-1.547l.003-.115c.058-2.315 1.261-4.095 2.687-3.973 1.426.12 2.534 2.096 2.478 4.409a6.52 6.52 0 01-.146 1.243c2.58.505 5.352 1.787 8.914 3.844-.702-1.293-1.33-2.459-1.929-3.57-.943-.73-1.926-1.682-3.933-2.713 1.38.359 2.367.772 3.137 1.234-6.09-11.334-6.582-12.84-8.67-17.74z',
    evenodd: true
  },
  Magnific: {
    d: 'M26.4 6.844 22 17.634l-4.398-10.79h-8.8L0 38.134h11l11-14.028 11 14.026h11L35.2 6.844z',
    vb: 44
  },
  Framer: {
    d: 'M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z',
    evenodd: false
  },
  Meta: {
    d: 'M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z',
    evenodd: false
  },
  Adobe: {
    d: 'M14.86 3H23v19zM9.14 3H1v19zM11.992 9.998L17.182 22h-3.394l-1.549-3.813h-3.79z',
    evenodd: true
  }
};

const cards = [
  { name: 'Framer',    num: 7,  x: -0.170, y: -0.245, z: 0.44, tilt:  0.18, size: 0.080, front: false, phase: 0.9 },
  { name: 'Magnific',  num: 6,  x: -0.280, y: -0.215, z: 0.48, tilt:  0.28, size: 0.085, front: false, phase: 4.0 },
  { name: 'Arch',      num: 5,  x: -0.325, y: -0.175, z: 0.56, tilt:  0.34, size: 0.105, front: false, phase: 3.1 },
  { name: 'Hack Club', num: 4,  x: -0.255, y: -0.150, z: 0.72, tilt:  0.24, size: 0.125, front: false, phase: 2.3 },
  { name: 'Adobe',     num: 10, x:  0.225, y: -0.320, z: 0.48, tilt: -0.22, size: 0.078, front: false, phase: 4.7 },
  { name: 'Meta',      num: 9,  x:  0.095, y: -0.325, z: 0.55, tilt: -0.10, size: 0.092, front: false, phase: 2.8 },
  { name: 'Re:Zero',   num: 1,  x:  0.295, y: -0.310, z: 0.78, tilt: -0.26, size: 0.115, front: false, phase: 5.1 },
  { name: 'Figma',     num: 2,  x:  0.155, y: -0.285, z: 0.90, tilt: -0.14, size: 0.140, front: true,  phase: 1.4 },
  { name: 'VS Code',   num: 3,  x: -0.072, y: -0.200, z: 0.95, tilt:  0.04, size: 0.145, front: true,  phase: 0.2 }
];

const getEl = (id) => document.getElementById(id);
const backCanvas = getEl('backCards');
const frontCanvas = getEl('frontCards');
const backCtx = backCanvas.getContext('2d');
const frontCtx = frontCanvas.getContext('2d');
const portraitWrap = getEl('portraitWrap');
const coords = getEl('coords');
const cursor = getEl('cursor');
const soundToggle = getEl('soundToggle');
const menuToggle = getEl('menuToggle');
const mobileNav = getEl('mobileNav');

let bitmaps = [];
let viewW = window.innerWidth;
let viewH = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);
let mouseX = 0;
let mouseY = 0;
let smoothX = 0;
let smoothY = 0;

function makeCard(name, num) {
  const size = 256;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = size * scale;
  canvas.height = size * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  ctx.fillStyle = '#110E19';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(237, 236, 241, 0.22)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, size - 3, size - 3);

  const label = String(num + 1).padStart(2, '0');
  ctx.fillStyle = 'rgba(237, 236, 241, 0.42)';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText(`FIG. ${label}`, 20, 34);
  ctx.fillText(`T/${label}`, size - 66, size - 20);

  ctx.fillStyle = '#B4A1FB';
  ctx.fillRect(size - 26, 18, 9, 9);

  const icon = icons[name];
  const vb = icon.vb || 24;
  const iconScale = 96 / vb;
  ctx.save();
  ctx.translate(size / 2 - (vb * iconScale) / 2, size / 2 - (vb * iconScale) / 2 - 26);
  ctx.scale(iconScale, iconScale);
  ctx.fillStyle = '#EDECF1';
  ctx.fill(new Path2D(icon.d), icon.evenodd ? 'evenodd' : 'nonzero');
  ctx.restore();

  ctx.fillStyle = '#EDECF1';
  let fontSize = 32;
  ctx.font = `900 ${fontSize}px Satoshi, Arial, sans-serif`;
  while (ctx.measureText(name).width > size - 44 && fontSize > 18) {
    fontSize -= 2;
    ctx.font = `900 ${fontSize}px Satoshi, Arial, sans-serif`;
  }
  ctx.textAlign = 'center';
  ctx.fillText(name, size / 2, size / 2 + 66);

  return canvas;
}

function resizeCanvases() {
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (const canvas of [backCanvas, frontCanvas]) {
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
  }
}

function drawCard(ctx, card, bmp, elapsed) {
  const floatY = Math.sin(elapsed * 0.9 + card.phase) * 5;
  const floatX = Math.cos(elapsed * 0.65 + card.phase) * 3;
  const shift = 24 * card.z;
  const x = viewW * 0.5 + card.x * viewW + smoothX * shift + floatX;
  const y = viewH * 0.5 + card.y * viewH + smoothY * (shift * 0.65) + floatY;
  const size = Math.min(viewW * card.size, 210);
  const skewY = (card.tilt + smoothX * 0.06) * 0.28;
  const scaleX = Math.max(0.45, Math.cos(card.tilt * 1.45 + smoothX * 0.08));

  ctx.save();
  ctx.translate(x, y);
  ctx.transform(scaleX, skewY, 0, 1, 0, 0);
  ctx.globalAlpha = 0.72 + card.z * 0.28;
  ctx.drawImage(bmp, -size / 2, -size / 2, size, size);
  ctx.restore();
}

const startTime = performance.now();
function animate(now) {
  const elapsed = (now - startTime) * 0.001;
  smoothX += (mouseX - smoothX) * 0.08;
  smoothY += (mouseY - smoothY) * 0.08;

  backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  backCtx.clearRect(0, 0, viewW, viewH);
  frontCtx.clearRect(0, 0, viewW, viewH);

  portraitWrap.style.transform = `translate3d(${(smoothX * -8).toFixed(2)}px, ${(smoothY * -5).toFixed(2)}px, 0)`;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    drawCard(card.front ? frontCtx : backCtx, card, bitmaps[i], elapsed);
  }

  requestAnimationFrame(animate);
}

window.addEventListener('pointermove', (e) => {
  document.body.classList.add('pointerActive');
  mouseX = (e.clientX / Math.max(1, viewW) - 0.5) * 2;
  mouseY = (e.clientY / Math.max(1, viewH) - 0.5) * 2;
  cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

  const gx = String(Math.max(0, Math.round((e.clientX / viewW) * 24))).padStart(4, '0');
  const gy = String(Math.max(0, Math.round((e.clientY / viewH) * 14))).padStart(4, '0');
  coords.textContent = `X ${gx} Y ${gy}`;
});

document.querySelectorAll('[data-pull]').forEach((el) => {
  const strength = parseFloat(el.dataset.pull);
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  });
  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
});

let audioCtx = null;
let gainNode = null;
let soundOn = false;

soundToggle.addEventListener('click', () => {
  soundOn = !soundOn;
  soundToggle.classList.toggle('playing', soundOn);
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  soundToggle.querySelector('.soundLabel').textContent = soundOn ? 'Sound on' : 'Sound off';

  if (soundOn) {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const sub = audioCtx.createOscillator();
      const fifth = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      gainNode = audioCtx.createGain();
      sub.type = 'sine';
      fifth.type = 'triangle';
      sub.frequency.value = 55;
      fifth.frequency.value = 82.41;
      filter.type = 'lowpass';
      filter.frequency.value = 180;
      gainNode.gain.value = 0.001;
      sub.connect(filter);
      fifth.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      sub.start();
      fifth.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    gainNode.gain.setTargetAtTime(0.06, audioCtx.currentTime, 0.3);
  } else if (audioCtx && gainNode) {
    gainNode.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.2);
  }
});

menuToggle.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('resize', resizeCanvases);
document.fonts.ready.then(() => {
  resizeCanvases();
  bitmaps = cards.map((c) => makeCard(c.name, c.num));
  requestAnimationFrame(animate);
});
