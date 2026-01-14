// Resistance Map Constants
// Symbolic titles in English, all other content in Korean

export const MAP_CONTENT = {
  chapter: {
    label: '제4장',
    title: 'The Physical Resistance',  // Symbolic - English
    titleKo: '물리적 저항'
  },
  legend: {
    casualties: '사상자',
    strikeTarget: '타격 목표'
  },
  scrollHint: '스크롤하여 탐색',
  dataSource: '데이터: HRANA · NetBlocks · 2026년 1월 시뮬레이션',
  blackout: {
    label: '네트워크 상태',
    title: 'Connectivity Lost',  // Symbolic - English
    titleKo: '연결 끊김',
    description: '전국 인터넷 차단 진행 중',
    status: '신호 중단됨'
  },
  mapError: {
    title: '지도 사용 불가',
  }
} as const;

// Map Steps with Korean content
export const MAP_STEPS_KO = [
  {
    id: 'overview',
    progressRange: [0, 0.14] as [number, number],
    camera: { center: [53.7, 32.4] as [number, number], zoom: 4.5, pitch: 45, bearing: 0 },
    narrative: {
      label: '전국 개요',
      title: 'The Map of Resistance',  // Symbolic - English
      titleKo: '저항의 지도',
      body: '2026년 2월까지, 이란 전역에 180개의 마찰 지점이 출현했다. 각 기둥은 시민들이 일어났고—그리고 쓰러진—장소를 나타낸다. 한때 절대적이었던 정권의 통제는 이제 고립된 지역에서만 존재한다.',
      stat: { label: '활성 시위 거점', value: '180', unit: '개 도시' }
    },
    blackoutLevel: 0
  },
  {
    id: 'tehran',
    progressRange: [0.14, 0.28] as [number, number],
    camera: { center: [51.42, 35.72] as [number, number], zoom: 9, pitch: 60, bearing: -25 },
    narrative: {
      label: '수도',
      title: 'Tehran Under Siege',  // Symbolic - English
      titleKo: '포위된 테헤란',
      body: '정권의 심장이 마지막 박동을 친다. 7월 공습이 혁명수비대 본부를 파괴한 후, 수도는 통치 불능 상태가 되었다. 시위대는 이제 아자디 광장에서 최고지도자 관저 정문까지 뻗어있다.',
      stat: { label: '확인된 사상자', value: '2,847', unit: '테헤란 수도권' }
    },
    blackoutLevel: 1,
    highlightType: 'strike' as const
  },
  {
    id: 'kurdistan',
    progressRange: [0.28, 0.42] as [number, number],
    camera: { center: [46.8, 36.2] as [number, number], zoom: 7, pitch: 55, bearing: 15 },
    narrative: {
      label: '소수민족 주변부',
      title: 'Kurdistan Rising',  // Symbolic - English
      titleKo: '쿠르디스탄의 봉기',
      body: '오랫동안 소외되어온 쿠르드 지역이 저항의 선봉이 되었다. 사난다지와 마하바드에서 무장 민병대가 이제 전체 구역을 장악하고 있다. 정권의 대응: 전면적 인터넷 차단.',
      stat: { label: '인터넷 차단', value: '85%', unit: '패킷 손실' }
    },
    blackoutLevel: 3,
    highlightType: 'blackout' as const
  },
  {
    id: 'sistan',
    progressRange: [0.42, 0.56] as [number, number],
    camera: { center: [60.5, 28.8] as [number, number], zoom: 6.5, pitch: 50, bearing: -10 },
    narrative: {
      label: '잊혀진 지방',
      title: 'Sistan-Baluchestan: Darkness',  // Symbolic - English
      titleKo: '시스탄-발루체스탄: 암흑',
      body: '이란의 가장 가난한 지방이 완전한 암흑 속에 빠졌다. 인터넷 트래픽의 95%가 차단되었다. 그러나 연결 없이도 발루치인들은 저항한다. 그들의 시위는 밀반출된 영상이 외부 세계에 도달할 때만 기록된다.',
      stat: { label: '네트워크 상태', value: '95%', unit: '차단됨' }
    },
    blackoutLevel: 5,
    highlightType: 'blackout' as const
  },
  {
    id: 'strikes',
    progressRange: [0.56, 0.70] as [number, number],
    camera: { center: [52.5, 30.5] as [number, number], zoom: 5.5, pitch: 55, bearing: 20 },
    narrative: {
      label: '12일 전쟁',
      title: 'The Strikes That Shattered Myth',  // Symbolic - English
      titleKo: '신화를 산산조각 낸 공습',
      body: '2025년 7월. 정밀 타격이 포르도우, 부셰르, 혁명수비대 지휘부를 궤멸시키다. 정권 무적의 신화가 12일 만에 죽다. 사기가 꺾이고 참수된 군부가 분열하기 시작하다.',
      stat: { label: '전략 목표물', value: '4', unit: '개 파괴' }
    },
    blackoutLevel: 2,
    highlightType: 'strike' as const
  },
  {
    id: 'defection',
    progressRange: [0.70, 0.85] as [number, number],
    camera: { center: [55.5, 33.0] as [number, number], zoom: 5.2, pitch: 50, bearing: -15 },
    narrative: {
      label: '대규모 이탈',
      title: 'When Soldiers Stopped Shooting',  // Symbolic - English
      titleKo: '군인들이 총을 내렸을 때',
      body: '마슈하드. 시라즈. 타브리즈. 하나씩, 수비대 지휘관들이 중립을 선언하다. 성지 쿰에서 혁명수비대가 순례자들에게 발포하기를 거부하다. 정권의 근육이 위축되었다.',
      stat: { label: '이탈 부대', value: '65%', unit: '지역 병력 기준' }
    },
    blackoutLevel: 1,
    highlightType: 'defection' as const
  },
  {
    id: 'collapse',
    progressRange: [0.85, 1.0] as [number, number],
    camera: { center: [53.7, 32.4] as [number, number], zoom: 4.2, pitch: 60, bearing: 0 },
    narrative: {
      label: '체제 실패',
      title: 'The Unraveling Complete',  // Symbolic - English
      titleKo: '붕괴 완료',
      body: '2026년 1월, 이슬람 공화국은 이름만 존재한다. 중앙 권위가 증발했다. 남은 것은 전환기의 국가—미래는 쓰이지 않았고, 국민들은 마침내 그 다음을 상상할 자유를 얻었다.',
      stat: { label: '정권 통제', value: '<15%', unit: '영토 기준' }
    },
    blackoutLevel: 4
  }
] as const;
