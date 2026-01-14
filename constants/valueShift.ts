// ValueShift Chapter Constants
// Symbolic titles remain in English, all other content in Korean

export const VALUE_SHIFT_CONTENT = {
  // Chapter Header
  chapter: {
    label: '제5장',
    title: 'The Secular Shift',  // Symbolic - English
    subtitle: '세속화의 균열',
    description: '정권은 거리를 잃은 것이 아니라 민족의 영혼을 잃었다. GAMAAN 설문 데이터는 더 이상 연결될 수 없을 만큼 거대한 세대 간 심연을 드러낸다. 혁명의 자녀들이 부모 세대의 공화국을 거부했다.'
  },

  // Radar Chart
  radarChart: {
    title: '세대 간 가치관 괴리',
    source: 'GAMAAN 설문조사 · 2020-2026',
    centerLabel: 'THE ABYSS',  // Symbolic - English
  },

  // Axis Labels (Korean with English key preserved for data)
  axisLabels: {
    secularism: '정교분리',
    womensRights: '여성 인권',
    religiousTrust: '종교 신뢰도',
    democracy: '민주주의',
    westernOrientation: '서구 지향성'
  },

  // Legend
  legend: {
    generation1979: {
      title: '1979 세대',
      subtitle: '50세 이상 · 혁명 세대'
    },
    generation2026: {
      title: '2026 세대',
      subtitle: '18-35세 · 탈혁명 MZ세대'
    },
    abyss: {
      title: 'The Abyss',  // Symbolic - English
      subtitle: '되돌릴 수 없는 가치 격차'
    }
  },

  // Stats
  stats: {
    secularIdentity: {
      label: '세속적 정체성 (MZ)',
      value: 89
    },
    clericalTrust: {
      label: '성직자 신뢰도 (MZ)',
      value: 8
    },
    averageGap: {
      label: '평균 가치 격차',
      unit: '포인트',
      description: '모든 측정 축에서 두 세대는 평균 55포인트 이상 괴리되어 있다 — 현대사에서 유례없는 인구학적·이념적 균열이다.'
    }
  },

  // Data Source
  dataSource: '데이터: GAMAAN(이란 태도 분석·측정 그룹) 2020-2022 설문조사, 2023-2026 추세 외삽 기반 예측. 표본 규모: 40,000명 이상.',

  // Quotes Section
  quotesSection: {
    title: '분열을 가로지르는 목소리',
    subtitle: '2023-2025년 익명 인터뷰 발췌.'
  },

  // Closing
  closing: '데이터는 통계학자들이 "비중첩 분포"라 부르는 것을 보여준다 — 핵심 가치에서 너무나 달라 더 이상 같은 이념적 우주에 살지 않는 두 인구 집단. 2026년, 이것은 정치적 분열이 아니었다. 하나의 지리를 공유하는 두 개의 국가였다.'
} as const;

// Generation Labels
export const GENERATION_LABELS = {
  '1979': '혁명 세대',
  '2026': 'MZ 세대'
} as const;

// Generational Values Data (Korean labels)
export const GENERATIONAL_VALUES_KO = [
  {
    axis: 'secularism',
    label: '정교분리',
    generation1979: 22,
    generation2026: 89
  },
  {
    axis: 'womensRights',
    label: '여성 인권',
    generation1979: 31,
    generation2026: 94
  },
  {
    axis: 'religiousTrust',
    label: '종교 신뢰도',
    generation1979: 78,
    generation2026: 8
  },
  {
    axis: 'democracy',
    label: '민주주의',
    generation1979: 45,
    generation2026: 91
  },
  {
    axis: 'westernOrientation',
    label: '서구 지향성',
    generation1979: 28,
    generation2026: 82
  }
] as const;

// Interview Quotes (Korean)
export const GENERATION_QUOTES_KO = [
  {
    generation: '1979' as const,
    age: 68,
    location: '쿰',
    quote: '우리는 피로 이 공화국을 세웠다. 이 아이들은 청바지와 틱톡을 위해 그것을 내주려 한다.',
    context: '전 바시즈 사령관, 퇴역'
  },
  {
    generation: '2026' as const,
    age: 24,
    location: '테헤란',
    quote: '그들은 우리에게서 45년을 훔쳤다. 나는 단 하루도 더 빼앗기지 않을 것이다.',
    context: '대학생, 2022년 시위로 두 차례 체포'
  },
  {
    generation: '1979' as const,
    age: 71,
    location: '이스파한',
    quote: '나는 자유를 위해 샤에 맞서 행진했다. 이제 내 손녀가 우리에게 맞서 행진한다.',
    context: '1979년 혁명 참여자, 현재 환멸'
  },
  {
    generation: '2026' as const,
    age: 19,
    location: '시라즈',
    quote: '할머니는 내게 혁명에 대해 말씀하신다. 나는 할머니에게 말한다 — 이번에는 우리가 당신이 시작한 것을 끝낸다고.',
    context: '고등학교 졸업, 이민 대기 중'
  }
] as const;
