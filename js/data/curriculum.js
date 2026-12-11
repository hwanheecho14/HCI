/**
 * 단과대 · 학과별 1~4학년 커리큘럼(이수체계도) 목업 데이터
 * - 과목 클릭 시 선수과목(prereqs)과 후수과목 관계를 즉시 하이라이트할 수 있도록 구성
 * - 서울 및 ERICA 캠퍼스 대표 학과 수록
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.data = HYPortal.data || {};

  const CURRICULUM_DEPARTMENTS = [
    {
      id: "cse",
      campus: "서울",
      college: "공과대학",
      name: "컴퓨터소프트웨어학부",
      aliases: ["컴공", "컴소", "소프트웨어", "CS", "CSE", "AI", "HCI"],
      totalCredits: 130,
      majorCredits: 72,
      office: "IT/BT관 504호 · 02-2220-2380",
      tracks: ["HCI · 인터랙션", "인공지능 · 데이터", "시스템 · 보안", "소프트웨어공학"],
      summary: "프로그래밍 기초와 알고리즘을 토대로 HCI, 인공지능, 시스템 소프트웨어까지 단계적으로 심화 학습합니다.",
      courses: [
        // 1학년
        {
          code: "CSE1017", name: "프로그래밍기초", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "공통 기초", prereqs: [],
          desc: "C 언어 기반으로 변수, 제어문, 함수, 포인터 등 소프트웨어 개발의 핵심 사고력을 기릅니다."
        },
        {
          code: "MAT1008", name: "미분적분학", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "공통 기초", prereqs: [],
          desc: "공학·데이터 분석과 머신러닝의 기반이 되는 미분·적분·다변수 해석 기초를 다집니다."
        },
        {
          code: "CSE1020", name: "창의적SW프로그래밍", year: 1, semester: "2학기", credits: 3, type: "전공핵심",
          track: "HCI · 인터랙션", prereqs: ["CSE1017"],
          desc: "Python/C++ 실습과 소규모 팀 프로젝트를 통해 문제 정의와 구현 경험을 쌓습니다."
        },
        {
          code: "CSE1071", name: "이산수학", year: 1, semester: "2학기", credits: 3, type: "기초필수",
          track: "공통 기초", prereqs: [],
          desc: "논리, 집합, 그래프, 경우의 수 등 컴퓨터과학과 알고리즘 증명의 수학적 토대를 배웁니다."
        },
        // 2학년
        {
          code: "CSE2010", name: "자료구조론", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "공통 핵심", prereqs: ["CSE1017", "CSE1071"],
          desc: "리스트, 스택, 큐, 트리, 해시, 그래프 등 효율적 데이터 표현과 연산 구조를 학습합니다."
        },
        {
          code: "CSE2025", name: "객체지향시스템설계", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "소프트웨어공학", prereqs: ["CSE1020"],
          desc: "Java 기반 객체지향 모델링, 캡슐화, 상속, 디자인 패턴으로 유지보수 가능한 구조를 설계합니다."
        },
        {
          code: "CSE2030", name: "웹애플리케이션개발", year: 2, semester: "2학기", credits: 3, type: "전공심화",
          track: "HCI · 인터랙션", prereqs: ["CSE1020"],
          desc: "HTML, CSS, JavaScript 및 프론트엔드 인터랙션 아키텍처로 실제 웹 서비스를 구현합니다."
        },
        {
          code: "CSE2013", name: "컴퓨터구조론", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "시스템 · 보안", prereqs: ["CSE1017"],
          desc: "CPU 명령어 집합, 파이프라인, 캐시 메모리 계층 등 하드웨어 동작 원리를 이해합니다."
        },
        // 3학년
        {
          code: "ITE3068", name: "인간컴퓨터상호작용", year: 3, semester: "1학기", credits: 3, type: "전공심화",
          track: "HCI · 인터랙션", prereqs: ["CSE2025", "CSE2030"],
          desc: "힉스의 법칙, 멘탈 모델, 어포던스, 사용성 평가 등 인간 중심 UX/UI 설계와 프로토타이핑을 실습합니다."
        },
        {
          code: "ELE3021", name: "운영체제", year: 3, semester: "1학기", credits: 3, type: "전공핵심",
          track: "시스템 · 보안", prereqs: ["CSE2010", "CSE2013"],
          desc: "프로세스 스케줄링, 동기화, 메모리 가상화, 파일 시스템의 설계와 구현을 탐구합니다."
        },
        {
          code: "CSE3027", name: "알고리즘설계및분석", year: 3, semester: "1학기", credits: 3, type: "전공핵심",
          track: "인공지능 · 데이터", prereqs: ["CSE2010"],
          desc: "분할정복, 동적계획법, 탐욕법, 그래프 탐색 및 시간복잡도 분석 기법을 체계적으로 익힙니다."
        },
        {
          code: "ITE3051", name: "데이터베이스시스템및응용", year: 3, semester: "2학기", credits: 3, type: "전공핵심",
          track: "인공지능 · 데이터", prereqs: ["CSE2010"],
          desc: "관계형 데이터 모델, SQL, 정규화, 트랜잭션, 인덱싱을 다루며 데이터 중심 앱을 설계합니다."
        },
        // 4학년
        {
          code: "CSE4006", name: "소프트웨어공학", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "소프트웨어공학", prereqs: ["CSE2025", "ITE3068"],
          desc: "요구공학, 애자일 개발, 테스트 자동화, 협업 형상관리를 대규모 팀 프로젝트에 적용합니다."
        },
        {
          code: "CSE4020", name: "컴퓨터그래픽스", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "HCI · 인터랙션", prereqs: ["MAT1008", "CSE2010"],
          desc: "3D 변환, 렌더링 파이프라인, 셰이딩과 인터랙티브 시각화 기초를 구현합니다."
        },
        {
          code: "CSE4070", name: "인공지능응용", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "인공지능 · 데이터", prereqs: ["CSE3027", "MAT1008"],
          desc: "지도·비지도 학습, 신경망 모델을 실세계 문제(추천·자연어·비전)에 적용합니다."
        },
        {
          code: "CSE4099", name: "졸업캡스톤디자인", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "HCI · 인터랙션", prereqs: ["ITE3068", "ITE3051"],
          desc: "전공 지식을 종합해 실제 사용자 문제를 정의·프로토타이핑·검증하고 최종 서비스를 발표합니다."
        }
      ]
    },
    {
      id: "ict",
      campus: "ERICA",
      college: "소프트웨어융합대학",
      name: "ICT융합학부",
      aliases: ["ICT", "미디어테크", "디자인테크", "컬처테크", "에리카", "UX", "HCI"],
      totalCredits: 130,
      majorCredits: 69,
      office: "학연산클러스터지원센터 5층 · 031-400-5660",
      tracks: ["디자인테크놀로지", "미디어테크놀로지", "컬처테크놀로지"],
      summary: "컴퓨팅 기술, UX 디자인, 인문·미디어 감각을 융합해 사람 중심의 디지털 경험과 서비스를 창작합니다.",
      courses: [
        {
          code: "ICT1001", name: "ICT융합개론", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "공통 기초", prereqs: [],
          desc: "미디어·디자인·컬처테크놀로지 3개 전공의 핵심 개념과 산업 사례를 폭넓게 탐색합니다."
        },
        {
          code: "ICT1008", name: "크리에이티브코딩", year: 1, semester: "1학기", credits: 3, type: "전공핵심",
          track: "디자인테크놀로지", prereqs: [],
          desc: "p5.js 등 시각적 프로그래밍 도구로 인터랙티브 그래픽과 코드 사고력을 익힙니다."
        },
        {
          code: "ICT1015", name: "시각디자인기초", year: 1, semester: "2학기", credits: 3, type: "기초필수",
          track: "디자인테크놀로지", prereqs: [],
          desc: "타이포그래피, 그리드, 색채, 시각적 계층 구조의 원리를 실습 중심으로 배웁니다."
        },
        {
          code: "ICT2004", name: "인터랙션디자인", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "디자인테크놀로지", prereqs: ["ICT1008", "ICT1015"],
          desc: "사용자 흐름, 와이어프레임, 지각된 어포던스와 피드백 설계를 Figma로 실습합니다."
        },
        {
          code: "ICT2012", name: "웹인터페이스프로그래밍", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "미디어테크놀로지", prereqs: ["ICT1008"],
          desc: "반응형 CSS와 모던 JavaScript로 직접 만져볼 수 있는 웹 프로토타입을 구현합니다."
        },
        {
          code: "ICT2021", name: "사용자조사방법론", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "컬처테크놀로지", prereqs: ["ICT1001"],
          desc: "심층 인터뷰, 설문, 페르소나, 여정 지도를 통해 실제 사용자의 맥락과 페인포인트를 도출합니다."
        },
        {
          code: "ICT3007", name: "HCI이론및실습", year: 3, semester: "1학기", credits: 3, type: "전공심화",
          track: "디자인테크놀로지", prereqs: ["ICT2004", "ICT2021"],
          desc: "인지심리 기반 HCI 원칙, 휴리스틱 평가, 사용성 테스트(UT)를 실제 서비스 개선 과제에 적용합니다."
        },
        {
          code: "ICT3019", name: "데이터시각화", year: 3, semester: "2학기", credits: 3, type: "전공심화",
          track: "미디어테크놀로지", prereqs: ["ICT2012"],
          desc: "복잡한 데이터를 직관적인 차트와 인터랙티브 대시보드로 스토리텔링하는 기법을 익힙니다."
        },
        {
          code: "ICT3025", name: "UX프로토타이핑스튜디오", year: 3, semester: "2학기", credits: 3, type: "전공심화",
          track: "디자인테크놀로지", prereqs: ["ICT2004", "ICT2012"],
          desc: "하이파이 인터랙션 프로토타입 제작과 디자인 시스템 문서화를 팀 단위로 수행합니다."
        },
        {
          code: "ICT4003", name: "AI서비스경험설계", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "컬처테크놀로지", prereqs: ["ICT3007"],
          desc: "생성형 AI 기반 인터페이스의 신뢰성, 설명 가능성, 오류 복구 UX를 연구·설계합니다."
        },
        {
          code: "ICT4090", name: "ICT융합캡스톤프로젝트", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "디자인테크놀로지", prereqs: ["ICT3007", "ICT3025"],
          desc: "문제 발굴부터 구현·전시·사용자 검증까지 포트폴리오 수준의 졸업 작품을 완성합니다."
        }
      ]
    },
    {
      id: "is",
      campus: "서울",
      college: "공과대학",
      name: "정보시스템학과",
      aliases: ["정시", "IS", "UX", "PM", "데이터", "IT경영"],
      totalCredits: 130,
      majorCredits: 66,
      office: "공업센터 별관 504호 · 02-2220-3137",
      tracks: ["UX · 서비스기획", "데이터사이언스", "디지털비즈니스"],
      summary: "IT 기술, 경영 전략, 사용자 경험(UX)을 아우르는 융합 커리큘럼으로 PM·UX 리서처·데이터 분석가를 양성합니다.",
      courses: [
        {
          code: "ITE1010", name: "정보시스템개론", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "디지털비즈니스", prereqs: [],
          desc: "조직과 사회에서 정보시스템이 가치를 창출하는 구조와 최신 디지털 전환 사례를 배웁니다."
        },
        {
          code: "ITE1014", name: "파이썬프로그래밍", year: 1, semester: "2학기", credits: 3, type: "기초필수",
          track: "데이터사이언스", prereqs: [],
          desc: "데이터 처리와 웹 자동화의 기초가 되는 파이썬 문법과 문제 해결 기법을 실습합니다."
        },
        {
          code: "ITE2022", name: "경영정보분석", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "디지털비즈니스", prereqs: ["ITE1010"],
          desc: "비즈니스 프로세스 모델링과 KPI 기반 의사결정 프레임워크를 학습합니다."
        },
        {
          code: "ITE2038", name: "데이터베이스관리", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "데이터사이언스", prereqs: ["ITE1014"],
          desc: "ERD 설계와 SQL 질의 최적화를 통해 서비스 데이터 구조를 직접 구축합니다."
        },
        {
          code: "ITE3044", name: "HCI및UX기획", year: 3, semester: "1학기", credits: 3, type: "전공심화",
          track: "UX · 서비스기획", prereqs: ["ITE2022"],
          desc: "정보구조(IA), 서비스 플로우, 휴리스틱 개선안을 작성하고 사용성 검증을 수행합니다."
        },
        {
          code: "ITE3062", name: "비즈니스데이터마이닝", year: 3, semester: "2학기", credits: 3, type: "전공심화",
          track: "데이터사이언스", prereqs: ["ITE1014", "ITE2038"],
          desc: "분류·군집·추천 알고리즘을 실제 고객 로그와 경영 데이터에 적용해 인사이트를 도출합니다."
        },
        {
          code: "ITE4015", name: "디지털프로덕트매니지먼트", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "UX · 서비스기획", prereqs: ["ITE3044"],
          desc: "MVP 정의, 로드맵 우선순위, A/B 테스트 지표 설계 등 실무 PM 프로세스를 시뮬레이션합니다."
        },
        {
          code: "ITE4088", name: "정보시스템종합설계", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "UX · 서비스기획", prereqs: ["ITE3044", "ITE3062"],
          desc: "산학 연계 주제를 바탕으로 데이터 분석과 UX 프로토타입을 결합한 솔루션을 발표합니다."
        }
      ]
    },
    {
      id: "ee",
      campus: "서울",
      college: "공과대학",
      name: "융합전자공학부",
      aliases: ["융전", "전자", "반도체", "회로", "EE"],
      totalCredits: 130,
      majorCredits: 72,
      office: "제1공학관 301호 · 02-2220-0370",
      tracks: ["반도체 · 소자", "회로 · 시스템", "통신 · 신호처리"],
      summary: "기초 수리·물리와 회로이론을 기반으로 반도체, 임베디드, 지능형 신호처리 분야의 핵심 역량을 키웁니다.",
      courses: [
        {
          code: "ELE1002", name: "기초회로실험", year: 1, semester: "2학기", credits: 2, type: "기초필수",
          track: "회로 · 시스템", prereqs: [],
          desc: "계측 장비 사용법과 기본 저항·전원 회로 동작을 직접 측정하며 원리를 익힙니다."
        },
        {
          code: "ELE2001", name: "회로이론1", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "회로 · 시스템", prereqs: ["ELE1002"],
          desc: "키르히호프 법칙, 테브난/노턴 등가회로, 과도응답 등 전기·전자공학의 핵심을 배웁니다."
        },
        {
          code: "ELE2015", name: "논리설계", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "회로 · 시스템", prereqs: [],
          desc: "부울대수, 조합·순차 논리회로, 상태머신 설계를 통해 디지털 시스템의 기초를 세웁니다."
        },
        {
          code: "ELE2020", name: "신호및시스템", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "통신 · 신호처리", prereqs: ["ELE2001"],
          desc: "푸리에·라플라스 변환으로 연속·이산 신호의 주파수 특성과 LTI 시스템을 해석합니다."
        },
        {
          code: "ELE3012", name: "전자회로1", year: 3, semester: "1학기", credits: 3, type: "전공핵심",
          track: "반도체 · 소자", prereqs: ["ELE2001"],
          desc: "다이오드, MOSFET, BJT 소자 특성과 증폭기 회로 설계 기법을 학습합니다."
        },
        {
          code: "ELE3040", name: "디지털신호처리", year: 3, semester: "2학기", credits: 3, type: "전공심화",
          track: "통신 · 신호처리", prereqs: ["ELE2020"],
          desc: "샘플링, DFT/FFT, 디지털 필터 설계를 음성·영상 데이터 처리에 응용합니다."
        },
        {
          code: "ELE4028", name: "집적회로설계", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "반도체 · 소자", prereqs: ["ELE2015", "ELE3012"],
          desc: "CMOS 기반 아날로그·디지털 집적회로의 레이아웃과 시뮬레이션을 실습합니다."
        },
        {
          code: "ELE4095", name: "전자종합설계", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "회로 · 시스템", prereqs: ["ELE3012", "ELE3040"],
          desc: "하드웨어와 임베디드 소프트웨어를 통합한 시제품을 제작하고 성능을 검증합니다."
        }
      ]
    },
    {
      id: "biz",
      campus: "서울",
      college: "경영대학",
      name: "경영학부",
      aliases: ["경영", "마케팅", "재무", "회계", "전략"],
      totalCredits: 126,
      majorCredits: 54,
      office: "경영관 202호 · 02-2220-1040",
      tracks: ["마케팅 · 소비자", "재무 · 금융", "전략 · 조직", "회계 · 애널리틱스"],
      summary: "회계·재무·마케팅·조직관리 기초를 다진 뒤 데이터 기반 경영 의사결정과 산업별 심화 트랙으로 확장합니다.",
      courses: [
        {
          code: "BUS1001", name: "경영학원론", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "전략 · 조직", prereqs: [],
          desc: "기업 경영의 주요 기능(전략, 마케팅, 인사, 재무, 운영)의 전체 지도를 이해합니다."
        },
        {
          code: "BUS1012", name: "회계원리", year: 1, semester: "2학기", credits: 3, type: "기초필수",
          track: "회계 · 애널리틱스", prereqs: [],
          desc: "재무상태표, 손익계산서, 현금흐름표의 작성 원리와 기초 해석 능력을 기릅니다."
        },
        {
          code: "BUS2005", name: "마케팅원론", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "마케팅 · 소비자", prereqs: ["BUS1001"],
          desc: "시장 세분화, 포지셔닝, 4P 전략과 브랜드 경험 설계의 핵심 개념을 다룹니다."
        },
        {
          code: "BUS2018", name: "재무관리", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "재무 · 금융", prereqs: ["BUS1012"],
          desc: "화폐의 시간가치, 위험과 수익률, 기업가치 평가 및 자본조달 의사결정을 배웁니다."
        },
        {
          code: "BUS3010", name: "소비자행동론", year: 3, semester: "1학기", credits: 3, type: "전공심화",
          track: "마케팅 · 소비자", prereqs: ["BUS2005"],
          desc: "지각·학습·태도 등 심리학 원리로 소비자의 탐색 및 구매 의사결정을 분석합니다."
        },
        {
          code: "BUS3031", name: "경영전략", year: 3, semester: "2학기", credits: 3, type: "전공핵심",
          track: "전략 · 조직", prereqs: ["BUS2005", "BUS2018"],
          desc: "산업 구조 분석과 경쟁우위 확보 전략을 국내외 실제 기업 케이스로 토론합니다."
        },
        {
          code: "BUS4014", name: "마케팅애널리틱스", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "마케팅 · 소비자", prereqs: ["BUS3010"],
          desc: "디지털 퍼널, 고객 이탈 예측, 캠페인 ROI 분석 실습으로 정량 마케팅 역량을 높입니다."
        },
        {
          code: "BUS4091", name: "산학경영캡스톤", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "전략 · 조직", prereqs: ["BUS3031"],
          desc: "파트너 기업의 실제 경영 과제를 진단하고 실행 가능한 전략 제안서를 발표합니다."
        }
      ]
    },
    {
      id: "media",
      campus: "서울",
      college: "사회과학대학",
      name: "미디어커뮤니케이션학과",
      aliases: ["미컴", "언론", "방송", "콘텐츠", "UX리서치"],
      totalCredits: 126,
      majorCredits: 51,
      office: "사회과학관 305호 · 02-2220-0850",
      tracks: ["디지털미디어 · UX", "콘텐츠 기획·제작", "저널리즘 · PR"],
      summary: "미디어 이론과 사회과학 리서치 방법을 토대로 디지털 플랫폼, 콘텐츠 기획, 인터랙티브 커뮤니케이션을 탐구합니다.",
      courses: [
        {
          code: "MED1003", name: "미디어커뮤니케이션개론", year: 1, semester: "1학기", credits: 3, type: "기초필수",
          track: "저널리즘 · PR", prereqs: [],
          desc: "매스미디어에서 AI·소셜 플랫폼까지 인간 소통 방식의 변화와 핵심 이론을 살펴봅니다."
        },
        {
          code: "MED2007", name: "커뮤니케이션연구방법론", year: 2, semester: "1학기", credits: 3, type: "전공핵심",
          track: "디지털미디어 · UX", prereqs: ["MED1003"],
          desc: "실험 설계, 설문조사, 내용분석 등 정량·정성 수용자 조사 기법을 체계적으로 익힙니다."
        },
        {
          code: "MED2019", name: "디지털스토리텔링", year: 2, semester: "2학기", credits: 3, type: "전공핵심",
          track: "콘텐츠 기획·제작", prereqs: ["MED1003"],
          desc: "웹·모바일·영상 환경에 맞춘 내러티브 구성과 인터랙티브 콘텐츠 기획을 실습합니다."
        },
        {
          code: "MED3014", name: "미디어심리와HCI", year: 3, semester: "1학기", credits: 3, type: "전공심화",
          track: "디지털미디어 · UX", prereqs: ["MED2007"],
          desc: "주의, 인지 부하, 몰입, 정서 반응을 중심으로 디지털 인터페이스 수용 경험을 연구합니다."
        },
        {
          code: "MED3028", name: "플랫폼전략과콘텐츠기획", year: 3, semester: "2학기", credits: 3, type: "전공심화",
          track: "콘텐츠 기획·제작", prereqs: ["MED2019"],
          desc: "OTT·숏폼·커뮤니티 플랫폼의 생태계를 분석하고 오리지널 포맷을 기획합니다."
        },
        {
          code: "MED4011", name: "수용자데이터분석세미나", year: 4, semester: "1학기", credits: 3, type: "전공심화",
          track: "디지털미디어 · UX", prereqs: ["MED2007", "MED3014"],
          desc: "텍스트 마이닝과 설문 데이터를 활용해 여론 및 사용자 만족도 요인을 실증 분석합니다."
        },
        {
          code: "MED4085", name: "미디어캡스톤스튜디오", year: 4, semester: "2학기", credits: 3, type: "교양·프로젝트",
          track: "콘텐츠 기획·제작", prereqs: ["MED3028"],
          desc: "기획·제작·배포·피드백 분석의 전 과정을 경험하는 졸업 프로젝트입니다."
        }
      ]
    }
  ];

  HYPortal.data.CURRICULUM_DEPARTMENTS = CURRICULUM_DEPARTMENTS;
})(window);
