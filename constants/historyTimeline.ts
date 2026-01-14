// History Timeline Constants
// Symbolic titles in English, all other content in Korean

export const TIMELINE_CONTENT = {
  chapter: {
    label: '제1장',
    title: 'The Long Arc of Unrest',  // Symbolic - English
    titleKo: '저항의 긴 궤적'
  },
  footer: {
    yearLabel: '연도',
    chapterNote: '제1장 · 침식의 수십 년'
  }
} as const;

// Historical Events Data (Korean)
export const HISTORY_DATA_KO = [
  {
    year: 1953,
    title: 'Operation Ajax',  // Historical name - English
    titleKo: '아약스 작전',
    description: 'CIA와 MI6가 석유 산업 국유화를 추진한 모사데그 총리를 축출하고 샤를 복위시키는 쿠데타를 주도하다.',
    category: '정치',
    impactScale: 9,
    image: '/data/image/1953coups.webp'
  },
  {
    year: 1979,
    title: 'The Islamic Revolution',  // Historical name - English
    titleKo: '이슬람 혁명',
    description: '샤가 축출되다. 아야톨라 호메이니가 망명에서 귀환해 이란을 신정 공화국으로 탈바꿈시키다. 테헤란 미국 대사관이 점거되다.',
    category: '정치',
    impactScale: 10,
    image: '/data/image/1979.webp'
  },
  {
    year: 1980,
    title: 'The Eight-Year War',  // Symbolic - English
    titleKo: '8년 전쟁',
    description: '이라크가 이란을 침공하며 20세기 가장 피비린내 나는 분쟁 중 하나가 촉발되다. 신생 정권은 국가 총동원을 통해 권력을 공고히 하다.',
    category: '분쟁',
    impactScale: 8
  },
  {
    year: 2009,
    title: 'Green Movement',  // Historical name - English
    titleKo: '녹색 운동',
    description: '아흐마디네자드의 논란적 재선 후 대규모 시위가 폭발하다. "내 표는 어디에?" 운동이 폭력적으로 진압되다.',
    category: '사회',
    impactScale: 7
  },
  {
    year: 2022,
    title: 'Woman, Life, Freedom',  // Slogan - English
    titleKo: '여성, 생명, 자유',
    description: '마흐사 아미니가 도덕경찰 구금 중 사망하면서 전국적 시위가 촉발되다. 시민 불복종의 근본적 전환점이 되다.',
    category: '사회',
    impactScale: 9,
    image: '/data/image/2022-2023-woman-free.webp'
  },
  {
    year: 2025,
    date: '7월 12일',
    title: 'The 12-Day War',  // Symbolic - English
    titleKo: '12일 전쟁',
    description: '역내 강대국들과의 파국적 충돌로 주요 혁명수비대 시설이 정밀 타격으로 파괴되다. 군사적 무적 신화가 산산조각 나다.',
    category: '분쟁',
    impactScale: 10
  },
  {
    year: 2026,
    date: '1월 14일',
    title: 'The Grand Defection',  // Symbolic - English
    titleKo: '대규모 이탈',
    description: '마슈하드와 시라즈의 주요 군부대들이 중립을 선언하다. 중앙정부의 주변부 통제력이 증발하기 시작하다.',
    category: '정치',
    impactScale: 10
  }
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  'Politics': '정치',
  'Conflict': '분쟁',
  'Social': '사회'
} as const;
