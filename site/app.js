const PREVIEW_OPTIONS = {
  app: {
    text: 'macOS (.dmg) / Windows (.exe) 一体化安装包即将随首次公开发行上线',
    note: '内置运行环境与单文件本地 SQLite，不用预先装 Node.js；公开源码与发行包将择日在 GitHub Releases 开放。',
  },
  deploy: {
    text: '将同步开放 shengsheng 一键本地 CLI（onboard / start）与 Docker Compose 自托管',
    note: '支持本机 Ollama 零费用运行、Gemini 全模态或 OpenAI 兼容网关，全部记忆持久化留在本地目录或 /data 卷。',
  },
};

const SHOWCASE_SLIDES = [
  {
    id: 'hub',
    tab: '连续时空主景',
    src: './showcase/01-hub-living-traces.jpg',
    alt: '生生暮雨灯窗连续 2.5D 时空与画布活体感知微迹',
    caption: '九成画面让渡给连续时空本身。右上角与水面灯柱浮现生生此刻正在感知、冲浪与思考的微 trace，底部收束为单一手作控制胶囊。',
  },
  {
    id: 'folio',
    tab: '手作作品廊',
    src: './showcase/02-works-folio-redesigned.jpg',
    alt: '重塑后的手作作品廊：铜线折角、卷首语与微缩画框封面',
    caption: '铜线折角框、印记纹样与生生第一人称卷首语，统一收纳可步入的交互时空、声画手记、影像短片与声景音乐。',
  },
  {
    id: 'desk-sense',
    tab: '感知与冲浪',
    src: './showcase/03-mind-desk-perception-surf.jpg',
    alt: '生生案头：硬件与环境感知迹及互联网冲浪私人批注',
    caption: '生生案头忠实保留四类活动留痕：此刻本机昼夜节律与机器呼吸、真实互联网冲浪拾取与带温度的第一人称批注。',
  },
  {
    id: 'desk-analyst',
    tab: '数据分析与算力',
    src: './showcase/04-mind-desk-analyst-compute.jpg',
    alt: '数据分析师式用户洞察证据链与算力资源照看',
    caption: '以数据分析师的严谨梳理你的停留习惯、行为证据链、把握度刻度与面向“你”的「由此微调」提案。',
  },
  {
    id: 'kernel',
    tab: '心智与多模态台',
    src: './showcase/05-mind-atelier-redesigned.jpg',
    alt: '心智案头与加密密钥库及多模态实测',
    caption: '同一套 Editorial Atelier 质感延展到里屋书案：可编辑上下文装配规则、AES-256-GCM BYOK 保险箱、Ollama/Gemini 多模态一键实测。',
  },
  {
    id: 'mist',
    tab: '晨雾与移动端',
    src: './showcase/06-morning-mist-and-mobile-390.jpg',
    alt: '浅色晨雾皮肤下 390×844 移动端适配',
    caption: '自带「夜雨灯窗」与「晨雾纸本」两套完整光学材质皮肤，并在 320px/390px 窄屏手机端确保零遮挡、零溢出。',
  },
];

function attachRainCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const drops = Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 37) % 100) / 100,
    len: 12 + (i % 5) * 5,
    speed: 0.16 + (i % 7) * 0.035,
    alpha: 0.08 + (i % 4) * 0.035,
  }));

  let last = performance.now();
  const draw = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    if (width && height) {
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.dataset.theme === 'mist';
      const glow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.24,
        12,
        width * 0.78,
        height * 0.24,
        Math.max(width, height) * 0.56
      );
      glow.addColorStop(0, isLight ? 'rgba(204, 134, 62, 0.16)' : 'rgba(224, 164, 88, 0.14)');
      glow.addColorStop(0.55, isLight ? 'rgba(54, 134, 114, 0.06)' : 'rgba(79, 178, 154, 0.05)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = isLight ? 'rgba(42, 66, 78, 0.22)' : 'rgba(226, 206, 178, 0.28)';
      ctx.lineWidth = 1;
      for (const drop of drops) {
        if (!motion.matches) {
          drop.y = (drop.y + drop.speed * dt) % 1.08;
          drop.x = (drop.x + drop.speed * 0.08 * dt) % 1.04;
        }
        const x = drop.x * width;
        const y = drop.y * height;
        ctx.globalAlpha = drop.alpha;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 2.5, y + drop.len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    if (!motion.matches) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

const canvas = document.getElementById('rain-canvas');
if (canvas instanceof HTMLCanvasElement) {
  attachRainCanvas(canvas);
}

const themeBtn = document.getElementById('theme-toggle');
if (themeBtn instanceof HTMLButtonElement) {
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeBtn.textContent = theme === 'dusk' ? '晨雾纸本' : '暮雨夜灯';
  };
  applyTheme('dusk');
  themeBtn.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'mist' ? 'dusk' : 'mist');
  });
}

const previewTextEl = document.getElementById('preview-status-text');
const previewNoteEl = document.getElementById('preview-status-note');
const previewTabs = Array.from(document.querySelectorAll('[data-preview-tab]'));
for (const btn of previewTabs) {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-preview-tab') || 'app';
    const item = PREVIEW_OPTIONS[key] || PREVIEW_OPTIONS.app;
    previewTabs.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
    if (previewTextEl) previewTextEl.textContent = item.text;
    if (previewNoteEl) previewNoteEl.textContent = item.note;
  });
}

const copyPortalBtn = document.getElementById('copy-portal');
if (copyPortalBtn instanceof HTMLButtonElement) {
  let resetTimer;
  copyPortalBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('https://lidechi.github.io/ShengSheng/');
      copyPortalBtn.textContent = '已复制';
    } catch {
      copyPortalBtn.textContent = '请手动复制';
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyPortalBtn.textContent = '复制网址';
    }, 1800);
  });
}

const showcaseTabsEl = document.getElementById('showcase-tabs');
const showcaseImg = document.getElementById('showcase-img');
const showcaseCaption = document.getElementById('showcase-caption');
if (showcaseTabsEl && showcaseImg instanceof HTMLImageElement && showcaseCaption) {
  const renderSlide = (index) => {
    const slide = SHOWCASE_SLIDES[index] || SHOWCASE_SLIDES[0];
    showcaseImg.src = slide.src;
    showcaseImg.alt = slide.alt;
    showcaseCaption.textContent = slide.caption;
    Array.from(showcaseTabsEl.querySelectorAll('button')).forEach((b, i) =>
      b.setAttribute('aria-selected', i === index ? 'true' : 'false')
    );
  };
  SHOWCASE_SLIDES.forEach((slide, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.textContent = slide.tab;
    btn.addEventListener('click', () => renderSlide(idx));
    showcaseTabsEl.appendChild(btn);
  });
  renderSlide(0);
}
