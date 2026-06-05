/* =====================================================
   BRAWL STARS - Seleção de Brawler
   script.js
   ===================================================== */

// ── DADOS DOS BRAWLERS ────────────────────────────────
const brawlers = [
  {
    name: "Shelly", emoji: "🔫",
    bg: "#3a2010", border: "#e06020", glow: "#ff8040",
    rarity: "Starter", rarityColor: "#aaaaaa",
    desc: "A valente Shelly explode chumbo com sua espingarda. Sua Super deixa rastros de fumaça e empurra os inimigos — perfeita para iniciantes que gostam de ação."
  },
  {
    name: "Colt", emoji: "🤠",
    bg: "#1a1020", border: "#8040e0", glow: "#a060ff",
    rarity: "Raro", rarityColor: "#4fc3f7",
    desc: "Colt é um xerife do espaço! Dispara seis tiros consecutivos em linha reta. Sua Super lança uma rajada que destrói obstáculos — mira precisa é tudo."
  },
  {
    name: "Brock", emoji: "🚀",
    bg: "#101830", border: "#204080", glow: "#4080ff",
    rarity: "Raro", rarityColor: "#4fc3f7",
    desc: "Brock dispara foguetes explosivos que causam dano em área. Sua Super, o Rocktoberfest, cobre o campo de fogo e fumaça. Perfeito pra manter distância."
  },
  {
    name: "El Primo", emoji: "🤼",
    bg: "#1a1010", border: "#e04020", glow: "#ff6040",
    rarity: "Raro", rarityColor: "#4fc3f7",
    desc: "El Primo lança uma sequência de socos implacáveis. Com sua Super voa pelo mapa e cai em cima dos inimigos causando dano — mais resistente não tem!"
  },
  {
    name: "Barley", emoji: "🍺",
    bg: "#0a1a10", border: "#20a040", glow: "#40e060",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Barley joga garrafas de poção que criam poças nocivas no chão. Sua Super espalha garrafas por toda a área — controle de zona fantástico."
  },
  {
    name: "Poco", emoji: "🎸",
    bg: "#1a0a20", border: "#a040c0", glow: "#c060ff",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "O Poco toca músicas que curam aliados ao redor. Sua Super recupera muita vida do time — indispensável para qualquer composição de equipe."
  },
  {
    name: "Rosa", emoji: "🌹",
    bg: "#0a1a0a", border: "#208020", glow: "#40c040",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Rosa vai à luta com seus punhos e pode se esconder nos arbustos. Sua Super cria um escudo de folhas invulnerável por alguns segundos — tanque da natureza!"
  },
  {
    name: "Jessie", emoji: "⚡",
    bg: "#1a1500", border: "#c0a000", glow: "#ffe040",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Jessie dispara bolas de energia que ricocheteiam entre inimigos. Sua Super invoca a Scrappy, uma torreta automática que atira independente."
  },
  {
    name: "Dynamike", emoji: "💣",
    bg: "#200a00", border: "#e06000", glow: "#ff9020",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Dynamike lança dinâmites curtas e longas com trajetória em arco. Sua Super solta uma megabomba que destrói tudo — expert em destruição de paredes!"
  },
  {
    name: "Tick", emoji: "💥",
    bg: "#1a1010", border: "#c04040", glow: "#ff6060",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Tick lança a própria cabeça que percorre lentamente o mapa e explode. Ótimo para zonas de controle e pressionar oponentes em espaços fechados."
  },
  {
    name: "8-Bit", emoji: "👾",
    bg: "#0a0a1a", border: "#4040c0", glow: "#6060ff",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "8-Bit é um arcade ambulante! Dispara lasers e sua Super coloca um turbo no mapa que aumenta o dano de todos os aliados na área."
  },
  {
    name: "Emz", emoji: "💇",
    bg: "#1a0a1a", border: "#a040a0", glow: "#e060e0",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Emz borrifa spray que deixa um rastro de dano ao longo do tempo. Sua Super empurra e envenena — adora criar distância e controlar espaço."
  },
  {
    name: "Stu", emoji: "🏍️",
    bg: "#100a1a", border: "#6040c0", glow: "#9060ff",
    rarity: "Incomum", rarityColor: "#81c784",
    desc: "Stu é a velocidade personificada! Cada acerto carrega sua Super, uma rasteira de moto relâmpago. Mobilidade e pressão constante em cada partida."
  },
  {
    name: "Piper", emoji: "☂️",
    bg: "#1a1020", border: "#e060a0", glow: "#ff80c0",
    rarity: "Épico", rarityColor: "#ce93d8",
    desc: "Piper atira com sua sombrinha — quanto maior a distância, mais dano! Sua Super a propulsa para cima soltando granadas abaixo. A sniper mais elegante."
  },
  {
    name: "Penny", emoji: "⚓",
    bg: "#0a1020", border: "#2060c0", glow: "#4090ff",
    rarity: "Épico", rarityColor: "#ce93d8",
    desc: "Penny dispara moedas que ricocheteiam nos oponentes. Sua Super implanta um canhão de morteiro automático — combinação devastadora de pressão."
  },
  {
    name: "Frank", emoji: "🔨",
    bg: "#1a0a00", border: "#804020", glow: "#c06030",
    rarity: "Épico", rarityColor: "#ce93d8",
    desc: "Frank carrega um martelo gigante e seu ataque atordoa todos ao redor. Sua Super libera uma onda de choque imparável — o tanque mais intimidador."
  },
  {
    name: "Bibi", emoji: "🍬",
    bg: "#1a001a", border: "#c040c0", glow: "#ff60ff",
    rarity: "Épico", rarityColor: "#ce93d8",
    desc: "Bibi balança seu taco de beisebol em arco. Quando sua barra de bolha está cheia, bate com tal força que lança uma bolha de chiclete nos inimigos!"
  },
  {
    name: "Spike", emoji: "🌵",
    bg: "#0a1a00", border: "#40a000", glow: "#60e000",
    rarity: "Lendário", rarityColor: "#ffd54f",
    desc: "Spike dispara cactos que explodem em espinhos ao redor. Sua Super deixa uma área de espinhos que desacelera qualquer um que passar — lendário absoluto!"
  },
  {
    name: "Leon", emoji: "🦎",
    bg: "#001a10", border: "#008060", glow: "#00e0a0",
    rarity: "Lendário", rarityColor: "#ffd54f",
    desc: "Leon dispara lâminas giratórias que batem nas paredes. Sua Super torna ele invisível por alguns segundos — o assassino perfeito para emboscadas."
  },
  {
    name: "Sandy", emoji: "😴",
    bg: "#1a1200", border: "#a08000", glow: "#e0c000",
    rarity: "Lendário", rarityColor: "#ffd54f",
    desc: "Sandy atira rajadas de areia que cegam inimigos. Sua Super cria uma nuvem de areia que camufla todos os aliados dentro dela — suporte único e poderoso."
  }
];

// ── REFERÊNCIAS DOM ───────────────────────────────────
const root   = document.getElementById('brawl-root');
const canvas = document.getElementById('stars-canvas');
const ctx    = canvas.getContext('2d');
const inner  = document.getElementById('brawlers-inner');
const track  = document.getElementById('brawlers-track');

// ── CANVAS DE ESTRELAS ────────────────────────────────
function resizeCanvas() {
  canvas.width  = root.clientWidth;
  canvas.height = root.clientHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = Array.from({ length: 220 }, () => ({
  x:     Math.random() * canvas.width,
  y:     Math.random() * canvas.height,
  r:     Math.random() * 1.4 + 0.3,
  speed: Math.random() * 0.008 + 0.003,
  phase: Math.random() * Math.PI * 2
}));

let frame = 0;
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  frame++;
  stars.forEach(s => {
    const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
drawStars();

// ── CRIAR CARDS ───────────────────────────────────────
brawlers.forEach((b, i) => {
  // Injetar keyframe de flutuação individual
  const style = document.createElement('style');
  const amplitude = 8 + (i % 5) * 2;
  const duration  = (2.8 + (i % 3) * 0.4).toFixed(1);
  const delay     = ((i % 5) * -0.6).toFixed(1);
  style.textContent = `
    @keyframes float-${i} {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-${amplitude}px); }
    }
    .brawler-card:nth-child(${i + 1}) .brawler-img {
      animation: float-${i} ${duration}s ease-in-out ${delay}s infinite;
    }
  `;
  document.head.appendChild(style);

  // Montar card
  const card = document.createElement('div');
  card.className = 'brawler-card';
  card.dataset.index = i;
  card.style.setProperty('--glow',         b.glow);
  card.style.setProperty('--border-color', b.border);
  card.style.setProperty('--bg',           b.bg);
  card.style.setProperty('--rarity-color', b.rarityColor);

  card.innerHTML = `
    <div class="brawler-img" style="background:${b.bg}; border-color:${b.border};">
      <span style="font-size:56px; line-height:1;">${b.emoji}</span>
    </div>
    <div class="selected-glow"></div>
    <div class="brawler-name">${b.name}</div>
    <div class="brawler-rarity" style="color:${b.rarityColor};">${b.rarity}</div>
  `;

  card.addEventListener('click', () => selectBrawler(i));
  inner.appendChild(card);
});

// ── SELEÇÃO DE BRAWLER ────────────────────────────────
let selectedIndex = -1;

function selectBrawler(i) {
  selectedIndex = i;

  document.querySelectorAll('.brawler-card').forEach((c, j) => {
    c.classList.toggle('selected', j === i);
  });

  const b = brawlers[i];

  document.getElementById('desc-placeholder').style.display = 'none';

  const icon = document.getElementById('desc-icon');
  const text = document.getElementById('desc-text');
  icon.style.display = 'block';
  text.style.display = 'block';

  icon.textContent = b.emoji;
  document.getElementById('desc-name').textContent = b.name;

  const rarityEl = document.getElementById('desc-rarity');
  rarityEl.textContent = '★ ' + b.rarity.toUpperCase();
  rarityEl.style.color = b.rarityColor;

  document.getElementById('desc-body').textContent = b.desc;

  scrollToCard(i);
}

// ── ROLAGEM / DRAG ────────────────────────────────────
let offsetX     = 0;
let isDragging  = false;
let startX      = 0;
let startOffset = 0;

function maxOffset() {
  return Math.max(0, inner.scrollWidth - track.clientWidth + 400);
}

function applyOffset() {
  inner.style.transform = `translateX(${-offsetX}px)`;
}

function scrollToCard(i) {
  const cardW = 140 + 36;
  const target = i * cardW - (track.clientWidth / 2 - 70);
  offsetX = Math.max(0, Math.min(target, maxOffset()));
  applyOffset();
}

// Mouse drag
track.addEventListener('mousedown', e => {
  isDragging  = true;
  startX      = e.clientX;
  startOffset = offsetX;
  e.preventDefault();
});
window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  offsetX = Math.max(0, Math.min(startOffset - (e.clientX - startX), maxOffset()));
  applyOffset();
});
window.addEventListener('mouseup', () => { isDragging = false; });

// Scroll de roda do mouse
track.addEventListener('wheel', e => {
  e.preventDefault();
  offsetX = Math.max(0, Math.min(offsetX + e.deltaY * 0.8, maxOffset()));
  applyOffset();
}, { passive: false });
   ("verdadeiro")
   

// Touch
track.addEventListener('touchstart', e => {
  startX      = e.touches[0].clientX;
  startOffset = offsetX;
}, { passive: true });
track.addEventListener('touchmove', e => {
  offsetX = Math.max(0, Math.min(startOffset - (e.touches[0].clientX - startX), maxOffset()));
  applyOffset();
}, { passive: true });

// Botões de seta
document.getElementById('btn-left').addEventListener('click', () => {
  offsetX = Math.max(0, offsetX - 176);
  applyOffset();
});
document.getElementById('btn-right').addEventListener('click', () => {
  offsetX = Math.min(maxOffset(), offsetX + 176);
  applyOffset();
});

// ── INICIAR COM O PRIMEIRO BRAWLER ───────────────────
selectBrawler(0);


