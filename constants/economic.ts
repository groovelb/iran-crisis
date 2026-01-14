// Economic Strangulation Constants
// Symbolic titles in English, all other content in Korean

export const ECONOMIC_CONTENT = {
  chapter: {
    label: '제2장',
    title: 'Arithmetic of Despair',  // Symbolic - English
    titleKo: '절망의 산술'
  },
  description: '국가의 말기 단계는 장부에 기록된다. 리알화가 기능을 상실하면서, 그것이 엮어온 사회도 해체된다.',
  currency: {
    label: 'IRR / USD',
    unit: '리알'
  },
  scrollHint: '스크롤하여 하락을 관찰하세요'
} as const;

// Economic Data Labels (Korean)
export const ECON_LABELS_KO: Record<string, string> = {
  'Mahsa Amini Shock': '마흐사 아미니 충격',
  'Total Sanction Lock': '전면 제재 봉쇄',
  'Ayandeh Bank Bankruptcy': '아얀데 은행 파산',
  'Post-War Hyperinflation': '전후 초인플레이션',
  'Currency Terminal Phase': '통화 말기 단계'
} as const;
