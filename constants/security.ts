// Security Collapse Constants
// Symbolic titles in English, all other content in Korean

export const SECURITY_CONTENT = {
  chapter: {
    label: '제3장',
    title: 'The Military Fracture',  // Symbolic - English
    titleKo: '군부의 균열'
  },
  description: '전환점은 민중이 일어섰을 때가 아니라 총구가 내려갔을 때 도래했다. 2026년 초, "수평적 충성"—군인과 그 가족 간의 유대—이 최고지도자에 대한 수직적 충성을 앞서기 시작했다.',
  chart: {
    title: '전략 군사 지역별 이탈률 (%)'
  },
  legend: {
    defected: '이탈 / 중립',
    loyalist: '충성파 / 혁명수비대 핵심'
  },
  cards: {
    criticalFailure: {
      label: '치명적 실패',
      title: 'Artesh Neutrality',  // Military term - English
      titleKo: '정규군 중립 선언',
      description: '정규군(Artesh)이 가장 먼저 움직였다. 1월 12일, 마슈하드의 77 승리사단이 대광장 진압 명령을 거부했다.'
    },
    analysis: {
      label: '분석',
      title: 'The Basij Drain',  // Term - English
      titleKo: '바시즈 이탈',
      description: '빈곤 지역에서 모집된 하급 준군사조직 병력이 35% 결근율을 기록했다. 식량 부족이 그들 자신의 동네를 강타했기 때문이다.'
    }
  }
} as const;

// Security Data with Korean region names
export const SECURITY_DATA_KO = [
  { region: '테헤란 (중부)', regionEn: 'Tehran (Central)', defectedUnits: 15, loyalistStrength: 85, conflictIntensity: 9 },
  { region: '마슈하드 (동부)', regionEn: 'Mashhad (East)', defectedUnits: 65, loyalistStrength: 35, conflictIntensity: 6 },
  { region: '시라즈 (남부)', regionEn: 'Shiraz (South)', defectedUnits: 80, loyalistStrength: 20, conflictIntensity: 4 },
  { region: '타브리즈 (북서부)', regionEn: 'Tabriz (Northwest)', defectedUnits: 90, loyalistStrength: 10, conflictIntensity: 8 },
  { region: '아흐바즈 (남서부)', regionEn: 'Ahvaz (Southwest)', defectedUnits: 75, loyalistStrength: 25, conflictIntensity: 7 }
] as const;
