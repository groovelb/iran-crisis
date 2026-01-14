
# PRD: Project Iran — The Unraveling
**Internal Document: The Upshot Interactive Team**

## 1. Editorial Vision & Objective
본 프로젝트는 2026년 이란 신정 체제의 종말을 가정하고, 그 붕괴의 원인을 다각도로 분석하는 **데이터 기반의 사후 보고서(Post-mortem) 형식**의 인터랙티브 리포트입니다. 단순히 '정권 교체'라는 사건을 다루는 것이 아니라, 수십 년간 축적된 시스템의 피로도와 특정 변곡점들이 어떻게 결합하여 거대한 붕괴를 완성했는지 독자에게 체험하게 하는 것이 목적입니다.

## 2. Storytelling Strategy: "The Convergence of Failures"
스토리는 단선적인 흐름이 아닌, 네 가지 차원의 붕괴가 맞물리는 구조로 설계되었습니다.
- **Temporal (시간적):** 1953년 모사데크 실각부터 2026년 대탈영까지의 '침식의 역사'.
- **Material (물질적):** 화폐 가치 폭락을 통한 '희망의 산술적 소멸'.
- **Institutional (조직적):** 군부 내의 충성심 균열과 '물리적 통제력의 상실'.
- **Psychological (심적):** 대중의 내면적 세속화와 '신정 체제와의 영적 단절'.

## 3. Dataset Characteristics & Purpose
사용된 데이터셋은 실제 역사적 사실(Real-world facts)과 고도의 통계적 추론(Predictive modeling)이 결합된 하이브리드 형태입니다.

### A. Temporal Erosion (History Data)
- **성격:** 1953~2024년까지는 검증된 역사적 사실, 2025~2026년은 시나리오 기반 가상 데이터.
- **목적:** 현재의 위기가 단기적 우연이 아닌, 70년간의 누적된 모순의 결과임을 입증.

### B. The Arithmetic of Despair (Economic Data)
- **성격:** IMF 및 암시장 환율 트렌드를 기반으로 한 하이퍼인플레이션 시뮬레이션.
- **목적:** 리알화 가치 하락 곡선을 통해 국가 시스템의 '엔트로피'를 시각화. 그래프가 화면 아래로 뚫고 나가는 연출은 통제 불능 상태를 상징.

### C. The Physical Resistance (Map Data)
- **성격:** 180개 거점 도시의 지리 데이터 및 사망자/시위 강도 지표.
- **목적:** 체제의 통제권이 지방에서부터 어떻게 소멸하고 있는지 입체적으로 조명. '인터넷 블랙아웃' 시뮬레이션은 정보 차단을 통한 체제의 마지막 발악을 묘사.

### D. Psychological Secession (Social Survey Data)
- **성격:** GAMAAN 등 독립적 조사 기관의 추세를 연장한 가치관 변화 데이터.
- **목적:** 거리에 사람들이 나오기 훨씬 전부터 이미 시민들의 정신적 세계는 체제를 떠났음을 증명.

## 4. Visual & UI System (NYT Standard)
- **The "Unraveling" Pulse:** 적색(#ef4444)을 '경고'와 '저항'의 상징으로 사용하며, 지도와 그래프에서 주기적으로 점멸하는 애니메이션을 통해 긴박감 조성.
- **CRT & Scanline Overlay:** 정보 기관의 비밀 문서를 훔쳐보는 듯한 '기록물'의 질감을 부여.
- **Typography:** 
  - *Playfair Display:* 역사의 무게와 서사적 장엄함.
  - *Inter:* 데이터의 객관성과 차가운 분석.
  - *Crimson Pro:* 독자에게 전달되는 깊이 있는 통찰.

## 5. User Journey Map
1. **Intro:** 거대한 제목과 함께 붕괴의 전조를 느낀다.
2. **Arc of Unrest:** 가로 스크롤을 통해 지난 70년의 실패를 복기한다.
3. **Hyper-collapse:** 끝없이 추락하는 환율 그래프를 보며 경제적 절망감을 체험한다.
4. **The Map:** 3D 지도를 탐색하며 전국적으로 타오르는 저항의 불꽃(Pillars)과 마주한다.
5. **The Horizon:** 차가운 통계 그래프(Secularization)를 통해 이 붕괴가 필연적이었음을 이해하며 마무리한다.

## 6. Development & Access Note
- **Mapbox Token:** 유효한 토큰(`pk.eyJ1I...`)을 통해 3D 지형(Terrain)과 건물 데이터 렌더링.
- **WebGL Performance:** 3D 지연 시간을 최소화하기 위한 레이어 최적화.
