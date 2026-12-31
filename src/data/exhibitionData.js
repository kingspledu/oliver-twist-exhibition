import { NOVEL_STATS } from './chapters.js';

// Spatial floorplan: 12 rooms mirroring the exact architectural geometry of the reference gallery
// Center spine: lobby (south) -> hall (central corridor) -> next (north)
// West wing: chairs, crowd, works, songs
// East wing: stacks, ocean, tunnel, lamps, journal
export const ROOMS = [
  {
    id: 'lobby',
    short: '로비',
    name: '로비 · 올리버 트위스트',
    subtitle: 'PROLOGUE · 1838 LONDON',
    x: 0,
    z: 24,
    w: 10,
    d: 8,
    spawn: [0, 1.68, 26.2],
    lookAt: [0, 1.7, 20],
    mapRect: [86, 178, 48, 28],
    stats: [
      { value: '53장', label: '전체 연재 장수' },
      { value: '160,579', label: '원문 총 단어 수' },
    ],
    narrative:
      '1837년부터 1839년까지 연재된 찰스 디킨스의 두 번째 장편소설 《올리버 트위스트》를 평면의 책이 아닌 걸어 다니는 3D 공간으로 옮겼습니다. 구빈원의 빈 그릇에서 런던의 안개 낀 골목, 그리고 브라운로의 서재까지 16만 단어의 무게가 열두 개의 방으로 펼쳐집니다.',
    material:
      '중앙 벽면의 원형 초상화와 바닥의 반사광은 1838년 빅토리아 시대 런던의 빛과 그림자를 상징합니다.',
    tourText:
      '환영합니다. 이곳은 160,579개의 단어를 물리적 공간으로 번역한 《올리버 트위스트 회고전》의 로비입니다. 이제 중앙 홀로 들어가 보겠습니다.',
  },
  {
    id: 'hall',
    short: '홀',
    name: '장마다 한 장',
    subtitle: 'CENTRAL CORRIDOR · 53 CHAPTERS',
    x: 0,
    z: 0,
    w: 10,
    d: 40,
    spawn: [0, 1.68, 16],
    lookAt: [0, 2.2, -10],
    mapRect: [86, 46, 48, 132],
    stats: [
      { value: '53장', label: '천장 종이 띠 (1장 = 1띠)' },
      { value: '5,374단어', label: '가장 긴 장 (제39장)' },
    ],
    narrative:
      '천장에 매달린 53장의 종이 띠는 소설의 제1장부터 제53장까지를 뜻합니다. 각 종이의 길이는 실제 원문 단어 수에 정확히 비례합니다. 노란색 종이는 올리버의 운명이 뒤바뀌는 핵심 전환점 11개 장(구빈원 "더 주세요", 런던 입성, 소매치기 누명, 브라운로와의 만남, 낸시의 밀회 등)을 표시합니다.',
    material:
      '단어 1,000개당 약 0.65m의 종이 띠로 환산했습니다. 좌우 벽면의 거대한 숫자는 소설 전체의 부피를 보여줍니다.',
    tourText:
      '머리 위로 소설의 53개 장이 실제 분량대로 걸려 있습니다. 노란 종이들은 올리버의 삶이 크게 꺾이는 열한 번의 결정적 장면입니다.',
  },
  {
    id: 'chairs',
    short: '의자',
    name: '빈 식탁과 의자',
    subtitle: 'WORKHOUSE · CHAPTER 1–7',
    x: -12,
    z: 13,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.68, 13],
    lookAt: [-15.5, 1.5, 13],
    mapRect: [42, 136, 44, 34],
    stats: [
      { value: '36석', label: '구빈원 나무 의자' },
      { value: '1그릇', label: '하루 배급량 (묽은 죽)' },
    ],
    narrative:
      '1834년 영국의 신구빈법 아래 구빈원 아이들은 하루 세 번 묽은 죽 한 국자로 버텼습니다. 제비뽑기에 걸린 아홉 살 올리버가 빈 그릇을 들고 일어나 “선생님, 조금만 더 주세요(Please, sir, I want some more)”라고 말한 순간, 이 방의 유일한 노란 의자가 생겼습니다.',
    material:
      '의자 위 종이를 클릭하면 구빈원 시절(1~7장)의 실제 원문 발췌와 해설을 읽을 수 있습니다.',
    tourText:
      '구빈원의 방입니다. 늘어선 나무 의자들 맞은편에 놓인 단 하나의 노란 의자가 “조금만 더 주세요”를 외친 올리버의 자리입니다.',
  },
  {
    id: 'stacks',
    short: '시편',
    name: '가져가세요',
    subtitle: 'BROADSIDES & POEMS · 6 STACKS',
    x: 12,
    z: 13,
    w: 14,
    d: 10,
    spawn: [8.5, 1.68, 13],
    lookAt: [14.5, 1.2, 13],
    mapRect: [134, 136, 44, 34],
    stats: [
      { value: '6편', label: '올리버 트위스트 창작 시' },
      { value: '무한', label: '가져가도 줄지 않는 종이' },
    ],
    narrative:
      '19세기 런던 거리에서 팔리던 한 장짜리 시집(Broadside)처럼, 소설 속 장면을 바탕으로 새로 지은 여섯 편의 시를 바닥에 쌓아 두었습니다. 원하는 시 더미를 클릭하면 시를 읽고 내 기록함(가져온 종이)에 한 장 챙겨 갈 수 있습니다.',
    material:
      '종이를 가져가도 더미는 줄지 않습니다. 상단 [전체 기록] > [가져온 종이] 탭에서 언제든 다시 펼쳐 볼 수 있습니다.',
    tourText:
      '바닥에 쌓인 여섯 묶음의 종이는 소설에서 길어 올린 여섯 편의 창작 시입니다. 마음에 드는 시를 클릭해 한 장씩 챙겨 가세요.',
  },
  {
    id: 'crowd',
    short: '인물',
    name: '런던의 얼굴들',
    subtitle: 'CHARACTER GALLERY · 12 PORTRAITS',
    x: -12,
    z: 2,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.68, 2],
    lookAt: [-15, 1.65, 2],
    mapRect: [42, 98, 44, 38],
    stats: [
      { value: '12명', label: '주요 등장인물 초상' },
      { value: '879회', label: '올리버 최다 등장 횟수' },
    ],
    narrative:
      '《올리버 트위스트》의 세계를 움직이는 열두 명의 얼굴을 받침대 위에 세웠습니다. 선의와 탐욕, 연민과 배신이 교차하는 인물들은 관람객이 가까이 다가가면 조용히 시선을 돌립니다. 각 초상을 클릭하면 원문 등장 횟수와 인물 기록을 볼 수 있습니다.',
    material:
      '올리버(879), 사익스(446), 범블(393), 페이긴(303), 로즈(260), 브라운로(169), 도저(138), 낸시(111) 등 실제 원문 집계 기반.',
    tourText:
      '열두 명의 인물이 관람객을 바라보는 방입니다. 가까이 다가가면 초상들이 고개를 돌리며 자신의 이야기를 건넵니다.',
  },
  {
    id: 'works',
    short: '소장품',
    name: '런던의 물건들',
    subtitle: 'ARTIFACTS & MOTIFS · 12 CRATES',
    x: -24,
    z: 2,
    w: 10,
    d: 10,
    spawn: [-20.5, 1.68, 2],
    lookAt: [-25.5, 1.3, 2],
    mapRect: [8, 98, 34, 38],
    stats: [
      { value: '12점', label: '빛나는 열린 상자 소장품' },
      { value: '1838', label: '빅토리아 시대 물질 문화' },
    ],
    narrative:
      '소설의 결정적 사건은 늘 작은 물건 하나에서 시작됩니다. 빈 죽그릇, 실크 손수건, 어머니의 금 로켓과 반지, 5파운드 지폐, 뉴게이트 감옥의 열쇠까지—서사의 증거품 12점을 빛나는 나무 상자에 담았습니다.',
    material:
      '열린 상자 안의 노란 빛은 해당 물건이 서사의 전환점을 여는 단서임을 뜻합니다.',
    tourText:
      '빈 죽그릇부터 어머니의 금 로켓까지, 소설의 운명을 바꾼 열두 개의 물건이 상자 안에서 빛나고 있습니다.',
  },
  {
    id: 'tunnel',
    short: '골목',
    name: '안개 낀 골목',
    subtitle: 'SAFFRON HILL · FIELD LANE',
    x: 12,
    z: 2,
    w: 14,
    d: 10,
    spawn: [8.5, 1.68, 2],
    lookAt: [16, 1.6, 2],
    mapRect: [134, 98, 44, 38],
    stats: [
      { value: '24장', label: '런던 뒷골목 배경 장수' },
      { value: '70마일', label: '올리버가 걸어온 런던길' },
    ],
    narrative:
      '소워베리의 집을 도망쳐 7일 동안 70마일을 걸어 도착한 런던. 새프런 힐과 필드 레인의 좁은 골목을 겹겹이 세운 판재 터널로 구현했습니다. 터널 끝에는 1830년대 런던의 가스등이 안개 너머로 희미하게 빛납니다.',
    material:
      '겹쳐 선 24개의 판재는 페이긴의 소굴과 런던 빈민가를 다룬 24개 장의 무게를 나타냅니다.',
    tourText:
      '좁고 긴 판재들이 이어진 런던의 뒷골목입니다. 올리버가 70마일을 걸어 처음 마주한 차가운 도시의 부피를 지나갑니다.',
  },
  {
    id: 'ocean',
    short: '템스강',
    name: '템스강의 안개',
    subtitle: 'LONDON BRIDGE · MIDNIGHT',
    x: 24,
    z: 13,
    w: 10,
    d: 10,
    spawn: [20.5, 1.68, 13],
    lookAt: [26.5, 1.7, 13],
    mapRect: [178, 136, 34, 34],
    stats: [
      { value: '제46장', label: '런던 브리지 계단의 밀회' },
      { value: '자정', label: '낸시가 진실을 건넨 시각' },
    ],
    narrative:
      '전시장 동쪽 끝의 큰 창 너머로 자정의 템스강과 런던 브리지가 펼쳐집니다. 제46장, 낸시는 사익스의 감시를 피해 안개 낀 다리 계단에서 브라운로와 로즈에게 올리버의 비밀을 전합니다. 창을 클릭하면 그 밤의 기록을 자세히 읽을 수 있습니다.',
    material:
      '실시간 셰이더로 흔들리는 수면과 황금빛 가로등 반사가 창 너머에 흐릅니다.',
    tourText:
      '창 너머로 자정의 템스강이 흐릅니다. 제46장, 낸시가 목숨을 걸고 진실을 건넸던 런던 브리지의 밤을 바라보는 방입니다.',
  },
  {
    id: 'songs',
    short: '영상',
    name: '가까이 가면 한 장면',
    subtitle: 'CINEMA HALL · 4 MOVING SCENES',
    x: -12,
    z: -10,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.68, -10],
    lookAt: [-15, 1.7, -10],
    mapRect: [42, 54, 44, 44],
    stats: [
      { value: '4편', label: '움직이는 장면 영상' },
      { value: '공간 음향', label: '다가가면 울리는 테마' },
    ],
    narrative:
      '소설의 가장 극적인 네 장면을 움직이는 전시 영상으로 옮겼습니다. 구빈원의 햇살, 런던의 가스등 골목, 자정의 템스강, 브라운로의 서재가 마주 보는 스크린에서 재생되며 바닥에 각 장면의 빛이 번집니다.',
    material:
      '스크린을 클릭하면 해당 장면의 해설과 원문 인용구를 감상할 수 있습니다.',
    tourText:
      '네 개의 스크린이 마주 보는 영상의 방입니다. 스크린에 가까이 갈수록 바닥의 빛과 소리가 장면에 맞춰 반응합니다.',
  },
  {
    id: 'lamps',
    short: '등불',
    name: '켜 둔 밤',
    subtitle: 'NOCTURNES · 6 LAMPS',
    x: 12,
    z: -10,
    w: 14,
    d: 10,
    spawn: [8.5, 1.68, -10],
    lookAt: [14.5, 1.4, -10],
    mapRect: [134, 54, 44, 44],
    stats: [
      { value: '6개의 등', label: '소설 속 여섯 번의 밤' },
      { value: '근접 반응', label: '다가가면 밝아지는 불빛' },
    ],
    narrative:
      '《올리버 트위스트》의 가장 치열한 사건은 대부분 밤에 일어납니다. 처트시 저택 침입의 밤, 페이긴의 촛불 아래, 런던 브리지의 자정, 뉴게이트 감옥의 마지막 밤까지—여섯 개의 등불이 관람객이 다가갈 때마다 환해집니다.',
    material:
      '우하단 [불 끄기]를 눌러 야간 모드로 바꾸면 이 방의 등불들이 더욱 선명하게 빛납니다.',
    tourText:
      '소설 속 여섯 번의 결정적인 밤을 등불로 세운 방입니다. 다가가는 등불마다 그 밤의 질문과 기록이 밝아집니다.',
  },
  {
    id: 'journal',
    short: '글',
    name: '세 편의 길이',
    subtitle: 'THREE ESSAYS · FULL READING',
    x: 24,
    z: -10,
    w: 10,
    d: 10,
    spawn: [20.5, 1.68, -10],
    lookAt: [26.5, 1.5, -10],
    mapRect: [178, 54, 34, 44],
    stats: [
      { value: '3편', label: '전시 도록 창작 에세이' },
      { value: '비례 인쇄', label: '글자 수에 비례한 종이 길이' },
    ],
    narrative:
      '《올리버 트위스트》를 오늘의 시선으로 다시 읽은 세 편의 창작 에세이를 벽에서 바닥까지 이어지는 긴 종이 띠에 인쇄했습니다. 각 종이의 길이는 에세이의 실제 분량에 비례하며, 클릭하면 전문을 읽을 수 있습니다.',
    material:
      '1편: 「더 주세요」라는 문장의 무게 / 2편: 지하실과 서재, 런던의 두 얼굴 / 3편: 낸시의 선택.',
    tourText:
      '벽에서 바닥까지 흐르는 세 줄의 종이는 이번 전시를 위해 새로 쓴 세 편의 에세이입니다. 클릭해 전문을 읽어 보세요.',
  },
  {
    id: 'next',
    short: '다음 장',
    name: '무제 · 다음 장',
    subtitle: 'EPILOGUE · YOUR WORD',
    x: 0,
    z: -24,
    w: 10,
    d: 8,
    spawn: [0, 1.68, -21.5],
    lookAt: [0, 1.7, -27.5],
    mapRect: [86, 12, 48, 34],
    stats: [
      { value: '제54장', label: '관람객이 쓰는 다음 장' },
      { value: '단어 → 소리', label: '한글 음절의 화음 변환' },
    ],
    narrative:
      '전시장의 가장 북쪽, 온 벽이 노란색(#ffc800)으로 채워진 마지막 방입니다. 1838년의 소설은 제53장에서 끝났지만, 당신이 오늘 “조금만 더 주세요”라고 외치고 싶은 한 문장은 여기서 시작됩니다.',
    material:
      '노란 받침대의 점을 클릭해 한 줄 다짐을 남기거나, 정면 벽의 문구를 클릭해 당신의 단어를 소리로 들어 보세요.',
    tourText:
      '마지막 방, 노란빛의 《무제 · 다음 장》입니다. 정면 벽을 클릭해 당신의 단어를 소리로 바꾸어 보며 관람을 마쳐 보세요.',
  },
];

// 11 key yellow chapters in the central hall (proportional to real word counts)
export const KEY_CHAPTER_NUMS = new Set([1, 2, 8, 10, 12, 22, 32, 39, 46, 50, 53]);

// 6 original Korean poems for "가져가세요" (stacks room)
export const POEMS = [
  {
    id: 'poem-1',
    roomId: 'stacks',
    category: '시 · 제2장',
    title: '죽 한 국자의 노래',
    subtitle: '구빈원 식탁에서, 아홉 살의 목소리',
    source: '창작 시 · 원작 제2장 「더 주세요」에서 영감',
    body: `쇠숟가락이 바닥을 긁는 소리보다
아이들의 눈빛이 먼저 그릇을 비웠다.

한 국자의 온기는
열 걸음을 걷기도 전에 식어 버리고
벽 위의 시계만 굶주림의 박자를 셌다.

제비는 가장 작은 손에 떨어졌고
소년은 빈 그릇을 두 손으로 받쳐 들었다.

“선생님, 조금만 더 주세요.”

그 짧은 문장 하나에
구빈원의 두꺼운 돌벽이 처음으로 금이 갔다.
배고픔은 죄가 아니라고,
아홉 살의 떨리는 숨결이 세상에 물었다.`,
  },
  {
    id: 'poem-2',
    roomId: 'stacks',
    category: '시 · 제8장',
    title: '런던으로 가는 칠십 마일',
    subtitle: '이정표 없는 새벽길',
    source: '창작 시 · 원작 제8장 도주와 런던 입성에서 영감',
    body: `신발 밑창이 닳아 없어질 때쯤
들판의 바람은 석탄 연기 냄새로 바뀌었다.

일곱 번의 밤을 건초 더미에서 떨며
소년은 지도에도 없는 이름을 중얼거렸다.
런던, 런던,
누구도 나를 찾지 못할 거대한 미로.

바넷의 언덕 너머로 안개가 걷히자
굴뚝마다 검은 구름을 뿜는 도시가 일어섰고
어른 코트를 질질 끄는 소년 하나가
능청스럽게 모자를 젖히며 다가왔다.

그날 올리버는 알지 못했다.
도시의 첫 번째 친절이
얼마나 좁은 골목으로 이어져 있는지.`,
  },
  {
    id: 'poem-3',
    roomId: 'stacks',
    category: '시 · 제9장',
    title: '실크 손수건의 춤',
    subtitle: '페이긴의 지하실',
    source: '창작 시 · 원작 제9장 소매치기 놀이에서 영감',
    body: `촛불 하나에 그림자가 열 개로 늘어난다.
노인은 바지 주머니에 시계와 손수건을 넣고
방 한가운데를 우스꽝스럽게 서성인다.

아이들은 웃으며 뛰어든다.
종소리가 울리지 않도록,
옷깃이 스치지 않도록,
가난을 장난처럼 배우는 오후.

손끝이 빨라질수록
아이들의 이름은 기록에서 지워지고
노인의 나무 상자 속 반지만
차가운 금빛으로 반짝인다.

올리버는 손수건을 꺼내며 웃었지만
그 웃음이 쇠창살의 노래인 줄은
아직 알지 못했다.`,
  },
  {
    id: 'poem-4',
    roomId: 'stacks',
    category: '시 · 제14장',
    title: '갈색 서재의 오후',
    subtitle: '브라운로 씨의 집',
    source: '창작 시 · 원작 제14장 펜턴빌의 서재에서 영감',
    body: `세상에는 소리치지 않는 방도 있다.
벽을 가득 채운 책등 위로
오후 세 시의 햇살이 조용히 내려앉고
창밖에서는 빗방울 대신 나뭇잎이 흔들린다.

베드윈 부인의 따뜻한 수프 옆에서
올리버는 처음으로 벽의 초상화를 올려다보았다.
알지 못하는 여인의 슬픈 눈매가
거울처럼 자신의 얼굴을 비추고 있었다.

“이 아이는 거짓말을 하지 않소.”

단 한 사람의 믿음이
열두 해의 겨울을 녹일 수 있다는 걸
소년은 갈색 서재의 침묵 속에서 배웠다.`,
  },
  {
    id: 'poem-5',
    roomId: 'stacks',
    category: '시 · 제46장',
    title: '런던 브리지의 계단',
    subtitle: '자정의 안개 속에서, 낸시',
    source: '창작 시 · 원작 제46장 런던 브리지 밀회에서 영감',
    body: `템스강 위로 열두 시의 종소리가 가라앉는다.
돌계단은 젖어 있고
안개는 사람의 얼굴을 쉽게 지운다.

돌아갈 수 없다는 걸 알면서도
그녀는 어둠 속에서 가장 밝은 쪽으로 걸어 나왔다.
“늦었어요. 하지만 그 아이만큼은 구해야 해요.”

화려한 드레스도, 안전한 내일도
그녀의 손에는 아무것도 없었다.
오직 아직 망가지지 않은 한 아이의 이름만이
그녀가 끝까지 놓지 않은 등불이었다.

새벽이 오기 전 다리를 건너며
낸시는 뒤돌아보지 않았다.
가장 깊은 진창에서도
가장 맑은 약속은 태어날 수 있으므로.`,
  },
  {
    id: 'poem-6',
    roomId: 'stacks',
    category: '시 · 제53장',
    title: '이름을 얻은 아이',
    subtitle: '마지막 페이지를 덮으며',
    source: '창작 시 · 원작 제53장 에필로그에서 영감',
    body: `교구 서기가 알파벳 순서대로 지어 준 이름,
T로 시작하는 우연한 성씨.
누구의 아들도 아니었던 아이는
마침내 어머니의 반지와 함께 자기 이야기를 되찾았다.

구빈원의 좁은 문도,
새프런 힐의 어두운 계단도,
모두 지나간 계절이 되었지만

아무도 쓰지 않은 흰 대리석 비석 위에는
단 한 줄의 이름만이 남았다.
아그네스.

기억해 주는 사람이 있다면
어둠 속에 버려졌던 이름도
언젠가 따뜻한 빛 아래 다시 불린다.`,
  },
];

// 3 full original Korean essays for "세 편의 길이" (journal room)
export const ESSAYS = [
  {
    id: 'essay-1',
    roomId: 'journal',
    category: '에세이 01 · 1,180자',
    title: '「더 주세요」라는 문장의 무게',
    subtitle: '1834년 신구빈법과 굶주림의 정치학',
    charCount: 1180,
    source: '전시 도록 창작 에세이 · 제1편',
    paragraphs: [
      '《올리버 트위스트》를 한 문장으로 기억하라고 하면, 전 세계 독자 대부분은 망설임 없이 제2장의 대사를 떠올린다. “Please, sir, I want some more.”(선생님, 조금만 더 주세요.) 너무나 유명해진 탓에 종종 동화적인 명장면처럼 소비되지만, 1838년 런던의 독자들에게 이 문장은 결코 귀여운 일화가 아니었다. 그것은 당대 영국의 제도를 정면으로 겨누는 가장 날카로운 풍자이자 고발이었다.',
      '찰스 디킨스가 이 소설을 쓰기 불과 3년 전인 1834년, 영국 의회는 「신구빈법(New Poor Law)」을 통과시켰다. 가난한 이들에게 현금을 지원하는 대신 구빈원(Workhouse)에 수용하고, 그 안의 생활 수준을 바깥의 가장 열악한 노동자보다도 낮게 유지함으로써 사람들이 스스로 구빈원을 피하게 만들겠다는 냉혹한 설계였다. 가족은 뿔뿔이 흩어졌고, 아이들에게는 하루 세 번 묽은 오트밀 죽 한 국자만이 허용되었다.',
      '그래서 올리버가 빈 그릇을 들고 일어선 장면은 단순한 식탐의 표현이 아니다. 제비뽑기에서 진 아홉 살 아이가 자기보다 큰 어른들 앞에 서서 “더 달라”고 말하는 순간, 구빈원의 이사회는 경악한다. 그들에게 굶주린 아이의 요구는 생리적 호소가 아니라 ‘체제에 대한 반란’이었기 때문이다. 실제로 이사회 의장은 “저 아이는 결국 교수형에 처해질 것”이라고 단언한다.',
      '이번 전시의 〈빈 식탁과 의자〉 방에서 우리는 서른여섯 개의 나무 의자 맞은편에 단 하나의 노란 의자를 놓았다. 다수의 침묵 속에서 단 한 사람이 던진 질문이 공간의 축을 어떻게 바꾸는지를 보여 주기 위해서다. 188년이 지난 지금도, 정당한 몫을 요구하는 작은 목소리는 여전히 세상을 흔드는 가장 큰 부피를 가진다.',
    ],
  },
  {
    id: 'essay-2',
    roomId: 'journal',
    category: '에세이 02 · 1,420자',
    title: '페이긴의 지하실과 브라운로의 서재',
    subtitle: '빅토리아 시대 런던의 두 얼굴',
    charCount: 1420,
    source: '전시 도록 창작 에세이 · 제2편',
    paragraphs: [
      '《올리버 트위스트》는 인물의 소설인 동시에 도시의 소설이다. 디킨스가 그려 낸 1830년대의 런던은 하나의 단일한 도시가 아니라, 서로 닿아 있으면서도 결코 섞이지 않는 두 개의 평행 우주다. 한쪽에는 펜턴빌과 처트시의 햇살 드는 서재가 있고, 다른 한쪽에는 새프런 힐과 제이콥스 아일랜드의 진창과 안개가 도사리고 있다.',
      '흥미로운 점은 올리버가 이 두 세계 사이를 끊임없이 납치되고, 구출되고, 다시 끌려가는 방식이다. 책방 앞에서 누명을 쓰고 쓰러진 올리버는 브라운로의 서재에서 처음으로 따뜻한 수프와 책, 그리고 신뢰를 경험한다. 그러나 심부름을 나간 단 한 번의 오후에 그는 다시 낸시와 사익스에게 붙잡혀 페이긴의 어두운 지하실로 되돌아간다. 런던에서 구원과 추락의 거리는 고작 골목 두 블록에 불과하다.',
      '디킨스는 두 공간을 묘사할 때 빛과 감각의 언어를 극단적으로 대비시킨다. 브라운로의 서재는 정돈된 책장과 고요한 오후의 햇빛, 그리고 선명한 윤곽으로 채워져 있다. 반면 페이긴의 소굴과 사익스의 은신처는 늘 비와 진흙, 눅눅한 안개, 흔들리는 촛불 그림자로 묘사된다. 공간 그 자체가 인물의 내면이자 계급의 감옥이 되는 셈이다.',
      '전시장 중앙 홀의 서쪽과 동쪽을 가르는 동선 역시 이러한 런던의 이중 구조를 닮아 있다. 밝은 갤러리 모드로 걷다가 우하단의 [불 끄기]를 눌러 손전등 하나에 의지해 걸어 보기를 권한다. 같은 공간이 빛의 유무만으로 얼마나 낯설고 차가운 미로로 변하는지 체감할 때, 비로소 디킨스가 밤의 런던에서 보았던 공포와 연민이 피부에 와닿는다.',
    ],
  },
  {
    id: 'essay-3',
    roomId: 'journal',
    category: '에세이 03 · 1,640자',
    title: '낸시의 선택: 어둠 속에서 가장 밝았던 목소리',
    subtitle: '제46장 런던 브리지의 자정을 다시 읽으며',
    charCount: 1640,
    source: '전시 도록 창작 에세이 · 제3편',
    paragraphs: [
      '소설 속 인물 등장 횟수를 세어 보면, 낸시(Nancy)는 111회로 전체 12위에 머문다. 올리버(879회)나 사익스(446회), 범블(393회)에 비하면 분량이 그리 많지 않다. 그럼에도 《올리버 트위스트》를 끝까지 읽고 나면 독자의 마음에 가장 오래 남는 얼굴은 단연 낸시다. 선과 악이 비교적 뚜렷하게 나뉘는 이 소설에서, 낸시는 유일하게 회색 지대의 고통을 온몸으로 견디는 입체적 인물이기 때문이다.',
      '어린 시절부터 페이긴의 소굴에서 자란 낸시는 스스로를 “이미 늦어 버린 사람”이라고 부른다. 실제로 그녀는 올리버를 브라운로의 집에서 다시 납치해 오는 일에 가담하기도 했다. 그러나 올리버가 처트시 저택의 강도 사건에 이용당하고, 몽크스와 페이긴이 아이의 삶 자체를 지워 버리려 한다는 사실을 알게 되었을 때, 낸시는 자기 안의 마지막 양심을 꺼내 든다.',
      '제46장, 일요일 밤 열두 시. 런던 브리지의 돌계단에서 브라운로와 로즈 메일리를 만난 낸시는 올리버를 구할 결정적 단서를 건넨다. 브라운로가 그녀에게 안전한 피난처와 새 삶을 제안하지만, 낸시는 끝내 거절한다. 사익스를 배신할 수 없다는 어리석고도 처절한 연민, 그리고 자신이 속한 어둠을 부정하지 않으려는 자존심이 그녀를 다시 사지로 돌려보낸다.',
      '디킨스는 낸시를 성녀로 미화하지도, 죄인으로 단죄하지도 않는다. 다만 가장 깊은 진창 속에서도 타인을 살리려는 선택이 가능하다는 사실을 담담히 기록할 뿐이다. 동쪽 끝 〈템스강의 안개〉 방에서 자정의 강물을 바라보다 보면, 111번밖에 불리지 않았던 한 여성의 이름이 어째서 이 거대한 소설의 심장이 되었는지 자연스럽게 이해하게 된다.',
    ],
  },
];

// 12 Characters for "런던의 얼굴들" (crowd room)
export const CHARACTERS = [
  {
    id: 'char-oliver',
    roomId: 'crowd',
    name: '올리버 트위스트',
    en: 'Oliver Twist',
    mentions: NOVEL_STATS.character_totals.Oliver || 879,
    role: '구빈원 출신의 고아 소년',
    art: './art/oliver.jpg',
    quote: '“Please, sir, I want some more.”',
    desc: '태어나자마자 어머니를 잃고 교구 구빈원에서 자란 소년. 굶주림과 범죄의 소굴 속에서도 끝내 선량함과 존엄을 잃지 않습니다. 원문 전체에서 879회 언급됩니다.',
    accent: '#ffc800',
  },
  {
    id: 'char-fagin',
    roomId: 'crowd',
    name: '페이긴',
    en: 'Fagin',
    mentions: NOVEL_STATS.character_totals.Fagin || 303,
    role: '런던 소매치기단의 노인',
    art: './art/fagin.jpg',
    quote: '“Look here, my dear! What a fine game this is.”',
    desc: '거리의 고아들을 거두어 소매치기를 가르치는 음흉한 우두머리. 보석 상자를 움켜쥔 채 촛불 아래서 늘 의심과 계산 속에 살아갑니다.',
    accent: '#d99a00',
  },
  {
    id: 'char-dodger',
    roomId: 'crowd',
    name: '아트풀 도저',
    en: 'The Artful Dodger (Jack Dawkins)',
    mentions: NOVEL_STATS.character_totals.Dodger || 138,
    role: '페이긴의 수제자 소매치기',
    art: './art/dodger.jpg',
    quote: '“Hullo, my covey! What’s the row?”',
    desc: '어른 코트를 질질 끌며 능청스럽게 런던 거리를 누비는 소년. 굶주린 올리버에게 처음 말을 걸어 페이긴의 소굴로 이끕니다.',
    accent: '#e0b000',
  },
  {
    id: 'char-nancy',
    roomId: 'crowd',
    name: '낸시',
    en: 'Nancy',
    mentions: NOVEL_STATS.character_totals.Nancy || 111,
    role: '어둠 속에서 올리버를 구한 여인',
    art: './art/nancy.jpg',
    quote: '“It is never too late to repent, they tell us—I hope it is not.”',
    desc: '페이긴의 소굴에서 자라 사익스와 함께 살지만, 올리버를 지키기 위해 목숨을 걸고 런던 브리지의 자정 밀회에 나섭니다.',
    accent: '#ffc800',
  },
  {
    id: 'char-sikes',
    roomId: 'crowd',
    name: '빌 사익스',
    en: 'Bill Sikes',
    mentions: NOVEL_STATS.character_totals.Sikes || 446,
    role: '잔혹한 전문 강도',
    art: './art/sikes.jpg',
    quote: '“Wolves tear your throats!”',
    desc: '페이긴과 결탁해 강도질을 일삼는 폭력적인 범죄자. 올리버를 처트시 저택 침입에 억지로 데려가며 소설의 긴장을 극한으로 끌어올립니다.',
    accent: '#3b3b3b',
  },
  {
    id: 'char-brownlow',
    roomId: 'crowd',
    name: '브라운로 씨',
    en: 'Mr. Brownlow',
    mentions: NOVEL_STATS.character_totals.Brownlow || 169,
    role: '올리버를 믿어 준 노신사',
    art: './art/brownlow.jpg',
    quote: '“There is something in that boy’s face that touches and interests me.”',
    desc: '서점 앞에서 소매치기 누명을 쓴 올리버의 결백을 믿고 집으로 데려와 돌보는 따뜻한 신사. 끝까지 올리버의 출생 비밀을 밝혀냅니다.',
    accent: '#ffc800',
  },
  {
    id: 'char-bumble',
    roomId: 'crowd',
    name: '범블',
    en: 'Mr. Bumble',
    mentions: NOVEL_STATS.character_totals.Bumble || 393,
    role: '교구 구빈원 관리인',
    art: null,
    quote: '“If the law supposes that, the law is a ass—a idiot.”',
    desc: '약자에게는 거만하고 권력 앞에서는 비굴한 교구 관리인. 디킨스가 빅토리아 시대 관료주의의 위선을 풍자하기 위해 빚어낸 인물입니다.',
    accent: '#6b675e',
  },
  {
    id: 'char-rose',
    roomId: 'crowd',
    name: '로즈 메일리',
    en: 'Rose Maylie',
    mentions: NOVEL_STATS.character_totals.Rose || 260,
    role: '처트시 저택의 다정한 아가씨',
    art: null,
    quote: '“He is a child, a mere child!”',
    desc: '처트시 저택에 침입했다가 총상을 입은 올리버를 경찰에 넘기지 않고 극진히 보살피는 인물. 낸시와 비밀리에 만나 올리버의 미래를 지켜냅니다.',
    accent: '#ffc800',
  },
  {
    id: 'char-monks',
    roomId: 'crowd',
    name: '몽크스',
    en: 'Monks (Edward Leeford)',
    mentions: NOVEL_STATS.character_totals.Monks || 133,
    role: '올리버의 이복형',
    art: null,
    quote: '“I would rather have him dead, or worse than dead.”',
    desc: '아버지의 유산을 독차지하기 위해 올리버를 범죄자로 타락시키려 페이긴과 공모하는 어두운 음모가.',
    accent: '#2c2c34',
  },
  {
    id: 'char-charley',
    roomId: 'crowd',
    name: '찰리 베이츠',
    en: 'Charley Bates',
    mentions: NOVEL_STATS.character_totals.Charley || 178,
    role: '웃음이 많은 소매치기 소년',
    art: null,
    quote: '“What a lark! What a prime lark!”',
    desc: '도저와 함께 다니는 유쾌한 소년이지만, 사익스의 끔찍한 범죄를 목격한 뒤 범죄의 세계를 떠나 새 삶을 선택합니다.',
    accent: '#8c887d',
  },
  {
    id: 'char-grimwig',
    roomId: 'crowd',
    name: '그림위그 씨',
    en: 'Mr. Grimwig',
    mentions: NOVEL_STATS.character_totals.Grimwig || 78,
    role: '브라운로의 괴짜 친구',
    art: null,
    quote: '“If he comes back, I’ll eat my head!”',
    desc: '툭하면 “내 머리를 먹겠다”며 냉소적인 내기를 걸지만, 속내는 누구보다 따뜻한 브라운로의 오랜 벗입니다.',
    accent: '#7a756b',
  },
  {
    id: 'char-noah',
    roomId: 'crowd',
    name: '노아 클레이폴',
    en: 'Noah Claypole',
    mentions: NOVEL_STATS.character_totals.Noah || 183,
    role: '소워베리 장의사의 도제',
    art: null,
    quote: '“Work’us! How’s your mother?”',
    desc: '구빈원 출신인 올리버를 괴롭히고 모욕해 올리버가 런던으로 도망치게 만든 비겁한 도제. 이후 런던에서 페이긴의 밀정 노릇을 합니다.',
    accent: '#4f4d48',
  },
];

// 12 Iconic Objects for "런던의 물건들" (works room)
export const ARTIFACTS = [
  { id: 'art-1', roomId: 'works', chapter: '제2장', name: '빈 죽그릇과 숟가락', desc: '“조금만 더 주세요”라는 외침이 시작된 구빈원의 나무 그릇.' },
  { id: 'art-2', roomId: 'works', chapter: '제9장', name: '실크 손수건', desc: '페이긴의 소굴에서 아이들이 소매치기 연습에 쓰던 고급 손수건.' },
  { id: 'art-3', roomId: 'works', chapter: '제14장', name: '5파운드 지폐와 책 꾸러미', desc: '브라운로 씨가 올리버를 믿고 서점 심부름으로 맡긴 신뢰의 증표.' },
  { id: 'art-4', roomId: 'works', chapter: '제38장', name: '어머니의 금 로켓과 반지', desc: '아그네스의 이름이 새겨진 유품. 몽크스가 템스강에 던져 버린 출생의 증거.' },
  { id: 'art-5', roomId: 'works', chapter: '제9장', name: '페이긴의 보석 상자', desc: '바닥 널빤지 아래 숨겨 둔 훔친 시계와 반지가 담긴 작은 나무 상자.' },
  { id: 'art-6', roomId: 'works', chapter: '제12장', name: '펜턴빌 서재의 여인 초상화', desc: '올리버와 놀랍도록 닮은 눈매를 지닌 어머니 아그네스의 초상.' },
  { id: 'art-7', roomId: 'works', chapter: '제22장', name: '처트시 저택의 작은 창문', desc: '사익스가 올리버를 밀어 넣은 좁은 창틀. 총성과 함께 전환점이 열린 곳.' },
  { id: 'art-8', roomId: 'works', chapter: '제46장', name: '런던 브리지의 돌계단', desc: '자정의 안개 속에서 낸시가 브라운로에게 진실을 건넨 계단.' },
  { id: 'art-9', roomId: 'works', chapter: '제1장', name: '교구 명부와 알파벳 이름표', desc: '“S 다음은 T니까 트위스트.” 범블이 알파벳 순서로 지어 준 이름의 기록.' },
  { id: 'art-10', roomId: 'works', chapter: '제15장', name: '불스아이의 목줄', desc: '사익스를 그림자처럼 따르다 마지막 지붕 위까지 함께한 흰 개 불스아이의 흔적.' },
  { id: 'art-11', roomId: 'works', chapter: '제52장', name: '뉴게이트 감옥의 철문 열쇠', desc: '사형 전날 밤 페이긴이 갇혀 있던 런던 뉴게이트 감옥의 차가운 열쇠.' },
  { id: 'art-12', roomId: 'works', chapter: '제53장', name: '아그네스의 흰 대리석 비석', desc: '이름 하나만 새겨진 교회의 대리석 판. 소설의 마지막 문장이 머무는 곳.' },
];

// 4 Moving Cinema Exhibits for "가까이 가면 한 장면" (songs room)
export const CINEMA_SCENES = [
  {
    id: 'vid-1',
    roomId: 'songs',
    title: '01 · 구빈원의 햇살',
    subtitle: '제2장 — 빈 그릇에 떨어진 한 줄기 빛',
    art: './art/scene_workhouse.jpg',
    color: '#ffc800',
    quote: '“Please, sir, I want some more.”',
    desc: '긴 나무 식탁이 끝없이 늘어선 구빈원 식당. 창문 틈으로 쏟아진 노란 햇살이 빈 죽그릇 하나를 비춥니다.',
  },
  {
    id: 'vid-2',
    roomId: 'songs',
    title: '02 · 런던의 안개 골목',
    subtitle: '제8장 — 가스등 아래 처음 밟은 도시',
    art: './art/scene_london_fog.jpg',
    color: '#ff9d2e',
    quote: '“A dirtier or more wretched place he had never seen.”',
    desc: '70마일을 걸어 도착한 1838년 런던의 황혼. 젖은 돌바닥 위로 가스등 불빛이 은빛 안개를 가릅니다.',
  },
  {
    id: 'vid-3',
    roomId: 'songs',
    title: '03 · 자정의 템스강',
    subtitle: '제46장 — 런던 브리지 아래의 약속',
    art: './art/scene_thames_bridge.jpg',
    color: '#5fa8d3',
    quote: '“The tower of old Saint Saviour’s Church struck twelve.”',
    desc: '자정을 알리는 종소리와 함께 검은 템스강 수면 위로 가로등 불빛이 흔들립니다.',
  },
  {
    id: 'vid-4',
    roomId: 'songs',
    title: '04 · 갈색 서재의 오후',
    subtitle: '제14장 — 책과 고요가 있는 첫 번째 집',
    art: './art/scene_study.jpg',
    color: '#f4c430',
    quote: '“He was in a quiet, cheerful room, surrounded by books.”',
    desc: '세상의 소음이 잦아든 브라운로의 서재. 오래된 책들과 오후의 따뜻한 빛이 소년을 감쌉니다.',
  },
];

// 6 Nocturnal Lamps for "켜 둔 밤" (lamps room)
export const NOCTURNES = [
  {
    id: 'lamp-1',
    roomId: 'lamps',
    chapter: '제7장 · 새벽',
    title: '소워베리 장의사 탈출의 밤',
    question: '“아무도 없는 길 위에서 소년은 왜 런던을 향했을까?”',
    desc: '어머니를 모욕한 노아와 맞선 뒤 지하실에 갇힌 올리버는 새벽이 오기 전 작은 보따리 하나를 들고 문을 엽니다.',
  },
  {
    id: 'lamp-2',
    roomId: 'lamps',
    chapter: '제9장 · 자정',
    title: '페이긴의 촛불',
    question: '“어둠 속에서 노인이 꺼내 본 상자 안에는 무엇이 있었을까?”',
    desc: '잠든 척하던 올리버는 페이긴이 바닥 밑에서 보석 상자를 꺼내 촛불에 비추어 보는 장면을 목격합니다.',
  },
  {
    id: 'lamp-3',
    roomId: 'lamps',
    chapter: '제22장 · 새벽 2시',
    title: '처트시 저택의 총성',
    question: '“강도의 손에 붙잡힌 아이는 끝내 누구를 깨웠을까?”',
    desc: '비 내리는 밤, 작은 창문으로 밀려 들어간 올리버는 집 사람들에게 경고를 외치려다 총탄에 스치고 맙니다.',
  },
  {
    id: 'lamp-4',
    roomId: 'lamps',
    chapter: '제38장 · 폭풍우 밤',
    title: '강물에 던져진 금 로켓',
    question: '“비밀은 강바닥에 가라앉히면 정말 사라질까?”',
    desc: '몽크스는 범블 부부에게서 사들인 올리버 어머니의 금 로켓과 반지를 폭풍우 치는 밤 물속으로 던져 버립니다.',
  },
  {
    id: 'lamp-5',
    roomId: 'lamps',
    chapter: '제46장 · 일요일 자정',
    title: '런던 브리지의 밀회',
    question: '“돌아갈 길이 없는데도 왜 그 자리에 나갔을까?”',
    desc: '낸시는 브라운로와 로즈를 만나 몽크스의 인상착의와 올리버의 비밀을 전하며 마지막 용기를 보여 줍니다.',
  },
  {
    id: 'lamp-6',
    roomId: 'lamps',
    chapter: '제52장 · 사형 전날 밤',
    title: '뉴게이트 감옥의 마지막 등불',
    question: '“올리버는 왜 자신을 망치려 했던 노인을 찾아갔을까?”',
    desc: '모든 진실이 밝혀진 뒤, 올리버는 사형을 앞둔 페이긴의 감방을 찾아가 그를 위해 기도해 주고자 합니다.',
  },
];

// Workhouse slips on chairs (chairs room)
export const WORKHOUSE_SLIPS = [
  {
    id: 'slip-1',
    roomId: 'chairs',
    chapter: '제1장',
    title: '탄생의 밤',
    desc: '이름도 알려지지 않은 젊은 여인이 구빈원 침대에서 올리버를 낳고, 아이의 이마에 입을 맞춘 뒤 숨을 거둡니다.',
    quote: '“She imprinted her cold white lips passionately on its forehead.”',
  },
  {
    id: 'slip-2',
    roomId: 'chairs',
    chapter: '제2장',
    title: '제비뽑기와 빈 그릇',
    desc: '굶주림에 지친 구빈원 아이들은 저녁 식사 뒤 한 명이 더 달라고 요구하기로 제비를 뽑고, 올리버가 뽑힙니다.',
    quote: '“Child as he was, he was desperate with hunger, and reckless with misery.”',
  },
  {
    id: 'slip-3',
    roomId: 'chairs',
    chapter: '제2장',
    title: '5파운드의 현상금',
    desc: '“더 주세요”라고 말한 죄로 올리버는 독방에 갇히고, 교구 문 앞에는 올리버를 데려가는 사람에게 5파운드를 주겠다는 공고가 붙습니다.',
    quote: '“Five pounds and Oliver Twist were offered to any man or woman who wanted an apprentice.”',
  },
  {
    id: 'slip-4',
    roomId: 'chairs',
    chapter: '제3장',
    title: '굴뚝 청소부 갬필드',
    desc: '아이들을 불길 속 굴뚝으로 밀어 넣는 갬필드에게 팔려 갈 뻔하지만, 치안판사가 올리버의 겁에 질린 얼굴을 보고 서명을 거부합니다.',
    quote: '“Take him back to the workhouse, and treat him kindly.”',
  },
  {
    id: 'slip-5',
    roomId: 'chairs',
    chapter: '제5장',
    title: '장의사 소워베리의 관 사이에서',
    desc: '관과 검은 천이 가득한 가게 밑에서 잠들며 올리버는 처음으로 죽음과 가난의 냄새를 마주합니다.',
    quote: '“He was alone in a strange place; and we all know how chilled and desolate the best of us will sometimes feel.”',
  },
  {
    id: 'slip-6',
    roomId: 'chairs',
    chapter: '제7장',
    title: '런던을 향한 첫걸음',
    desc: '어머니를 모욕한 노아에게 맞선 뒤, 올리버는 70마일 떨어진 런던을 향해 새벽길을 떠납니다.',
    quote: '“London!—that great large place!—nobody—not even Mr. Bumble—could ever find him there!”',
  },
];

// Combined searchable archive records for "전체 기록"
export function getAllArchiveRecords() {
  const list = [];
  POEMS.forEach((p) => list.push({ ...p, type: 'poem', eyebrow: p.category }));
  ESSAYS.forEach((e) => list.push({ ...e, type: 'essay', eyebrow: e.category }));
  CHARACTERS.forEach((c) =>
    list.push({
      id: c.id,
      roomId: 'crowd',
      type: 'character',
      eyebrow: `인물 · 원문 ${c.mentions}회 등장`,
      title: `${c.name} (${c.en})`,
      desc: c.desc,
      quote: c.quote,
      art: c.art,
      source: '원문 텍스트 자동 집계 및 인물 도감',
    })
  );
  ARTIFACTS.forEach((a) =>
    list.push({
      id: a.id,
      roomId: 'works',
      type: 'artifact',
      eyebrow: `소장품 · ${a.chapter}`,
      title: a.name,
      desc: a.desc,
      source: `원작 ${a.chapter}`,
    })
  );
  CINEMA_SCENES.forEach((v) =>
    list.push({
      id: v.id,
      roomId: 'songs',
      type: 'cinema',
      eyebrow: '영상 장면',
      title: v.title,
      desc: v.desc,
      quote: v.quote,
      art: v.art,
      source: v.subtitle,
    })
  );
  NOCTURNES.forEach((n) =>
    list.push({
      id: n.id,
      roomId: 'lamps',
      type: 'lamp',
      eyebrow: `켜 둔 밤 · ${n.chapter}`,
      title: n.title,
      desc: n.desc,
      quote: n.question,
      source: `원작 ${n.chapter}`,
    })
  );
  WORKHOUSE_SLIPS.forEach((s) =>
    list.push({
      id: s.id,
      roomId: 'chairs',
      type: 'slip',
      eyebrow: `구빈원 기록 · ${s.chapter}`,
      title: s.title,
      desc: s.desc,
      quote: s.quote,
      source: `원작 ${s.chapter}`,
    })
  );
  return list;
}

export { NOVEL_STATS };
