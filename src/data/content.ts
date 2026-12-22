/* 사이트에 들어가는 글과 사진은 모두 이 파일에서 고쳐요 */
export type Photo = { title: string; src: string; alt: string };
const list = (dir: string, items: [string, string, string][]): Photo[] =>
  items.map(([title, file, alt]) => ({ title, src: `/images/${dir}/${file}`, alt }));

export const nav = [
  ['company', '회사 소개'],
  ['projects', '주요 시공 경력'],
  ['ceo', '대표이사 소개'],
  ['processes', '세부 공종'],
  ['categories', '시공 분야'],
  ['contact', '연락처'],
] as const;

/* [작게 여는 말, 크게 남기는 말]. \n은 줄을 나누는 자리예요 */
export const philosophy = [
  ['바쁜 현대인의 삶 속', '시간을 멈추게\n하고 싶은 공간'],
  ['시간이 지날수록', '완성되는\n서정적 공간'],
  ['인본적·경관적 가치를 바탕으로 하는', '㈜스페이스 서정이\n추구하는 공간입니다.'],
] as const;

export const experience = {
  ranges: [
    ['개인 주택 정원에서', '아파트 조경까지'],
    ['상업 공간에서', '공공의 공원 조성까지'],
  ],
  fields: '조경특화, 플랜테리어, 모스인테리어, 이끼정원, 석가산 등',
  close: '이용자의 요구에 맞는 다양한 공간을 조성하는 회사입니다.',
};

export const scenes = list('grid', [
  ['', 'GRID2', '돌을 쌓아 산세를 만든 석가산'],
  ['', 'GRID1', '물 위로 길이 난 야외 공간'],
  ['', 'GRID4', '정자와 둥근 나무가 있는 공원'],
  ['', 'GRID3', '노란 미끄럼틀이 있는 물놀이장'],
]);

export const projects = list('experience', [
  ['인터불고엑스코 그랑파티오 버진로드', 'EX11', '수반 사이로 이어진 버진로드와 흰 건물'],
  ['공항교 꽃길 조성 공사', 'EX10', '분홍 꽃이 늘어선 다리 위 보행로'],
  ['장기동 완충녹지 720m 산책로', 'EX9', '나무 사이로 곧게 뻗은 흙길 산책로'],
  ['경북환경연수원 모스인테리어', 'EX8', '초록 이끼로 무늬를 만든 실내 벽'],
  ['동촌네거리 녹색쉼터 조성', 'EX7', '벽돌 길과 화단이 있는 쉼터'],
  ['계명문화대 개교60주년기념 광장개선', 'EX12', '원형 분수와 꽃을 두른 광장'],
  ['만촌동 개인주택 담장', 'EX6', '어두운 금속 담장과 그 앞의 나무'],
  ['신매 어린이공원 물놀이장', 'EX5', '파란 바닥에 놀이시설이 있는 물놀이장'],
  ['유림노르웨이숲 석가산', 'EX4', '바위 사이로 물이 흐르는 석가산'],
  ['상도코아루 센트럴하임', 'EX3', '아파트 사이로 난 포장 길과 정자'],
  ['도시농업박람회 미니도서관', 'EX2', '빨간 파라솔과 국화가 놓인 계단'],
  ['대구마이스터고 옥상 텃밭', 'EX1', '나무 상자 텃밭이 줄지어 있는 옥상'],
]);

/* 같은 현장으로 보이는 작업 중 사진과 완성 사진 */
export const pairs = [
  { title: '유림노르웨이숲 석가산', before: '/images/projects/projects_13', after: '/images/experience/EX4', a: '굴착기로 바위를 옮겨 석가산을 쌓는 모습', b: '완성된 석가산' },
  { title: '경북환경연수원 모스인테리어', before: '/images/projects/projects_16-flip', after: '/images/experience/EX8', a: '벽에 이끼를 손으로 붙이는 모습', b: '완성된 모스 벽' },
  { title: '신매 어린이공원 물놀이장', before: '/images/projects/projects_7', after: '/images/experience/EX5', a: '물놀이장 바닥을 마무리하는 모습', b: '완성된 물놀이장' },
];

export const career = [
  '(주)스페이스 서정 대표',
  '정원엘앤디 대표',
  '구미대학교 도시조경디자인과 겸임교수',
  '경북대학교대학원 조경학 박사수료',
  '대구광역시 경관위원회 심의위원',
  '대구광역시 건축위원회 심의위원',
  '한국건설기술인협회 기술 심의위원',
  '건설기술인 조경분야 특급기술인',
  '前)그린조경학원 외래강사',
  '식물보호/종자/조경기사 외 다수',
  '대구꽃박람회 다육아트 작품전시회 외 다수',
];

export const processes = list('processes', [
  ['레이저 가공', 'processes_1', '레이저로 금속판을 자르는 모습'],
  ['밴딩', 'processes_2', '공장에서 금속을 둥글게 구부리는 모습'],
  ['분체도장', 'processes_3', '노란색으로 도장한 부품이 걸려 있는 모습'],
  ['용접', 'processes_4', '두 사람이 금속 틀을 용접하는 모습'],
  ['제작', 'processes_5', '작업자가 금속 부재를 가공하는 모습'],
  ['설치', 'processes_6', '크레인으로 구조물을 들어 올리는 모습'],
  ['수목 식재', 'processes_7', '크레인으로 큰 소나무를 세우는 모습'],
  ['초화류 식재', 'processes_8', '작업자들이 꽃을 심는 모습'],
  ['잔디식재', 'processes_9', '작업자들이 잔디를 심는 모습'],
  ['전정', 'processes_10', '고소 작업차에서 가지를 다듬는 모습'],
  ['제초', 'processes_11', '풀밭에서 풀을 베는 모습'],
  ['화단관리', 'processes_12', '작업자들이 화단을 손보는 모습'],
]);

export const categories = list('projects', [
  ['구조물', 'projects_1', '비계를 세우고 문주 구조물을 짓는 현장'],
  ['데크', 'projects_2', '나무 데크를 까는 현장'],
  ['산책로', 'projects_3', '펌프카로 산책로를 포장하는 현장'],
  ['옹벽', 'projects_4', '도로 옆에 옹벽을 쌓는 현장'],
  ['분수시설', 'projects_5', '물줄기가 솟는 바닥 분수'],
  ['놀이시설물', 'projects_6', '미끄럼틀을 설치하는 놀이터 현장'],
  ['물놀이장', 'projects_7', '물놀이장 바닥을 마무리하는 현장'],
  ['조형물', 'projects_8', '크레인으로 조형물을 세우는 현장'],
  ['편책', 'projects_9', '비탈에 통나무 편책을 놓는 현장'],
  ['포장', 'projects_10', '붉은 벽돌로 바닥을 포장하는 현장'],
  ['조적', 'projects_11', '벽돌을 쌓는 현장'],
  ['식재', 'projects_12', '굴착기로 나무를 심는 현장'],
  ['석가산', 'projects_13', '바위를 쌓아 석가산을 만드는 현장'],
  ['이끼정원', 'projects_14', '이끼와 작은 나무가 있는 정원'],
  ['도시농업', 'projects_15', '태양광 지붕 아래 텃밭 상자를 만드는 현장'],
  ['모스인테리어', 'projects_16', '벽에 이끼를 붙이는 현장'],
  ['가로환경', 'projects_17', '다리 난간에 화분을 거는 현장'],
]);

export const contact = [
  { label: '휴대전화', text: '010. 8526. 0851', href: 'tel:01085260851', big: true },
  { label: '전화', text: '053. 763. 0851', href: 'tel:0537630851', big: true },
  { label: '팩스', text: '0504. 201. 0742' },
  { label: '이메일', text: 'lms@spaceseojung.kr', href: 'mailto:lms@spaceseojung.kr' },
  { label: '홈페이지', text: 'www.spaceseojung.kr', href: 'https://www.spaceseojung.kr' },
  { label: '주소', text: '대구광역시 달성군 가창면 가창로 1124, 3층' },
  { label: 'ST', text: '대구광역시 수성구 고모로35 (가천동)' },
];
