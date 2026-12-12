/**
 * 발표 · 시연용 인터랙티브 모의 화면 데이터
 * - 학과 커리큘럼(서울/ERICA), 학사 일정, 수강신청 강좌, 성적, 증명서, 장학/시설/셔틀/비교과
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.data = App.data || {};

  // 1. 학과 커리큘럼 (이수체계도)
  const DEPARTMENTS = [
    {
      id: "cse",
      campus: "서울캠퍼스",
      college: "공과대학",
      name: "컴퓨터소프트웨어학부",
      aliases: ["컴공", "컴소", "소프트웨어", "CS", "HCI", "AI"],
      totalCredits: 130,
      majorCredits: 72,
      office: "IT/BT관 504호 (02-2220-2380)",
      summary: "프로그래밍 기초와 알고리즘을 토대로 HCI, 인공지능, 시스템 소프트웨어 영역을 단계적으로 이수합니다.",
      courses: [
        { code: "CSE1017", name: "프로그래밍기초", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "C 언어 기반 변수·제어문·함수·포인터 등 소프트웨어 개발 기초 역량을 기릅니다." },
        { code: "MAT1008", name: "미분적분학", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "공학 및 인공지능·그래픽스 학습의 토대가 되는 해석학 기초 과목입니다." },
        { code: "CSE1020", name: "창의적SW프로그래밍", year: 1, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["CSE1017"], desc: "팀 기반 프로그래밍 실습을 통해 문제 정의와 구현 경험을 쌓습니다." },
        { code: "CSE1071", name: "이산수학", year: 1, sem: "2학기", credits: 3, type: "기초필수", prereqs: [], desc: "논리·집합·그래프·경우의 수 등 알고리즘 설계의 수학적 기초를 학습합니다." },
        { code: "CSE2010", name: "자료구조론", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["CSE1017", "CSE1071"], desc: "리스트, 스택, 큐, 트리, 해시, 그래프 등 핵심 자료 표현 구조를 배웁니다." },
        { code: "CSE2025", name: "객체지향시스템설계", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["CSE1020"], desc: "객체지향 모델링과 디자인 패턴을 통해 확장성 있는 구조를 설계합니다." },
        { code: "CSE2030", name: "웹애플리케이션개발", year: 2, sem: "2학기", credits: 3, type: "전공심화", prereqs: ["CSE1020"], desc: "HTML, CSS, JavaScript 및 최신 웹 UI 컴포넌트 구조를 실습합니다." },
        { code: "CSE2013", name: "컴퓨터구조론", year: 2, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["CSE1017"], desc: "명령어 집합, 파이프라인, 캐시 메모리 등 하드웨어 동작 원리를 이해합니다." },
        { code: "ITE3068", name: "인간컴퓨터상호작용", year: 3, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["CSE2025", "CSE2030"], desc: "힉스의 법칙, 멘탈 모델, 지각된 어포던스 등 HCI 이론과 UX 프로토타이핑을 실습합니다." },
        { code: "CSE3027", name: "알고리즘설계및분석", year: 3, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["CSE2010"], desc: "동적계획법, 그래프 탐색, 탐욕법과 시간복잡도 분석을 체계적으로 익힙니다." },
        { code: "ELE3021", name: "운영체제", year: 3, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["CSE2010", "CSE2013"], desc: "프로세스 스케줄링, 동기화, 가상 메모리, 파일 시스템의 원리를 다룹니다." },
        { code: "ITE3051", name: "데이터베이스시스템", year: 3, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["CSE2010"], desc: "관계형 모델, SQL, 정규화, 트랜잭션 처리 등 데이터 중심 설계를 배웁니다." },
        { code: "CSE4006", name: "소프트웨어공학", year: 4, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["CSE2025", "ITE3068"], desc: "요구공학, 애자일 협업, 테스트 자동화로 대규모 SW 개발 프로세스를 익힙니다." },
        { code: "CSE4070", name: "인공지능응용", year: 4, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["CSE3027", "MAT1008"], desc: "머신러닝과 딥러닝 모델을 추천·비전·자연어 실전 문제에 적용합니다." },
        { code: "CSE4099", name: "졸업캡스톤디자인", year: 4, sem: "2학기", credits: 3, type: "캡스톤", prereqs: ["ITE3068", "ITE3051"], desc: "실제 사용자 문제를 정의하고 프로토타입 제작·사용성 검증까지 완성합니다." }
      ]
    },
    {
      id: "ict",
      campus: "ERICA캠퍼스",
      college: "소프트웨어융합대학",
      name: "ICT융합학부",
      aliases: ["ICT", "디자인테크", "미디어테크", "컬처테크", "UX", "HCI"],
      totalCredits: 130,
      majorCredits: 69,
      office: "학연산클러스터지원센터 5층 (031-400-5660)",
      summary: "소프트웨어 기술, 인터랙션 디자인, 인문·미디어를 융합해 사람 중심의 디지털 서비스를 설계합니다.",
      courses: [
        { code: "ICT1001", name: "ICT융합개론", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "디자인·미디어·컬처테크놀로지 3개 세부 전공의 핵심 영역을 탐색합니다." },
        { code: "ICT1008", name: "크리에이티브코딩", year: 1, sem: "1학기", credits: 3, type: "전공핵심", prereqs: [], desc: "시각적 코드 실습을 통해 인터랙티브 컴퓨팅 사고력을 기릅니다." },
        { code: "ICT1015", name: "시각디자인기초", year: 1, sem: "2학기", credits: 3, type: "기초필수", prereqs: [], desc: "타이포그래피, 그리드, 색채와 시각적 계층 구조의 기초를 익힙니다." },
        { code: "ICT2004", name: "인터랙션디자인", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["ICT1008", "ICT1015"], desc: "와이어프레임, 지각된 어포던스, 일관된 컴포넌트 시스템 설계를 실습합니다." },
        { code: "ICT2012", name: "웹인터페이스프로그래밍", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["ICT1008"], desc: "반응형 레이아웃과 모던 웹 프론트엔드로 인터랙티브 프로토타입을 구현합니다." },
        { code: "ICT2021", name: "사용자조사방법론", year: 2, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["ICT1001"], desc: "심층 인터뷰, 설문, 페르소나, 여정 지도를 통해 사용성 문제를 도출합니다." },
        { code: "ICT3007", name: "HCI이론및실습", year: 3, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["ICT2004", "ICT2021"], desc: "인지심리 기반 HCI 원칙, 휴리스틱 평가, 사용성 테스트를 실제 과제에 적용합니다." },
        { code: "ICT3025", name: "UX프로토타이핑스튜디오", year: 3, sem: "2학기", credits: 3, type: "전공심화", prereqs: ["ICT2004", "ICT2012"], desc: "실제 동작하는 하이파이 웹·앱 프로토타입 제작과 디자인 문서화를 수행합니다." },
        { code: "ICT4003", name: "AI서비스경험설계", year: 4, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["ICT3007"], desc: "생성형 AI 기반 인터페이스의 신뢰성·투명성·오류 복구 UX를 설계합니다." },
        { code: "ICT4090", name: "ICT융합캡스톤프로젝트", year: 4, sem: "2학기", credits: 3, type: "캡스톤", prereqs: ["ICT3007", "ICT3025"], desc: "문제 발굴부터 구현·전시·검증까지 완성도 높은 졸업 프로젝트를 발표합니다." }
      ]
    },
    {
      id: "is",
      campus: "서울캠퍼스",
      college: "공과대학",
      name: "정보시스템학과",
      aliases: ["정시", "IS", "PM", "UX기획", "데이터"],
      totalCredits: 130,
      majorCredits: 66,
      office: "공업센터 별관 504호 (02-2220-3137)",
      summary: "IT 기술, 경영 전략, UX 서비스 기획을 융합해 프로덕트 매니저·UX 리서처·데이터 분석가를 양성합니다.",
      courses: [
        { code: "ITE1010", name: "정보시스템개론", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "디지털 전환 시대의 정보시스템 구조와 비즈니스 가치 창출 사례를 배웁니다." },
        { code: "ITE1014", name: "파이썬프로그래밍", year: 1, sem: "2학기", credits: 3, type: "기초필수", prereqs: [], desc: "데이터 분석과 서비스 자동화를 위한 파이썬 프로그래밍 기초를 익힙니다." },
        { code: "ITE2022", name: "경영정보분석", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["ITE1010"], desc: "업무 프로세스 모델링과 KPI 기반 의사결정 분석을 학습합니다." },
        { code: "ITE2038", name: "데이터베이스관리", year: 2, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["ITE1014"], desc: "ERD 모델링과 SQL 질의를 활용해 서비스 데이터베이스를 설계합니다." },
        { code: "ITE3044", name: "HCI및UX기획", year: 3, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["ITE2022"], desc: "정보구조(IA), 화면 흐름, 사용성 개선안을 설계하고 테스트합니다." },
        { code: "ITE3062", name: "비즈니스데이터마이닝", year: 3, sem: "2학기", credits: 3, type: "전공심화", prereqs: ["ITE1014", "ITE2038"], desc: "분류·군집·추천 알고리즘을 고객 로그 데이터에 적용합니다." },
        { code: "ITE4015", name: "디지털프로덕트매니지먼트", year: 4, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["ITE3044"], desc: "MVP 정의, 로드맵 우선순위, A/B 테스트 지표 설계를 실습합니다." },
        { code: "ITE4088", name: "정보시스템종합설계", year: 4, sem: "2학기", credits: 3, type: "캡스톤", prereqs: ["ITE3044", "ITE3062"], desc: "데이터 분석과 UX 프로토타입을 결합한 산학 연계 솔루션을 발표합니다." }
      ]
    },
    {
      id: "biz",
      campus: "서울캠퍼스",
      college: "경영대학",
      name: "경영학부",
      aliases: ["경영", "마케팅", "재무", "회계", "전략"],
      totalCredits: 126,
      majorCredits: 54,
      office: "경영관 202호 (02-2220-1040)",
      summary: "회계·재무·마케팅·전략 기초를 다진 뒤 데이터 기반 경영 의사결정 역량으로 확장합니다.",
      courses: [
        { code: "BUS1001", name: "경영학원론", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "기업 경영의 주요 영역(전략·마케팅·재무·인사)의 전체 체계를 이해합니다." },
        { code: "BUS1012", name: "회계원리", year: 1, sem: "2학기", credits: 3, type: "기초필수", prereqs: [], desc: "재무제표 작성 원리와 기업 재무 상태 기초 해석을 배웁니다." },
        { code: "BUS2005", name: "마케팅원론", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["BUS1001"], desc: "STP 전략과 브랜드 경험 설계의 핵심 프레임워크를 학습합니다." },
        { code: "BUS2018", name: "재무관리", year: 2, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["BUS1012"], desc: "화폐의 시간가치, 기업가치 평가 및 자본조달 의사결정을 다룹니다." },
        { code: "BUS3010", name: "소비자행동론", year: 3, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["BUS2005"], desc: "지각·태도 등 심리학 원리로 소비자의 탐색과 의사결정을 분석합니다." },
        { code: "BUS3031", name: "경영전략", year: 3, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["BUS2005", "BUS2018"], desc: "산업 구조 분석과 경쟁우위 전략을 실제 기업 사례로 토론합니다." },
        { code: "BUS4014", name: "마케팅애널리틱스", year: 4, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["BUS3010"], desc: "디지털 전환 퍼널과 캠페인 성과 데이터를 정량 분석합니다." },
        { code: "BUS4091", name: "산학경영캡스톤", year: 4, sem: "2학기", credits: 3, type: "캡스톤", prereqs: ["BUS3031"], desc: "파트너 기업의 실제 과제를 진단하고 실행 가능한 전략을 제안합니다." }
      ]
    },
    {
      id: "media",
      campus: "서울캠퍼스",
      college: "사회과학대학",
      name: "미디어커뮤니케이션학과",
      aliases: ["미컴", "언론", "콘텐츠", "미디어"],
      totalCredits: 126,
      majorCredits: 51,
      office: "사회과학관 305호 (02-2220-0850)",
      summary: "미디어 이론과 수용자 리서치를 기반으로 디지털 플랫폼, 콘텐츠 기획, 인터랙션 경험을 탐구합니다.",
      courses: [
        { code: "MED1003", name: "미디어커뮤니케이션개론", year: 1, sem: "1학기", credits: 3, type: "기초필수", prereqs: [], desc: "매스미디어에서 디지털 플랫폼까지 인간 소통 방식의 핵심 이론을 배웁니다." },
        { code: "MED2007", name: "커뮤니케이션연구방법론", year: 2, sem: "1학기", credits: 3, type: "전공핵심", prereqs: ["MED1003"], desc: "설문·실험·내용분석 등 정량·정성 수용자 조사 방법을 익힙니다." },
        { code: "MED2019", name: "디지털스토리텔링", year: 2, sem: "2학기", credits: 3, type: "전공핵심", prereqs: ["MED1003"], desc: "웹·영상 환경에 맞는 내러티브 구성과 인터랙티브 기획을 실습합니다." },
        { code: "MED3014", name: "미디어심리와HCI", year: 3, sem: "1학기", credits: 3, type: "전공심화", prereqs: ["MED2007"], desc: "주의·인지 부하·몰입을 중심으로 디지털 인터페이스 경험을 연구합니다." },
        { code: "MED3028", name: "플랫폼전략과콘텐츠기획", year: 3, sem: "2학기", credits: 3, type: "전공심화", prereqs: ["MED2019"], desc: "디지털 플랫폼 생태계를 분석하고 오리지널 콘텐츠 포맷을 기획합니다." },
        { code: "MED4085", name: "미디어캡스톤스튜디오", year: 4, sem: "2학기", credits: 3, type: "캡스톤", prereqs: ["MED3014", "MED3028"], desc: "기획·제작·사용자 피드백 검증의 전 과정을 수행합니다." }
      ]
    }
  ];

  // 2. 학사 일정
  const ACADEMIC_CALENDAR = [
    { id: "cal-1", month: "12월", period: "2026.12.07 ~ 12.28", title: "2026-2학기 기말 강의평가", status: "진행 중", important: true, route: "grades", note: "미완료 시 기말 성적 열람이 제한됩니다." },
    { id: "cal-2", month: "12월", period: "2026.12.14 ~ 12.21", title: "2026-2학기 기말고사 기간", status: "D-2", important: true, route: "excused-absence", note: "질병·병무 등 결석 시 7일 이내 공결 신청 가능" },
    { id: "cal-3", month: "12월", period: "2026.11.24 ~ 12.26", title: "2027-1학기 국가장학금 1차 신청 마감", status: "접수 중", important: true, route: "scholarship", note: "재학생은 원칙적으로 1차 기간 내 신청 필수" },
    { id: "cal-4", month: "12월", period: "2026.12.29 ~ 01.04", title: "2026-2학기 성적 열람 및 정정 기간", status: "예정", important: false, route: "grades", note: "출결·채점 오류 문의는 기간 내 담당 교수님께 요청" },
    { id: "cal-5", month: "1월", period: "2027.01.04 ~ 01.22", title: "동계 계절학기 수업 운영", status: "예정", important: false, route: "course-register", note: "계절학기 성적 확정은 1월 말 진행" },
    { id: "cal-6", month: "1월", period: "2027.01.25 ~ 02.05", title: "2027-1학기 일반휴학 · 복학 집중 신청", status: "예정", important: true, route: "manual", note: "복학 승인이 완료되어야 정규 수강신청 가능" },
    { id: "cal-7", month: "2월", period: "2027.02.08 ~ 02.11", title: "2027-1학기 희망수업(장바구니) 담기", status: "예정", important: true, route: "course-register", note: "학과 커리큘럼에서 선수과목 사전 확인 권장" },
    { id: "cal-8", month: "2월", period: "2027.02.16 ~ 02.19", title: "2027-1학기 본 수강신청 (학년별)", status: "예정", important: true, route: "course-register", note: "매일 오전 10:00 학년별 순차 오픈" },
    { id: "cal-9", month: "2월", period: "2027.02.22 ~ 02.26", title: "2027-1학기 재학생 등록금 납부", status: "예정", important: false, route: "scholarship", note: "등록금 고지서 및 가상계좌 확인 후 납부" },
    { id: "cal-10", month: "3월", period: "2027.03.02", title: "2027학년도 1학기 개강 및 입학식", status: "예정", important: true, route: "curriculum", note: "개강 첫 주(3.2~3.8) 수강신청 정정 가능" }
  ];

  // 3. 공결 신청 초기 샘플 목록
  const INITIAL_ABSENCES = [
    {
      id: "ABS-2026-104",
      reason: "질병 · 병원 진료",
      date: "2026-12-09",
      courses: ["인간컴퓨터상호작용 (화/목 13:00)"],
      fileName: "20261209_진료확인서_김한양.pdf",
      statusIndex: 1, // 0: 접수 완료, 1: 행정팀 검토 중, 2: 승인 완료
      submittedAt: "2026.12.09 15:10"
    }
  ];

  // 4. 모의 수강신청 강좌 목록
  const OPEN_COURSES = [
    { code: "ITE3068-01", name: "인간컴퓨터상호작용", type: "전공심화", credits: 3, prof: "김한양", time: "화/목 13:00~14:30", room: "IT/BT관 508", seats: "39/45", enrolled: true },
    { code: "ITE3051-01", name: "데이터베이스시스템", type: "전공핵심", credits: 3, prof: "이성수", time: "월/수 10:30~12:00", room: "제1공학관 302", seats: "52/60", enrolled: true },
    { code: "CSE2030-02", name: "웹애플리케이션개발", type: "전공심화", credits: 3, prof: "박지훈", time: "화/목 15:00~16:30", room: "IT/BT관 402", seats: "34/40", enrolled: true },
    { code: "CSE3027-01", name: "알고리즘설계및분석", type: "전공핵심", credits: 3, prof: "정민서", time: "월/수 14:00~15:30", room: "제2공학관 204", seats: "48/55", enrolled: false },
    { code: "GEN2011-03", name: "디자인씽킹과문제해결", type: "교양", credits: 2, prof: "최수진", time: "금 10:00~12:00", room: "인문관 210", seats: "26/35", enrolled: false },
    { code: "GEN1045-01", name: "과학기술과윤리", type: "교양", credits: 2, prof: "한도윤", time: "수 16:00~18:00", room: "사회과학관 105", seats: "58/60", enrolled: false }
  ];

  // 5. 성적 조회 샘플
  const GRADES_BY_TERM = {
    "2026-2학기": {
      gpa: "4.17",
      credits: 18,
      cumulative: "4.05",
      evalDone: true,
      rows: [
        { code: "ITE3068", name: "인간컴퓨터상호작용", type: "전공심화", credits: 3, grade: "A+", score: "4.5" },
        { code: "ITE3051", name: "데이터베이스시스템", type: "전공핵심", credits: 3, grade: "A0", score: "4.0" },
        { code: "CSE2030", name: "웹애플리케이션개발", type: "전공심화", credits: 3, grade: "A+", score: "4.5" },
        { code: "CSE3027", name: "알고리즘설계및분석", type: "전공핵심", credits: 3, grade: "B+", score: "3.5" },
        { code: "GEN2011", name: "디자인씽킹과문제해결", type: "교양", credits: 3, grade: "A+", score: "4.5" },
        { code: "GEN1045", name: "과학기술과윤리", type: "교양", credits: 3, grade: "A0", score: "4.0" }
      ]
    },
    "2026-1학기": {
      gpa: "3.94",
      credits: 18,
      cumulative: "4.01",
      evalDone: true,
      rows: [
        { code: "CSE2010", name: "자료구조론", type: "전공핵심", credits: 3, grade: "A0", score: "4.0" },
        { code: "CSE2025", name: "객체지향시스템설계", type: "전공핵심", credits: 3, grade: "A+", score: "4.5" },
        { code: "CSE2013", name: "컴퓨터구조론", type: "전공핵심", credits: 3, grade: "B+", score: "3.5" },
        { code: "ELE3021", name: "운영체제", type: "전공핵심", credits: 3, grade: "A0", score: "4.0" },
        { code: "ENG2002", name: "전문학술영어", type: "기초필수", credits: 3, grade: "A0", score: "4.0" },
        { code: "GEN1012", name: "심리학의이해", type: "교양", credits: 3, grade: "B+", score: "3.5" }
      ]
    }
  };

  // 6. 증명서 종류
  const CERTIFICATES = {
    free: [
      { id: "c-tuition", name: "등록금 납부확인증", desc: "학기별 등록금 완납 확인 제출용", fee: "무료" },
      { id: "c-scholar", name: "장학금 수혜확인서", desc: "국가·교내·교외 장학 수혜 통합 확인", fee: "무료" },
      { id: "c-tax", name: "교육비 납입증명서", desc: "국세청 연말정산 세액공제 제출용", fee: "무료" }
    ],
    paid: [
      { id: "c-enroll", name: "재학증명서", desc: "현재 재학 상태 공식 증명 (국/영문)", fee: "1,000원" },
      { id: "c-transcript", name: "성적증명서", desc: "전체 학기 취득 학점 및 평점 공식 증명", fee: "1,000원" },
      { id: "c-grad", name: "졸업(예정)증명서", desc: "취업·대학원 지원용 공식 학위 예정 증명", fee: "1,000원" }
    ]
  };

  App.data.DEPARTMENTS = DEPARTMENTS;
  App.data.ACADEMIC_CALENDAR = ACADEMIC_CALENDAR;
  App.data.INITIAL_ABSENCES = INITIAL_ABSENCES;
  App.data.OPEN_COURSES = OPEN_COURSES;
  App.data.GRADES_BY_TERM = GRADES_BY_TERM;
  App.data.CERTIFICATES = CERTIFICATES;
})(window);
