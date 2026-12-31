import * as THREE from 'three';

const FONT = '"Pretendard Variable", Pretendard, "Malgun Gothic", sans-serif';

// Procedural baked-GI museum plaster wall texture (luminous warm white with subtle ceiling/floor AO)
export function makeBakedWallTexture(baseHex = '#f3f2ee', aoStrength = 0.14) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical ambient occlusion gradient (darker near ceiling top & floor bottom)
  const vGrad = ctx.createLinearGradient(0, 0, 0, 512);
  vGrad.addColorStop(0.0, `rgba(40,38,34,${aoStrength * 1.1})`);
  vGrad.addColorStop(0.14, 'rgba(40,38,34,0)');
  vGrad.addColorStop(0.86, 'rgba(40,38,34,0)');
  vGrad.addColorStop(1.0, `rgba(40,38,34,${aoStrength * 1.2})`);
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft plaster micro-grain
  ctx.fillStyle = 'rgba(20,20,18,0.014)';
  for (let i = 0; i < 2200; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// Polished light-grey concrete/epoxy translucent overlay texture (sits over planar Reflector)
export function makeEpoxyFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d9d8d3';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle cloudy concrete mottling
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 30 + Math.random() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const bright = Math.random() > 0.5 ? '255,255,252' : '150,148,142';
    g.addColorStop(0, `rgba(${bright},0.07)`);
    g.addColorStop(1, `rgba(${bright},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Faint concrete expansion joint lines
  ctx.strokeStyle = 'rgba(90,88,82,0.06)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, 511, 511);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = 16;
  return tex;
}

// Dark Victorian stone/brick texture for the London Alley tunnel
export function makeStoneTunnelTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3a3b40';
  ctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const off = (row % 2) * 32;
    for (let col = -1; col < 9; col++) {
      const x = col * 64 + off;
      const shade = 48 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${shade},${shade + 1},${shade + 4})`;
      ctx.fillRect(x + 2, y + 2, 60, 28);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Crisp architectural wall numeral + hairline + caption (exact museum style)
export function makeWallNumberTexture(numStr, title = '', sub = '', align = 'left') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 768);

  const x = align === 'left' ? 32 : align === 'right' ? 992 : 512;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#141414';
  ctx.font = `800 300px ${FONT}`;
  ctx.fillText(numStr, x, 330);

  if (title) {
    // Hairline divider
    ctx.fillStyle = 'rgba(20,20,20,0.22)';
    if (align === 'left') ctx.fillRect(32, 390, 420, 3);
    else if (align === 'right') ctx.fillRect(572, 390, 420, 3);
    else ctx.fillRect(302, 390, 420, 3);

    ctx.fillStyle = '#141414';
    ctx.font = `700 48px ${FONT}`;
    ctx.fillText(title, x, 468);
  }

  if (sub) {
    ctx.fillStyle = '#5a5853';
    ctx.font = `500 32px ${FONT}`;
    ctx.fillText(sub, x, 526);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

export function makeLobbyWallTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f1ed';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#ffc800';
  ctx.fillRect(68, 84, 76, 10);

  ctx.fillStyle = '#141414';
  ctx.font = `800 68px ${FONT}`;
  ctx.fillText('올리버 트위스트 회고전', 68, 190);

  ctx.fillStyle = '#55524d';
  ctx.font = `600 30px ${FONT}`;
  ctx.fillText('활자의 부피 · 찰스 디킨스 (1838)', 68, 252);

  ctx.fillStyle = '#141414';
  ctx.font = `italic 600 30px Georgia, serif`;
  ctx.fillText('“Please, sir, I want some more.”', 68, 336);

  ctx.fillStyle = '#6c6a64';
  ctx.font = `500 22px ${FONT}`;
  ctx.fillText('53개 장 · 160,579단어 · 160장의 종이 띠 · 열두 개의 방', 68, 405);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeTypoPortraitTexture(char) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5f4ef';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = char.accent || '#ffc800';
  ctx.beginPath();
  ctx.arc(256, 190, 74, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181818';
  ctx.beginPath();
  ctx.arc(256, 190, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181818';
  ctx.beginPath();
  ctx.ellipse(256, 360, 118, 95, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#141414';
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(char.name, 256, 420);

  ctx.fillStyle = '#5a5955';
  ctx.font = `600 20px ${FONT}`;
  ctx.fillText(`${char.mentions}회 등장`, 256, 458);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makePoemTopTexture(poem, idx) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = '#ffc800';
  ctx.fillRect(36, 36, 64, 10);

  ctx.fillStyle = '#666';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText(`0${idx + 1} · ${poem.category}`, 36, 86);

  ctx.fillStyle = '#141414';
  ctx.font = `800 38px ${FONT}`;
  ctx.fillText(poem.title, 36, 148);

  ctx.fillStyle = '#444';
  ctx.font = `500 22px ${FONT}`;
  const lines = poem.body.split('\n').slice(0, 10);
  lines.forEach((line, i) => {
    ctx.fillText(line.slice(0, 22), 36, 215 + i * 34);
  });

  ctx.fillStyle = '#141414';
  ctx.font = `700 20px ${FONT}`;
  ctx.fillText('클릭하여 한 장 가져가기 →', 36, 595);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeEssayRollTexture(essay) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fcfbf7';
  ctx.fillRect(0, 0, 512, 1024);

  ctx.fillStyle = '#ffc800';
  ctx.fillRect(40, 48, 432, 8);

  ctx.fillStyle = '#666';
  ctx.font = `700 20px ${FONT}`;
  ctx.fillText(essay.category, 40, 96);

  ctx.fillStyle = '#141414';
  ctx.font = `800 34px ${FONT}`;
  const t1 = essay.title.slice(0, 13);
  const t2 = essay.title.slice(13);
  ctx.fillText(t1, 40, 154);
  if (t2) ctx.fillText(t2, 40, 198);

  ctx.fillStyle = '#333';
  ctx.font = `400 20px ${FONT}`;
  const fullText = essay.paragraphs.join(' ');
  let y = 264;
  const lineLen = 21;
  for (let i = 0; i < fullText.length && y < 960; i += lineLen) {
    ctx.fillText(fullText.slice(i, i + lineLen), 40, y);
    y += 32;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeWorkhouseScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#121212';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#ffc800';
  ctx.font = `800 30px ${FONT}`;
  ctx.fillText('1834 NEW POOR LAW · 구빈원의 기록', 70, 95);

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 72px ${FONT}`;
  ctx.fillText('같은 그릇, 다른 목소리', 70, 200);

  ctx.fillStyle = '#cfcdc7';
  ctx.font = `600 32px ${FONT}`;
  ctx.fillText('하루 세 번 묽은 죽 한 국자 · 아홉 살의 질문', 70, 278);

  ctx.fillStyle = '#ffc800';
  ctx.font = `italic 600 38px Georgia, serif`;
  ctx.fillText('“Please, sir, I want some more.”', 70, 385);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeNextWallTexture(word = '더 주세요', wish = '') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffc800';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#141414';
  ctx.textAlign = 'center';
  ctx.font = `800 112px ${FONT}`;
  ctx.fillText(word, 512, 205);

  ctx.font = `700 30px ${FONT}`;
  ctx.fillText('당신의 단어를 적으면 소리가 됩니다', 512, 295);

  if (wish) {
    ctx.fillStyle = 'rgba(20,20,20,0.82)';
    ctx.font = `600 26px ${FONT}`;
    ctx.fillText(`“${wish}”`, 512, 380);
  } else {
    ctx.fillStyle = 'rgba(20,20,20,0.58)';
    ctx.font = `600 24px ${FONT}`;
    ctx.fillText('앞의 노란 점을 눌러 당신의 한 문장을 남겨 보세요', 512, 380);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function makeConstellationLabelTexture(name) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  ctx.fillStyle = '#ffc800';
  ctx.font = `700 28px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeCrateLabelTexture(art, idx) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181818';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#ffc800';
  ctx.font = `800 26px ${FONT}`;
  ctx.fillText(`#${String(idx + 1).padStart(2, '0')} · ${art.chapter}`, 32, 68);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 38px ${FONT}`;
  ctx.fillText(art.name, 32, 140);
  ctx.fillStyle = '#bdbbb5';
  ctx.font = `500 22px ${FONT}`;
  ctx.fillText(art.desc.slice(0, 26) + (art.desc.length > 26 ? '…' : ''), 32, 200);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}
