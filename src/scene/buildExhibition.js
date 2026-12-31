import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import {
  ROOMS,
  KEY_CHAPTER_NUMS,
  NOVEL_STATS,
  POEMS,
  ESSAYS,
  CHARACTERS,
  ARTIFACTS,
  CINEMA_SCENES,
  NOCTURNES,
  WORKHOUSE_SLIPS,
} from '../data/exhibitionData.js';
import {
  makeBakedWallTexture,
  makeEpoxyFloorTexture,
  makeStoneTunnelTexture,
  makeWallNumberTexture,
  makeLobbyWallTexture,
  makeTypoPortraitTexture,
  makePoemTopTexture,
  makeEssayRollTexture,
  makeWorkhouseScreenTexture,
  makeNextWallTexture,
  makeConstellationLabelTexture,
  makeCrateLabelTexture,
} from './textures.js';

export function buildExhibition(scene, camera) {
  const loader = new THREE.TextureLoader();
  const interactables = [];
  const portraits = [];
  const lampNodes = [];
  const cinemaTextures = [];
  const yellowStripMats = [];
  const hallCeilingMeshes = [];
  const sideCeilingMeshes = [];
  const poiDots = [];
  let riverWaterMesh = null;
  let nextWallMesh = null;

  // =========================================================================
  // ARCHITECTURAL MATERIALS (Luminous museum plaster + Real Planar Reflection)
  // =========================================================================
  const bakedWallTex = makeBakedWallTexture('#f4f3ef', 0.16);
  const wallMat = new THREE.MeshStandardMaterial({
    map: bakedWallTex,
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
  });
  const jambMat = new THREE.MeshStandardMaterial({
    color: 0xe6e4de,
    roughness: 0.85,
  });
  const yellowWallMat = new THREE.MeshStandardMaterial({
    color: 0xffc800,
    roughness: 0.55,
    emissive: 0xffb800,
    emissiveIntensity: 0.22,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({
    color: 0x76746f,
    roughness: 0.95,
    transparent: true,
    opacity: 1,
  });
  const ceilingLightMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.98,
  });
  const darkWoodMat = new THREE.MeshStandardMaterial({
    color: 0x4e3c2b,
    roughness: 0.72,
  });
  const crateMat = new THREE.MeshStandardMaterial({
    color: 0xc8b08c,
    roughness: 0.82,
  });
  const poiDotMat = new THREE.MeshBasicMaterial({ color: 0xffc800 });

  // =========================================================================
  // REAL-TIME PLANAR REFLECTION FLOOR + TRANSLUCENT EPOXY OVERLAY
  // =========================================================================
  const floorGeo = new THREE.PlaneGeometry(76, 72);

  // 1. Real mirror reflector underneath (creates genuine reflections of hanging strips, lights, walls!)
  const reflector = new Reflector(floorGeo, {
    clipBias: 0.003,
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0xbcbab4,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.set(0, 0, 0);
  scene.add(reflector);

  // 2. Frosted/polished light-grey concrete epoxy glaze over reflector (softens reflection like polished museum floor)
  const epoxyTex = makeEpoxyFloorTexture();
  const floorOverlayMat = new THREE.MeshStandardMaterial({
    map: epoxyTex,
    color: 0xd8d6d0,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.62,
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorOverlayMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, 0.005, 0);
  floorMesh.name = 'walkable_floor';
  scene.add(floorMesh);

  // Warm diagonal sunlight bands across the central hall floor & right wall
  const sunbeamFloorMat = new THREE.MeshBasicMaterial({
    color: 0xfff5d6,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const sunbeamWallMat = new THREE.MeshBasicMaterial({
    color: 0xfff6dc,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  for (let z = -15; z <= 17; z += 4.6) {
    // Floor light band
    const fStrip = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 0.68), sunbeamFloorMat);
    fStrip.rotation.x = -Math.PI / 2;
    fStrip.position.set(0.9, 0.012, z);
    scene.add(fStrip);

    // Matching diagonal light stripe climbing the east wall
    const wStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 4.6), sunbeamWallMat);
    wStrip.position.set(4.71, 2.3, z);
    wStrip.rotation.y = -Math.PI / 2;
    wStrip.rotation.z = -0.22;
    scene.add(wStrip);
  }

  // Subtle floating gallery dust motes catching sunlight
  const dustGeo = new THREE.BufferGeometry();
  const dustCount = 260;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 9.2;
    dustPos[i * 3 + 1] = 0.4 + Math.random() * 5.2;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 38;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xfff8e2,
    size: 0.045,
    transparent: true,
    opacity: 0.45,
  });
  const dustMotes = new THREE.Points(dustGeo, dustMat);
  scene.add(dustMotes);

  // =========================================================================
  // ARCHITECTURAL WALLS WITH THICK RECESSED DOORWAYS & LINTELS
  // =========================================================================
  const H = 6.2; // Tall museum ceiling height
  const DOOR_H = 3.55; // Recessed portal height
  const T = 0.56; // Thick architectural museum wall

  function addWall(x, z, w, d, mat = wallMat, h = H, yCenter = h / 2) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, yCenter, z);
    scene.add(mesh);
    return mesh;
  }

  // Helper: doorway lintel (header beam above every opening so doorways look like real portals!)
  function addLintel(x, z, w, d, mat = wallMat) {
    const lh = H - DOOR_H;
    addWall(x, z, w, d, mat, lh, DOOR_H + lh / 2);
  }

  // Helper: subtle glowing yellow POI dot for exhibits
  function addPoiDot(x, y, z) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), poiDotMat);
    dot.position.set(x, y, z);
    scene.add(dot);
    poiDots.push(dot);
    return dot;
  }

  // Central Spine: Lobby (z: 20..28), Hall (z: -20..20), Next (z: -28..-20)
  addWall(0, 28, 10.6, T);
  addWall(-5, 24, T, 8);
  addWall(5, 24, T, 8);
  // Lobby <-> Hall portal (doorway x: -2.2..2.2)
  addWall(-3.6, 20, 2.8, T);
  addWall(3.6, 20, 2.8, T);
  addLintel(0, 20, 4.4, T);

  // Hall West wall (x = -5) with 3 portals: chairs (z=13), crowd (z=2), songs (z=-10)
  addWall(-5, 17.7, T, 4.6);
  addLintel(-5, 13, T, 4.8);
  addWall(-5, 7.5, T, 6.2);
  addLintel(-5, 2, T, 4.8);
  addWall(-5, -4.0, T, 7.2);
  addLintel(-5, -10, T, 4.8);
  addWall(-5, -16.2, T, 7.6);

  // Hall East wall (x = 5) with 3 portals: stacks (z=13), tunnel (z=2), lamps (z=-10)
  addWall(5, 17.7, T, 4.6);
  addLintel(5, 13, T, 4.8);
  addWall(5, 7.5, T, 6.2);
  addLintel(5, 2, T, 4.8);
  addWall(5, -4.0, T, 7.2);
  addLintel(5, -10, T, 4.8);
  addWall(5, -16.2, T, 7.6);

  // Hall <-> Next yellow room portal (z = -20)
  addWall(-3.6, -20, 2.8, T, yellowWallMat);
  addWall(3.6, -20, 2.8, T, yellowWallMat);
  addLintel(0, -20, 4.4, T, yellowWallMat);
  addWall(0, -28, 10.6, T, yellowWallMat);
  addWall(-5, -24, T, 8, yellowWallMat);
  addWall(5, -24, T, 8, yellowWallMat);

  // West Wing Rooms
  // Chairs: x -19..-5, z 8..18
  addWall(-12, 18, 14, T);
  addWall(-12, 8, 14, T);
  addWall(-19, 13, T, 10);

  // Crowd: x -19..-5, z -3..7
  addWall(-12, 7, 14, T);
  addWall(-12, -3, 14, T);
  // Crowd <-> Works portal (x = -19, z = 2)
  addWall(-19, 5.5, T, 3.0);
  addWall(-19, -1.5, T, 3.0);
  addLintel(-19, 2, T, 4.0);

  // Works: x -29..-19, z -3..7
  addWall(-24, 7, 10, T);
  addWall(-24, -3, 10, T);
  addWall(-29, 2, T, 10);

  // Songs: x -19..-5, z -15..-5
  addWall(-12, -5, 14, T);
  addWall(-12, -15, 14, T);
  addWall(-19, -10, T, 10);

  // East Wing Rooms
  // Stacks: x 5..19, z 8..18
  addWall(12, 18, 14, T);
  addWall(12, 8, 14, T);
  // Stacks <-> Ocean portal (x = 19, z = 13)
  addWall(19, 16.5, T, 3.0);
  addWall(19, 9.5, T, 3.0);
  addLintel(19, 13, T, 4.0);

  // Ocean (Thames): x 19..29, z 8..18
  addWall(24, 18, 10, T);
  addWall(24, 8, 10, T);
  addWall(29, 16.8, T, 2.4);
  addWall(29, 9.2, T, 2.4);
  addLintel(29, 13, T, 5.2);

  // Tunnel (Alley): x 5..19, z -3..7
  addWall(12, 7, 14, T);
  addWall(12, -3, 14, T);
  addWall(19, 2, T, 10);

  // Lamps: x 5..19, z -15..-5
  addWall(12, -5, 14, T);
  addWall(12, -15, 14, T);
  // Lamps <-> Journal portal (x = 19, z = -10)
  addWall(19, -6.5, T, 3.0);
  addWall(19, -13.5, T, 3.0);
  addLintel(19, -10, T, 4.0);

  // Journal: x 19..29, z -15..-5
  addWall(24, -5, 10, T);
  addWall(24, -15, 10, T);
  addWall(29, -10, T, 10);

  // =========================================================================
  // ARCHITECTURAL CEILINGS + LINEAR WHITE LIGHT BARS
  // =========================================================================
  ROOMS.forEach((r) => {
    const cMat =
      r.id === 'next'
        ? new THREE.MeshStandardMaterial({ color: 0xffc800, roughness: 0.65, transparent: true, opacity: 1 })
        : ceilingMat;
    const cMesh = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.d), cMat);
    cMesh.rotation.x = Math.PI / 2;
    cMesh.position.set(r.x, H, r.z);
    scene.add(cMesh);
    if (r.id === 'hall' || r.id === 'lobby') hallCeilingMeshes.push(cMesh);
    else sideCeilingMeshes.push(cMesh);

    if (r.id === 'hall') {
      // Rhythmic horizontal white LED light bars across the tall hall ceiling (signature look!)
      for (let z = -18; z <= 18; z += 4.5) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 0.42), ceilingLightMat);
        bar.rotation.x = Math.PI / 2;
        bar.position.set(0, H - 0.02, z);
        scene.add(bar);
        hallCeilingMeshes.push(bar);
      }
    } else if (r.id !== 'next') {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(r.w * 0.62, 6), 0.36), ceilingLightMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(r.x, H - 0.02, r.z);
      scene.add(bar);
      sideCeilingMeshes.push(bar);
    }
  });

  // =========================================================================
  // 1. LOBBY — Hero title wall + circular Oliver portrait
  // =========================================================================
  const lobbyWallTex = makeLobbyWallTexture();
  const lobbySign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 2.6),
    new THREE.MeshBasicMaterial({ map: lobbyWallTex })
  );
  lobbySign.position.set(-4.68, 2.4, 24);
  lobbySign.rotation.y = Math.PI / 2;
  scene.add(lobbySign);

  const oliverTex = loader.load('./art/oliver.jpg');
  oliverTex.colorSpace = THREE.SRGBColorSpace;
  const lobbyCircle = new THREE.Mesh(
    new THREE.CircleGeometry(1.18, 48),
    new THREE.MeshBasicMaterial({ map: oliverTex })
  );
  lobbyCircle.position.set(4.68, 2.35, 24);
  lobbyCircle.rotation.y = -Math.PI / 2;
  scene.add(lobbyCircle);

  const lobbyRing = new THREE.Mesh(
    new THREE.RingGeometry(1.18, 1.27, 48),
    new THREE.MeshBasicMaterial({ color: 0xffc800, side: THREE.DoubleSide })
  );
  lobbyRing.position.set(4.67, 2.35, 24);
  lobbyRing.rotation.y = -Math.PI / 2;
  scene.add(lobbyRing);

  // =========================================================================
  // 2. HALL ("장마다 한 장") — 160 Dense Hanging Paper Strips (1 strip = 1,000 words)
  // =========================================================================
  const chapters = NOVEL_STATS.chapters || [];
  const maxWords = Math.max(...chapters.map((c) => c.words), 5374);
  const whitePaperMat = new THREE.MeshStandardMaterial({
    color: 0xfbfaf6,
    roughness: 0.65,
    side: THREE.DoubleSide,
  });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x9e9c96 });
  const wireGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.9, 4);

  // Build 160 dense strips across 16 rows x 10 columns (mirroring the reference gallery's dense canopy!)
  // Each strip maps to its corresponding chapter out of the 53 chapters
  const totalStrips = 160;
  const cols = 10;
  const rows = 16;

  for (let i = 0; i < totalStrips; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const chIdx = Math.min(chapters.length - 1, Math.floor((i / totalStrips) * chapters.length));
    const ch = chapters[chIdx] || { num: 1, roman: 'CHAPTER I.', title: '', words: 2500, snippet: '' };
    const isKey = KEY_CHAPTER_NUMS.has(ch.num) && (i % 3 === 0 || col === 2 || col === 7);

    const x = -4.05 + col * 0.9 + ((row % 2) * 0.14 - 0.07);
    const z = 18.2 - row * 2.36;

    // Short near entrance, dramatically varied lengths along the corridor based on actual chapter word count!
    const normW = ch.words / maxWords;
    const wave = 0.35 * Math.sin(col * 0.9 + row * 0.6);
    const stripH = THREE.MathUtils.clamp(0.75 + normW * 2.35 + wave, 0.55, 3.35);
    const stripW = 0.36;

    let mat = whitePaperMat;
    if (isKey) {
      mat = new THREE.MeshStandardMaterial({
        color: 0xffc800,
        emissive: 0xffc800,
        emissiveIntensity: 0.1,
        roughness: 0.5,
        side: THREE.DoubleSide,
      });
      yellowStripMats.push(mat);
    }

    const dropOffset = 0.35 + ((col * 7 + row * 3) % 5) * 0.12;
    const topY = H - dropOffset;

    // Thin vertical suspension wire
    const wire = new THREE.Mesh(wireGeo, wireMat);
    wire.scale.y = dropOffset / 0.9;
    wire.position.set(x, H - dropOffset / 2, z);
    scene.add(wire);

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(stripW, stripH), mat);
    mesh.position.set(x, topY - stripH / 2, z);
    mesh.rotation.y = ((i % 5) - 2) * 0.025;
    scene.add(mesh);

    interactables.push({
      mesh,
      label: `제${ch.num}장 (${ch.words.toLocaleString()}단어) 보기`,
      onClick: () => ({
        eyebrow: `${ch.roman} · ${ch.words.toLocaleString()}단어${KEY_CHAPTER_NUMS.has(ch.num) ? ' · 핵심 전환점' : ''}`,
        title: `제${ch.num}장`,
        desc: ch.title,
        quote: ch.snippet ? `“${ch.snippet}…”` : '',
        source: '찰스 디킨스 《올리버 트위스트》 원문 (Project Gutenberg #730)',
      }),
    });
  }

  // Crisp giant museum numerals right next to each doorway
  const wallNums = [
    { x: -4.69, z: 17.6, ry: Math.PI / 2, num: '36', title: '빈 식탁과 의자', sub: '1834 신구빈법 · 구빈원', align: 'left' },
    { x: -4.69, z: 7.4, ry: Math.PI / 2, num: '12', title: '런던의 얼굴들', sub: '주요 등장인물 초상화', align: 'left' },
    { x: -4.69, z: -4.0, ry: Math.PI / 2, num: '4', title: '가까이 가면 한 장면', sub: '움직이는 전시 영상', align: 'left' },
    { x: 4.69, z: 17.6, ry: -Math.PI / 2, num: '6', title: '가져가세요', sub: '거리의 창작 시편 6편', align: 'right' },
    { x: 4.69, z: 7.4, ry: -Math.PI / 2, num: '24', title: '안개 낀 골목', sub: '새프런 힐 24개 장', align: 'right' },
    { x: 4.69, z: -4.0, ry: -Math.PI / 2, num: '160K', title: '활자의 부피', sub: '총 160,579단어의 기록', align: 'right' },
  ];
  wallNums.forEach((wn) => {
    const tex = makeWallNumberTexture(wn.num, wn.title, wn.sub, wn.align);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.55),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    m.position.set(wn.x, 2.35, wn.z);
    m.rotation.y = wn.ry;
    scene.add(m);
  });

  // =========================================================================
  // 3. CHAIRS ("빈 식탁과 의자") — 36 Wooden Workhouse Chairs + 1 Yellow Oliver Chair
  // =========================================================================
  const seatGeo = new THREE.BoxGeometry(0.46, 0.06, 0.46);
  const backGeo = new THREE.BoxGeometry(0.46, 0.54, 0.05);
  const legGeo = new THREE.BoxGeometry(0.05, 0.46, 0.05);
  const yellowChairMat = new THREE.MeshStandardMaterial({
    color: 0xffc800,
    emissive: 0xffc800,
    emissiveIntensity: 0.14,
    roughness: 0.42,
  });
  yellowStripMats.push(yellowChairMat);

  function createChair(x, z, rotY, isYellow = false) {
    const g = new THREE.Group();
    const mat = isYellow ? yellowChairMat : darkWoodMat;
    const seat = new THREE.Mesh(seatGeo, mat);
    seat.position.y = 0.46;
    g.add(seat);
    const back = new THREE.Mesh(backGeo, mat);
    back.position.set(0, 0.73, -0.2);
    g.add(back);
    [
      [-0.19, 0.23, -0.19],
      [0.19, 0.23, -0.19],
      [-0.19, 0.23, 0.19],
      [0.19, 0.23, 0.19],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeo, mat);
      leg.position.set(lx, ly, lz);
      g.add(leg);
    });
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    scene.add(g);
    return g;
  }

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 9; col++) {
      const cx = -8.8 - row * 1.65;
      const cz = 9.4 + col * 0.9;
      createChair(cx, cz, -Math.PI / 2, false);
      if (row === 0 && col % 2 === 0) {
        const slipData = WORKHOUSE_SLIPS[Math.floor(col / 2)];
        if (slipData) {
          const slip = new THREE.Mesh(
            new THREE.PlaneGeometry(0.28, 0.36),
            new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
          );
          slip.rotation.x = -Math.PI / 2;
          slip.position.set(cx, 0.505, cz);
          scene.add(slip);
          addPoiDot(cx, 0.62, cz);
          interactables.push({
            mesh: slip,
            label: `구빈원 기록 · ${slipData.title} 보기`,
            onClick: () => ({
              eyebrow: `구빈원 기록 · ${slipData.chapter}`,
              title: slipData.title,
              desc: slipData.desc,
              quote: slipData.quote,
              source: `원작 ${slipData.chapter}`,
            }),
          });
        }
      }
    }
  }

  createChair(-16.4, 13, Math.PI / 2, true);
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.1, 0.1, 20),
    new THREE.MeshStandardMaterial({ color: 0x3b2c1d, roughness: 0.7 })
  );
  bowl.position.set(-16.4, 0.54, 13);
  scene.add(bowl);
  const bowlDot = addPoiDot(-16.4, 0.76, 13);
  [bowl, bowlDot].forEach((m) =>
    interactables.push({
      mesh: m,
      label: '올리버의 빈 죽그릇 — “조금만 더 주세요” 보기',
      onClick: () => ({
        eyebrow: '제2장 · 구빈원 식당',
        title: '빈 죽그릇 — “Please, sir, I want some more.”',
        desc: '제비뽑기에 뽑힌 아홉 살 올리버가 빈 그릇과 숟가락을 들고 일어나 배식대 앞으로 걸어갔습니다. 이 작은 그릇 하나가 1834년 신구빈법의 냉혹함을 고발하는 상징이 되었습니다.',
        quote: '“Please, sir, I want some more.”',
        source: '찰스 디킨스 《올리버 트위스트》 제2장',
      }),
    })
  );

  const whScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 2.8),
    new THREE.MeshBasicMaterial({ map: makeWorkhouseScreenTexture() })
  );
  whScreen.position.set(-18.68, 2.55, 13);
  whScreen.rotation.y = Math.PI / 2;
  scene.add(whScreen);

  // =========================================================================
  // 4. STACKS ("가져가세요") — 6 Collectible Poem Stacks
  // =========================================================================
  POEMS.forEach((poem, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const sx = 9.0 + col * 3.4;
    const sz = 10.8 + row * 4.4;

    const stack = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.58, 1.32),
      new THREE.MeshStandardMaterial({ color: 0xfaf9f5, roughness: 0.65 })
    );
    stack.position.set(sx, 0.29, sz);
    scene.add(stack);

    const topSheet = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 1.28),
      new THREE.MeshBasicMaterial({ map: makePoemTopTexture(poem, idx) })
    );
    topSheet.rotation.x = -Math.PI / 2;
    topSheet.position.set(sx, 0.585, sz);
    scene.add(topSheet);
    const dot = addPoiDot(sx, 0.78, sz);

    [topSheet, dot].forEach((m) =>
      interactables.push({
        mesh: m,
        label: `시 가져가기 · ${poem.title}`,
        onClick: () => ({
          id: poem.id,
          type: 'poem',
          eyebrow: poem.category,
          title: poem.title,
          desc: poem.subtitle,
          poemBody: poem.body,
          source: poem.source,
          collectible: true,
        }),
      })
    );
  });

  // =========================================================================
  // 5. CROWD ("런던의 얼굴들") — 12 Turning Character Portraits on Pedestals
  // =========================================================================
  CHARACTERS.forEach((ch, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const px = -7.6 - col * 3.0;
    const pz = -1.2 + row * 3.2;

    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.22, 0.48), jambMat);
    ped.position.set(px, 0.61, pz);
    scene.add(ped);

    const pivot = new THREE.Group();
    pivot.position.set(px, 1.78, pz);

    let tex;
    if (ch.art) {
      tex = loader.load(ch.art);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 16;
    } else {
      tex = makeTypoPortraitTexture(ch);
    }

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.98, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.45 })
    );
    pivot.add(frame);

    const front = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.9),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    front.position.z = 0.045;
    pivot.add(front);

    scene.add(pivot);
    portraits.push(pivot);

    interactables.push({
      mesh: front,
      label: `${ch.name} (${ch.mentions}회 등장) 기록 보기`,
      onClick: () => ({
        eyebrow: `인물 도감 · 원문 ${ch.mentions}회 등장`,
        title: `${ch.name} (${ch.en})`,
        desc: ch.desc,
        quote: ch.quote,
        art: ch.art,
        source: ch.role,
      }),
    });
  });

  // =========================================================================
  // 6. WORKS ("런던의 물건들") — 12 Glowing Open Crates
  // =========================================================================
  ARTIFACTS.forEach((art, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const wx = -21.2 - col * 2.8;
    const wz = -1.6 + row * 2.4;

    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 0.95), crateMat);
    crate.position.set(wx, 0.425, wz);
    scene.add(crate);

    const inner = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.78),
      new THREE.MeshBasicMaterial({ color: 0xffd54f })
    );
    inner.rotation.x = -Math.PI / 2;
    inner.position.set(wx, 0.86, wz);
    scene.add(inner);

    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.48),
      new THREE.MeshBasicMaterial({ map: makeCrateLabelTexture(art, idx), side: THREE.DoubleSide })
    );
    card.position.set(wx, 1.28, wz);
    card.rotation.y = Math.PI / 2;
    scene.add(card);

    interactables.push({
      mesh: card,
      label: `소장품 · ${art.name} 보기`,
      onClick: () => ({
        eyebrow: `소장품 · ${art.chapter}`,
        title: art.name,
        desc: art.desc,
        source: `찰스 디킨스 《올리버 트위스트》 ${art.chapter}`,
      }),
    });
  });

  // =========================================================================
  // 7. TUNNEL ("안개 낀 골목") — Dramatic Dark Stone Archway Tunnel (Visible from Hall!)
  // =========================================================================
  const stoneTex = makeStoneTunnelTexture();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: 0x626670,
    roughness: 0.92,
  });

  for (let i = 0; i < 24; i++) {
    const tx = 6.2 + i * 0.5;
    const archW = 2.75 + Math.sin(i * 0.35) * 0.28;
    const leftP = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.6, 3.0), stoneMat);
    leftP.position.set(tx, 1.8, 2 - archW / 2 - 1.5);
    scene.add(leftP);

    const rightP = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.6, 3.0), stoneMat);
    rightP.position.set(tx, 1.8, 2 + archW / 2 + 1.5);
    scene.add(rightP);

    const topP = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.2, archW + 1.4), stoneMat);
    topP.position.set(tx, 4.1, 2);
    scene.add(topP);
  }

  // Moody blue-amber lantern light inside the tunnel (creates contrast visible from central hall!)
  const tunnelLight = new THREE.PointLight(0x6b9ac4, 2.2, 16);
  tunnelLight.position.set(14.5, 2.5, 2);
  scene.add(tunnelLight);

  const alleyTex = loader.load('./art/scene_london_fog.jpg');
  alleyTex.colorSpace = THREE.SRGBColorSpace;
  const alleyEnd = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 2.7),
    new THREE.MeshBasicMaterial({ map: alleyTex })
  );
  alleyEnd.position.set(18.68, 2.05, 2);
  alleyEnd.rotation.y = -Math.PI / 2;
  scene.add(alleyEnd);
  interactables.push({
    mesh: alleyEnd,
    label: '새프런 힐의 안개 골목 보기',
    onClick: () => ({
      eyebrow: '제8장 · 런던 입성',
      title: '70마일 너머의 안개 골목',
      desc: '일주일을 걸어 도착한 새프런 힐과 필드 레인. 24개의 돌 판재는 페이긴의 소굴과 런던 뒷골목을 배경으로 펼쳐지는 24개 장의 무게를 나타냅니다.',
      art: './art/scene_london_fog.jpg',
      quote: '“A dirtier or more wretched place he had never seen.”',
      source: '원작 제8장',
    }),
  });

  // =========================================================================
  // 8. OCEAN / THAMES ("템스강의 안개") — Giant Window Overlooking Animated Thames
  // =========================================================================
  const thamesTex = loader.load('./art/scene_thames_bridge.jpg');
  thamesTex.colorSpace = THREE.SRGBColorSpace;
  const thamesWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 3.3),
    new THREE.MeshBasicMaterial({ map: thamesTex })
  );
  thamesWindow.position.set(28.68, 2.25, 13);
  thamesWindow.rotation.y = -Math.PI / 2;
  scene.add(thamesWindow);

  riverWaterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 5.6),
    new THREE.MeshPhysicalMaterial({
      color: 0x162436,
      roughness: 0.1,
      metalness: 0.5,
      clearcoat: 1.0,
      emissive: 0x1a2838,
      emissiveIntensity: 0.38,
    })
  );
  riverWaterMesh.rotation.x = -Math.PI / 2;
  riverWaterMesh.position.set(26.2, 0.02, 13);
  scene.add(riverWaterMesh);

  interactables.push({
    mesh: thamesWindow,
    label: '자정의 템스강 · 제46장 런던 브리지 보기',
    onClick: () => ({
      eyebrow: '제46장 · 자정의 템스강',
      title: '런던 브리지의 돌계단',
      desc: '일요일 밤 자정, 낸시는 사익스의 감시를 피해 안개 낀 런던 브리지 계단에서 브라운로와 로즈에게 올리버를 구할 진실을 전합니다.',
      art: './art/scene_thames_bridge.jpg',
      quote: '“The tower of old Saint Saviour’s Church struck twelve.”',
      source: '원작 제46장',
    }),
  });

  // =========================================================================
  // 9. SONGS / CINEMA ("가까이 가면 한 장면") — 4 Facing Animated Cinema Screens
  // =========================================================================
  CINEMA_SCENES.forEach((sc, idx) => {
    const isNorth = idx < 2;
    const sx = -9.5 - (idx % 2) * 5.2;
    const sz = isNorth ? -14.68 : -5.32;
    const ry = isNorth ? 0 : Math.PI;

    const tex = loader.load(sc.art);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(0.86, 0.86);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 2.15),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    screen.position.set(sx, 2.25, sz);
    screen.rotation.y = ry;
    scene.add(screen);

    const glowColor = new THREE.Color(sc.color);
    const floorGlowMat = new THREE.MeshBasicMaterial({
      color: glowColor,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.6), floorGlowMat);
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.set(sx, 0.016, sz + (isNorth ? 1.5 : -1.5));
    scene.add(glowPlane);

    cinemaTextures.push({
      tex,
      floorMat: floorGlowMat,
      pos: new THREE.Vector3(sx, 1.6, sz),
      phase: idx * 1.5,
    });

    interactables.push({
      mesh: screen,
      label: `영상 장면 · ${sc.title} 보기`,
      onClick: () => ({
        eyebrow: '가까이 가면 한 장면',
        title: sc.title,
        desc: sc.desc,
        quote: sc.quote,
        art: sc.art,
        source: sc.subtitle,
      }),
    });
  });

  // =========================================================================
  // 10. LAMPS ("켜 둔 밤") — 6 Proximity-Reactive Lamps
  // =========================================================================
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6, roughness: 0.4 });
  NOCTURNES.forEach((n, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const lx = 8.4 + col * 3.6;
    const lz = -12.4 + row * 4.8;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 2.1, 12), poleMat);
    pole.position.set(lx, 1.05, lz);
    scene.add(pole);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff3c4,
      emissive: 0xffc800,
      emissiveIntensity: 0.65,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), bulbMat);
    bulb.position.set(lx, 2.2, lz);
    scene.add(bulb);

    const glowLight = new THREE.PointLight(0xffd269, 0.9, 7.5);
    glowLight.position.set(lx, 2.2, lz);
    scene.add(glowLight);

    lampNodes.push({ bulbMat, glowLight, pos: new THREE.Vector3(lx, 1.6, lz) });

    interactables.push({
      mesh: bulb,
      label: `켜 둔 밤 · ${n.title} 보기`,
      onClick: () => ({
        eyebrow: `켜 둔 밤 · ${n.chapter}`,
        title: n.title,
        desc: n.desc,
        quote: n.question,
        source: `원작 ${n.chapter}`,
      }),
    });
  });

  // =========================================================================
  // 11. JOURNAL ("세 편의 길이") — 3 Continuous Wall-to-Floor Essay Paper Rolls
  // =========================================================================
  ESSAYS.forEach((essay, idx) => {
    const ez = -13.0 + idx * 3.0;
    const tex = makeEssayRollTexture(essay);
    const rollW = 1.45;
    const wallH = 3.8;
    const floorLen = 1.4 + (essay.charCount / 1640) * 2.2;

    const wallPart = new THREE.Mesh(
      new THREE.PlaneGeometry(rollW, wallH),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    wallPart.position.set(28.68, wallH / 2 + 0.05, ez);
    wallPart.rotation.y = -Math.PI / 2;
    scene.add(wallPart);

    const floorPart = new THREE.Mesh(
      new THREE.PlaneGeometry(rollW, floorLen),
      new THREE.MeshStandardMaterial({ color: 0xfcfbf7, roughness: 0.7 })
    );
    floorPart.rotation.x = -Math.PI / 2;
    floorPart.rotation.z = Math.PI / 2;
    floorPart.position.set(28.68 - floorLen / 2, 0.015, ez);
    scene.add(floorPart);
    const dot = addPoiDot(28.4, 1.45, ez);

    [wallPart, dot].forEach((m) =>
      interactables.push({
        mesh: m,
        label: `에세이 전문 읽기 · ${essay.title}`,
        onClick: () => ({
          id: essay.id,
          type: 'essay',
          eyebrow: essay.category,
          title: essay.title,
          desc: essay.subtitle,
          paragraphs: essay.paragraphs,
          source: essay.source,
        }),
      })
    );
  });

  // =========================================================================
  // 12. NEXT ("무제 · 다음 장") — Radiant Yellow Room + Pedestal Dot + Sound Wall
  // =========================================================================
  const nextPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.95, 0.9),
    new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.5 })
  );
  nextPedestal.position.set(0, 0.475, -24.2);
  scene.add(nextPedestal);

  const wishDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0xffc800,
      emissive: 0xffc800,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    })
  );
  wishDot.position.set(0, 1.15, -24.2);
  scene.add(wishDot);

  interactables.push({
    mesh: wishDot,
    label: '노란 점을 눌러 한 줄 다짐 남기기',
    onClick: () => ({ action: 'openWish' }),
  });

  const nextWallTex = makeNextWallTexture('더 주세요', '');
  nextWallMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 3.4),
    new THREE.MeshBasicMaterial({ map: nextWallTex })
  );
  nextWallMesh.position.set(0, 2.55, -27.68);
  scene.add(nextWallMesh);

  interactables.push({
    mesh: nextWallMesh,
    label: '단어가 내는 소리 열기',
    onClick: () => ({ action: 'openWord' }),
  });

  function updateNextWall(word, wish) {
    if (!nextWallMesh) return;
    const newTex = makeNextWallTexture(word || '더 주세요', wish || '');
    nextWallMesh.material.map.dispose();
    nextWallMesh.material.map = newTex;
    nextWallMesh.material.needsUpdate = true;
  }

  // =========================================================================
  // 13. 3D WINTER LONDON NIGHT SKY + SATURN ("하늘 보기" or Look Straight Up!)
  // =========================================================================
  const skyGroup = new THREE.Group();
  skyGroup.visible = false;
  scene.add(skyGroup);

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(95, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0x050812, side: THREE.BackSide })
  );
  skyGroup.add(skyDome);

  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(1100 * 3);
  for (let i = 0; i < 1100; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.48;
    const r = 68 + Math.random() * 14;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = 16 + r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  skyGroup.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xf7f5ee, size: 0.55 })));

  // 3D Saturn with rings right overhead
  const saturnGroup = new THREE.Group();
  saturnGroup.position.set(0, 58, -4);
  const saturnBody = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xf5d68e })
  );
  const saturnRing = new THREE.Mesh(
    new THREE.RingGeometry(2.8, 4.4, 48),
    new THREE.MeshBasicMaterial({ color: 0xd9be7a, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  saturnRing.rotation.x = Math.PI / 2.6;
  saturnRing.rotation.y = 0.4;
  saturnGroup.add(saturnBody, saturnRing);
  skyGroup.add(saturnGroup);

  const constellations = [
    { name: '오리온자리', pts: [[-10, 55, -8], [-6, 57, -10], [-8, 52, -6], [-7, 52, -5.5], [-6, 52, -5], [-9, 47, -4], [-4, 48, -6]] },
    { name: '황소자리', pts: [[-22, 54, 4], [-18, 56, 2], [-15, 58, 0], [-17, 52, 6]] },
    { name: '쌍둥이자리', pts: [[10, 57, -12], [14, 56, -10], [12, 51, -8], [16, 50, -6]] },
    { name: '큰개자리', pts: [[4, 52, 8], [8, 50, 10], [11, 47, 13], [6, 46, 12]] },
    { name: '페르세우스자리', pts: [[-14, 54, -20], [-10, 56, -22], [-6, 53, -18], [-8, 50, -16]] },
  ];

  constellations.forEach((con) => {
    const vecs = con.pts.map((p) => new THREE.Vector3(...p));
    skyGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(vecs),
        new THREE.LineBasicMaterial({ color: 0xffc800, transparent: true, opacity: 0.55 })
      )
    );
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: makeConstellationLabelTexture(con.name), transparent: true })
    );
    sprite.position.set(vecs[0].x, vecs[0].y + 1.2, vecs[0].z + 1.8);
    sprite.scale.set(8.5, 2.1, 1);
    skyGroup.add(sprite);
  });

  // =========================================================================
  // LIGHTING (Crisp Bright Daylight Gallery vs. Night Flashlight Mode)
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe4e2dc, 1.75);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfff9ea, 0.95);
  dirLight.position.set(-14, 28, 12);
  scene.add(dirLight);

  // Subtle warm ambient fill in the central corridor
  const hallFill1 = new THREE.PointLight(0xfff8e6, 0.65, 28);
  hallFill1.position.set(0, 4.8, 10);
  scene.add(hallFill1);
  const hallFill2 = new THREE.PointLight(0xfff8e6, 0.65, 28);
  hallFill2.position.set(0, 4.8, -10);
  scene.add(hallFill2);

  const flashlight = new THREE.SpotLight(0xfff4d6, 0, 28, Math.PI / 4.2, 0.55, 1.15);
  flashlight.position.set(0, 0, 0);
  const flashTarget = new THREE.Object3D();
  flashTarget.position.set(0, 0, -5);
  camera.add(flashlight);
  camera.add(flashTarget);
  flashlight.target = flashTarget;
  scene.add(camera);

  let isNight = false;
  let isSkyOpen = false;

  function setNightMode(night) {
    isNight = night;
    if (!isSkyOpen) {
      scene.background = new THREE.Color(night ? 0x070910 : 0xf1f0ec);
      scene.fog = new THREE.Fog(night ? 0x070910 : 0xf1f0ec, 16, 66);
    }
    hemiLight.intensity = night ? 0.14 : 1.75;
    dirLight.intensity = night ? 0.04 : 0.95;
    hallFill1.intensity = night ? 0.02 : 0.65;
    hallFill2.intensity = night ? 0.02 : 0.65;
    flashlight.intensity = night ? 4.8 : 0;
    sunbeamFloorMat.opacity = night ? 0.02 : 0.34;
    sunbeamWallMat.opacity = night ? 0.02 : 0.42;
    ceilingLightMat.opacity = night ? 0.06 : 0.98;
    floorOverlayMat.opacity = night ? 0.72 : 0.62;
    yellowStripMats.forEach((m) => {
      m.emissiveIntensity = night ? 0.95 : 0.1;
    });
  }

  function setSkyOpen(open) {
    if (isSkyOpen === open) return;
    isSkyOpen = open;
    skyGroup.visible = open;
    // Open hall ceiling so stars shine right through the hanging paper strips!
    hallCeilingMeshes.forEach((m) => {
      m.visible = !open;
    });
    if (open) {
      scene.background = new THREE.Color(0x050812);
      scene.fog = null;
    } else {
      setNightMode(isNight);
    }
  }

  setNightMode(false);

  function update(elapsed, camPos) {
    // 1. Turning portraits
    portraits.forEach((p) => {
      const dx = camPos.x - p.position.x;
      const dz = camPos.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      const targetY = dist < 8 ? Math.atan2(dx, dz) : 0;
      p.rotation.y += (targetY - p.rotation.y) * 0.06;
    });

    // 2. Cinema Ken Burns drift + proximity floor glow
    cinemaTextures.forEach((ct) => {
      const ox = 0.07 + Math.sin(elapsed * 0.25 + ct.phase) * 0.05;
      const oy = 0.07 + Math.cos(elapsed * 0.2 + ct.phase) * 0.04;
      ct.tex.offset.set(ox, oy);
      const dist = camPos.distanceTo(ct.pos);
      ct.floorMat.opacity = THREE.MathUtils.clamp(0.45 - dist * 0.03, 0.12, 0.45);
    });

    // 3. Lamps proximity brightening
    lampNodes.forEach((ln) => {
      const dist = camPos.distanceTo(ln.pos);
      const prox = THREE.MathUtils.clamp(1 - dist / 9, 0, 1);
      const base = isNight ? 1.2 : 0.45;
      ln.glowLight.intensity = base + prox * (isNight ? 3.5 : 1.5);
      ln.bulbMat.emissiveIntensity = 0.5 + prox * 1.4;
    });

    // 4. Subtle Thames shimmer + gently pulsing POI dots + drifting dust motes
    if (riverWaterMesh) {
      riverWaterMesh.material.emissiveIntensity = 0.3 + Math.sin(elapsed * 1.4) * 0.09;
    }
    const pulse = 1 + Math.sin(elapsed * 3.0) * 0.14;
    poiDots.forEach((d) => d.scale.setScalar(pulse));
    dustMotes.position.y = Math.sin(elapsed * 0.25) * 0.18;

    if (isSkyOpen) {
      skyGroup.rotation.y = elapsed * 0.01;
      saturnGroup.rotation.y = elapsed * 0.08;
    }
  }

  return {
    floorMesh,
    interactables,
    setNightMode,
    setSkyOpen,
    updateNextWall,
    update,
  };
}
