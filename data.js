/**
 * 한양인(HY-in) 직관적 메뉴 구조 데이터
 * - 기존의 분산된 '신청 / 조회 / MY홈' 구조를 학생의 실제 목적별 8개 카테고리로 재구성
 * - 각 항목마다 쉬운 설명, 업무 유형, 기존 한양인 경로, 주요 기능 안내, 풍부한 검색 키워드 제공
 */

const HYIN_CATEGORIES = [
  {
    id: "course",
    name: "수강 · 수업",
    icon: "📚",
    description: "수강신청, 장바구니, 시간표, 강의계획서 및 온라인 수업(LMS) 관련 메뉴입니다."
  },
  {
    id: "grade",
    name: "성적 · 졸업",
    icon: "🎓",
    description: "학기별 성적, 전체 평점(GPA), 졸업요건 자가진단, 학점포기 및 졸업유예를 관리합니다."
  },
  {
    id: "academic",
    name: "학적 · 전공",
    icon: "🪪",
    description: "휴학·복학 신청, 다전공(복수·부전공), 전과, 개인 학적부 및 상담 메뉴입니다."
  },
  {
    id: "tuition",
    name: "등록 · 장학",
    icon: "💳",
    description: "등록금 고지서 출력, 납부 확인, 분할납부 및 교내·국가장학금 신청과 조회를 처리합니다."
  },
  {
    id: "certificate",
    name: "증명서 발급",
    icon: "📄",
    description: "재학·성적·졸업증명서 등 유료/무료 증명서와 모바일 학생증을 발급합니다."
  },
  {
    id: "campus",
    name: "캠퍼스 생활 · 시설",
    icon: "🏫",
    description: "생활관(기숙사), 백남학술정보관(도서관), 공간대관, 예비군, 식단·셔틀 안내입니다."
  },
  {
    id: "career",
    name: "취업 · 비교과",
    icon: "🚀",
    description: "HY-LU 비교과 프로그램, 추천채용, 진로상담, 현장실습 등 커리어 지원 메뉴입니다."
  },
  {
    id: "myhome",
    name: "IT · 계정 · MY홈",
    icon: "⚙️",
    description: "한양메일, 비밀번호·개인정보 수정, 멀티 신분 전환, 공지사항 및 학교 소프트웨어 안내입니다."
  }
];

const HYIN_MENUS = [
  // ===================== 1. 수강 · 수업 =====================
  {
    id: "course-register",
    category: "course",
    title: "수강신청",
    action: "신청",
    popular: true,
    description: "정규학기 교과목을 검색하고 직접 수강신청 및 정정을 진행합니다.",
    legacyPath: "신청 > 수강 > 수강신청",
    tasks: [
      "정규학기 개설 과목 실시간 신청 및 정정",
      "수강 가능 학점 및 잔여 여석 확인",
      "신청 완료 과목 목록 즉시 확인"
    ],
    keywords: ["수강신청", "수강정정", "강의신청", "학점", "수업", "정규학기", "올클"],
    related: ["course-basket", "course-timetable", "course-syllabus"]
  },
  {
    id: "course-basket",
    category: "course",
    title: "수강신청 장바구니 (예비수강신청)",
    action: "신청",
    popular: true,
    description: "본 수강신청 전에 원하는 과목을 미리 담아두고 희망 신청 인원을 확인합니다.",
    legacyPath: "신청 > 수강 > 희망수업(장바구니)",
    tasks: [
      "본 수강신청 전 관심 강의 미리 담기",
      "과목별 희망 인원 및 경쟁률 확인",
      "시간표 중복 여부 사전 점검"
    ],
    keywords: ["장바구니", "희망수업", "예비수강신청", "미리담기", "수강신청"],
    related: ["course-register", "course-timetable"]
  },
  {
    id: "course-timetable",
    category: "course",
    title: "내 시간표 조회",
    action: "조회",
    popular: true,
    description: "이번 학기에 신청한 수업의 요일·교시·강의실 위치를 한눈에 확인합니다.",
    legacyPath: "조회 > 수강 > 개인시간표 조회",
    tasks: [
      "요일·교시별 개인 시간표 확인 및 출력",
      "강의실 건물 및 호수, 담당 교수 확인",
      "이전 학기 수강 시간표 조회"
    ],
    keywords: ["시간표", "강의실", "수업시간", "내수업", "요일", "교시"],
    related: ["course-register", "course-lms", "course-confirm"]
  },
  {
    id: "course-syllabus",
    category: "course",
    title: "강의계획서 · 개설과목 조회",
    action: "조회",
    popular: false,
    description: "학과별 개설 교과목의 수업 목표, 평가 비율, 교재 및 주차별 계획을 조회합니다.",
    legacyPath: "조회 > 수업 > 개설교과목/강의계획서",
    tasks: [
      "전공·교양 개설 과목 검색",
      "성적 평가 기준(중간·기말·과제 비율) 확인",
      "담당 교수 연락처 및 지정 교재 확인"
    ],
    keywords: ["강의계획서", "실라버스", "개설과목", "교양", "전공", "교재", "평가비율"],
    related: ["course-basket", "course-register"]
  },
  {
    id: "course-lms",
    category: "course",
    title: "LMS (HY-ON) 온라인 강의실",
    action: "바로가기",
    popular: true,
    description: "온라인 강의 시청, 과제 제출, 출석 확인, 퀴즈 및 수업 공지를 확인합니다.",
    legacyPath: "상단 바로가기 > LMS / HY-ON",
    tasks: [
      "녹화 강의 시청 및 실시간 출석 체크",
      "과제 제출 및 교수님 수업 공지 확인",
      "시험·퀴즈 응시 및 강의 자료 다운로드"
    ],
    keywords: ["LMS", "HY-ON", "하이온", "블랙보드", "러닝엑스", "과제", "출석", "인강", "강의자료"],
    related: ["course-timetable", "course-eval"]
  },
  {
    id: "course-eval",
    category: "course",
    title: "강의 평가 참여",
    action: "신청",
    popular: false,
    description: "학기말 성적 열람을 위해 수강 과목에 대한 중간·기말 강의 평가를 제출합니다.",
    legacyPath: "신청 > 수업 > 강의평가",
    tasks: [
      "수강 중인 모든 교과목 익명 강의 평가 입력",
      "강의 평가 미완료 시 성적 조회 제한 해제"
    ],
    keywords: ["강의평가", "강평", "성적열람", "기말평가", "설문"],
    related: ["grade-semester", "course-lms"]
  },
  {
    id: "course-season",
    category: "course",
    title: "계절학기 수강신청",
    action: "신청",
    popular: false,
    description: "여름·겨울 방학 중 개설되는 계절학기 교과목 신청 및 환불을 처리합니다.",
    legacyPath: "신청 > 수강 > 계절학기 수강신청",
    tasks: [
      "하계·동계 계절학기 개설 과목 조회 및 신청",
      "계절학기 수강료 납부 고지서 확인 및 취소·환불"
    ],
    keywords: ["계절학기", "여름학기", "겨울학기", "방학수업", "재수강"],
    related: ["course-register", "tuition-bill"]
  },
  {
    id: "course-confirm",
    category: "course",
    title: "수강신청 확인원 출력",
    action: "발급",
    popular: false,
    description: "현재 학기 최종 수강신청 내역을 공식 확인서 형태로 출력합니다.",
    legacyPath: "조회 > 수강 > 수강신청확인원",
    tasks: [
      "최종 신청 과목 및 학점 합계 확인",
      "제출용 수강신청 확인원 인쇄"
    ],
    keywords: ["수강신청확인원", "수강확인서", "수강내역", "출력"],
    related: ["course-timetable", "cert-free"]
  },

  // ===================== 2. 성적 · 졸업 =====================
  {
    id: "grade-semester",
    category: "grade",
    title: "학기별 성적 조회",
    action: "조회",
    popular: true,
    description: "이번 학기 및 지난 학기 과목별 등급, 평점평균(GPA), 석차를 확인합니다.",
    legacyPath: "조회 > 성적 > 학기별 성적조회",
    tasks: [
      "과목별 취득 학점 및 등급(A+~F) 확인",
      "성적 공시 기간 중 이의신청 안내 확인",
      "학기 평점 및 백분위 점수 확인"
    ],
    keywords: ["성적", "학점", "평점", "GPA", "석차", "성적표", "등급", "이의신청"],
    related: ["grade-total", "course-eval", "cert-paid"]
  },
  {
    id: "grade-total",
    category: "grade",
    title: "전체 성적 · 취득 학점 요약",
    action: "조회",
    popular: false,
    description: "입학 이후 누적 평점평균과 전공·교양 영역별 취득 학점을 한눈에 봅니다.",
    legacyPath: "조회 > 성적 > 전체성적조회",
    tasks: [
      "전체 누적 평점(GPA) 및 전공 평점 확인",
      "영역별(전공필수·전공선택·핵심교양 등) 이수 학점 집계"
    ],
    keywords: ["전체성적", "누적평점", "총학점", "전공평점", "GPA", "취득학점"],
    related: ["grade-semester", "grade-graduation"]
  },
  {
    id: "grade-graduation",
    category: "grade",
    title: "졸업사정 (졸업요건 자가진단)",
    action: "조회",
    popular: true,
    description: "졸업까지 부족한 학점, 필수 과목, 영어·논문 인증 통과 여부를 바로 점검합니다.",
    legacyPath: "조회 > 졸업 > 졸업사정조회",
    tasks: [
      "졸업 기준 학점 대비 현재 이수 현황 시뮬레이션",
      "전공·교양 필수 미이수 과목 확인",
      "졸업논문·어학인증·사회봉사 통과 여부 확인"
    ],
    keywords: ["졸업사정", "졸업요건", "졸업학점", "자가진단", "졸업심사", "미이수", "졸업"],
    related: ["grade-delay", "grade-early", "grade-thesis"]
  },
  {
    id: "grade-su",
    category: "grade",
    title: "S/U (Pass/Fail) 등급 평가 신청",
    action: "신청",
    popular: false,
    description: "지정된 대상 과목의 성적을 평점에 반영되지 않는 S/U 평가로 전환 신청합니다.",
    legacyPath: "신청 > 성적 > S/U등급평가신청",
    tasks: [
      "S/U 전환 가능 과목 확인 및 신청·취소",
      "신청 기간 및 학기당 허용 학점 안내"
    ],
    keywords: ["S/U", "SU", "패스페일", "P/F", "성적전환", "등급"],
    related: ["grade-semester", "grade-abandon"]
  },
  {
    id: "grade-abandon",
    category: "grade",
    title: "학점 포기 신청",
    action: "신청",
    popular: false,
    description: "규정에 따라 폐강 등으로 재수강이 어려운 기취득 과목의 학점을 포기합니다.",
    legacyPath: "신청 > 성적 > 학점포기신청",
    tasks: [
      "학점 포기 가능 교과목 목록 확인",
      "포기 신청서 제출 및 처리 결과 조회"
    ],
    keywords: ["학점포기", "성적포기", "성적삭제", "재수강"],
    related: ["grade-total", "grade-graduation"]
  },
  {
    id: "grade-delay",
    category: "grade",
    title: "학사학위취득유예 (졸업유예) 신청",
    action: "신청",
    popular: false,
    description: "졸업 요건을 모두 충족했으나 취업 준비 등을 위해 졸업을 연기합니다.",
    legacyPath: "신청 > 졸업 > 학사학위취득유예신청",
    tasks: [
      "졸업유예(수강형·비수강형) 신청 및 취소",
      "유예 학기 등록금 납부 안내 확인"
    ],
    keywords: ["졸업유예", "학사학위취득유예", "졸업연기", "수료", "취업준비"],
    related: ["grade-graduation", "grade-early"]
  },
  {
    id: "grade-early",
    category: "grade",
    title: "조기졸업 신청",
    action: "신청",
    popular: false,
    description: "우수한 성적으로 졸업 요건을 조기에 충족한 경우 조기졸업을 신청합니다.",
    legacyPath: "신청 > 졸업 > 조기졸업신청",
    tasks: [
      "조기졸업 자격 요건(평점·이수학점) 확인",
      "조기졸업 신청서 온라인 접수"
    ],
    keywords: ["조기졸업", "졸업신청", "빠른졸업"],
    related: ["grade-graduation", "grade-total"]
  },
  {
    id: "grade-thesis",
    category: "grade",
    title: "졸업논문 · 종합시험 신청",
    action: "신청",
    popular: false,
    description: "학과별 졸업논문 계획서 제출, 대체 인증 신청 및 종합시험 접수 메뉴입니다.",
    legacyPath: "신청 > 졸업 > 졸업논문/종합시험",
    tasks: [
      "졸업논문 제목 등록 및 결과 제출",
      "어학성적·자격증 등 졸업논문 대체 신청"
    ],
    keywords: ["졸업논문", "종합시험", "졸업시험", "대체인증", "졸업인증"],
    related: ["grade-graduation"]
  },

  // ===================== 3. 학적 · 전공 =====================
  {
    id: "acad-info",
    category: "academic",
    title: "학적부 · 내 정보 조회",
    action: "조회",
    popular: false,
    description: "소속 단과대·학과, 학년, 학적 상태(재학/휴학), 지도교수 정보를 확인합니다.",
    legacyPath: "MY홈 > 신상/학적 조회",
    tasks: [
      "학번, 소속 학과, 이수 학기, 학적 상태 확인",
      "지도교수 및 전공 배정 내역 조회",
      "연락처·주소·비상연락망 최신화"
    ],
    keywords: ["학적부", "신상정보", "재학상태", "지도교수", "학번", "내정보"],
    related: ["acad-leave", "my-profile"]
  },
  {
    id: "acad-leave",
    category: "academic",
    title: "휴학 신청 (일반 · 군 · 질병)",
    action: "신청",
    popular: true,
    description: "일반휴학, 군입대 휴학, 질병·창업 휴학을 온라인으로 신청하고 승인 여부를 확인합니다.",
    legacyPath: "신청 > 학적변동 > 휴학신청",
    tasks: [
      "일반휴학 / 군휴학(입영통지서 첨부) / 질병휴학 신청",
      "휴학 가능 잔여 학기 확인",
      "휴학 승인 진행 상태 실시간 조회"
    ],
    keywords: ["휴학", "군휴학", "일반휴학", "군대", "입대", "학적변동", "휴학연장"],
    related: ["acad-return", "campus-reserve", "acad-info"]
  },
  {
    id: "acad-return",
    category: "academic",
    title: "복학 신청",
    action: "신청",
    popular: true,
    description: "휴학 기간 종료 후 정규학기 복학 또는 조기복학을 신청합니다.",
    legacyPath: "신청 > 학적변동 > 복학신청",
    tasks: [
      "일반복학 및 제대복학(전역증 첨부) 온라인 신청",
      "복학 승인 후 수강신청·등록금 납부 일정 확인"
    ],
    keywords: ["복학", "제대복학", "조기복학", "전역", "학적변동"],
    related: ["acad-leave", "course-register", "tuition-bill"]
  },
  {
    id: "acad-multimajor",
    category: "academic",
    title: "다전공 (복수 · 부 · 연계전공) 신청",
    action: "신청",
    popular: false,
    description: "복수전공, 부전공, 융합·연계전공을 신청하거나 기존 다전공을 포기합니다.",
    legacyPath: "신청 > 학적변동 > 다전공 신청/포기",
    tasks: [
      "복수전공·부전공·융합전공 지원 및 학업계획서 작성",
      "선발 결과 조회 및 다전공 포기 신청"
    ],
    keywords: ["다전공", "복수전공", "부전공", "연계전공", "융합전공", "전공신청", "복전", "부전"],
    related: ["acad-transfer", "grade-graduation"]
  },
  {
    id: "acad-transfer",
    category: "academic",
    title: "전부(과) 신청",
    action: "신청",
    popular: false,
    description: "소속 학과를 다른 학과로 변경하는 전과 신청 및 선발 결과를 확인합니다.",
    legacyPath: "신청 > 학적변동 > 전부(과)신청",
    tasks: [
      "전과 가능 학과 및 지원 자격 확인",
      "전과 지원서 접수 및 면접·합격 결과 조회"
    ],
    keywords: ["전과", "전부", "학과변경", "전공변경"],
    related: ["acad-multimajor", "acad-info"]
  },
  {
    id: "acad-counsel",
    category: "academic",
    title: "지도교수 · 상상인 상담 조회",
    action: "조회",
    popular: false,
    description: "지도교수 면담 예약 및 학교 상담(상상인) 이력을 확인합니다.",
    legacyPath: "조회 > 상담 > 상담이력조회",
    tasks: [
      "지도교수 상담 신청 및 면담 기록 조회",
      "한양행복드림상담센터 심리·학업 상담 연계"
    ],
    keywords: ["상담", "상상인", "지도교수", "면담", "심리상담"],
    related: ["acad-info", "career-counsel"]
  },
  {
    id: "acad-drop",
    category: "academic",
    title: "자퇴 · 재입학 신청",
    action: "신청",
    popular: false,
    description: "자퇴 원서 작성 안내 또는 제적·자퇴 후 재입학을 신청합니다.",
    legacyPath: "신청 > 학적변동 > 자퇴/재입학",
    tasks: [
      "자퇴 신청 절차 및 등록금 반환 규정 확인",
      "재입학 모집 일정 확인 및 신청서 제출"
    ],
    keywords: ["자퇴", "재입학", "제적", "학적변동"],
    related: ["acad-leave", "acad-info"]
  },

  // ===================== 4. 등록 · 장학 =====================
  {
    id: "tuition-bill",
    category: "tuition",
    title: "등록금 고지서 출력",
    action: "발급",
    popular: true,
    description: "이번 학기 등록금 납부 금액, 장학 감면 내역 및 가상계좌를 확인·출력합니다.",
    legacyPath: "조회 > 등록 > 등록금고지서 출력",
    tasks: [
      "정규학기·계절학기 등록금 고지서 확인 및 인쇄",
      "개인별 납부 가상계좌 번호 확인",
      "장학금 선감면 반영 여부 확인"
    ],
    keywords: ["등록금", "고지서", "학비", "가상계좌", "납부", "돈", "등록금고지서"],
    related: ["tuition-history", "tuition-split", "scholarship-history"]
  },
  {
    id: "tuition-history",
    category: "tuition",
    title: "등록금 납부 내역 · 확인증",
    action: "조회",
    popular: false,
    description: "등록금 정상 납부 여부를 확인하고 무료 등록금 납부 확인증을 출력합니다.",
    legacyPath: "조회 > 등록 > 등록금납부확인",
    tasks: [
      "학기별 등록금 완납 여부 실시간 확인",
      "등록금 납부 확인증 무료 출력"
    ],
    keywords: ["납부확인", "등록금납부", "등록금확인증", "영수증", "완납"],
    related: ["tuition-bill", "cert-free"]
  },
  {
    id: "tuition-split",
    category: "tuition",
    title: "등록금 분할납부 신청",
    action: "신청",
    popular: false,
    description: "등록금을 여러 회차로 나누어 납부할 수 있도록 분할납부를 신청합니다.",
    legacyPath: "신청 > 등록 > 분할납부신청",
    tasks: [
      "분할납부 신청 및 회차별 납부 일정 확인",
      "회차별 분할납부 고지서 출력"
    ],
    keywords: ["분할납부", "분납", "등록금분납", "할부"],
    related: ["tuition-bill", "tuition-history"]
  },
  {
    id: "scholarship-apply",
    category: "tuition",
    title: "교내 · 교외 장학금 신청",
    action: "신청",
    popular: true,
    description: "교내 복지·성적·근로장학금 신청서 작성 및 증빙 서류를 제출합니다.",
    legacyPath: "신청 > 장학 > 장학금신청",
    tasks: [
      "신청 가능한 교내·외 장학금 목록 확인",
      "장학금 신청서 작성 및 본인 계좌 등록",
      "국가장학금 연계 안내 확인"
    ],
    keywords: ["장학금", "장학신청", "국가장학금", "국장", "교내장학", "근로장학", "계좌등록"],
    related: ["scholarship-history", "scholarship-cert", "tuition-bill"]
  },
  {
    id: "scholarship-history",
    category: "tuition",
    title: "장학금 수혜 내역 조회",
    action: "조회",
    popular: false,
    description: "지금까지 받은 국가·교내·교외 장학금 종류와 금액을 학기별로 조회합니다.",
    legacyPath: "조회 > 장학 > 장학수혜내역조회",
    tasks: [
      "학기별 장학금 수혜 종류 및 지급 금액 확인",
      "등록금 감면 / 계좌 입금 지급 방식 확인"
    ],
    keywords: ["장학내역", "수혜내역", "장학금조회", "받은장학금"],
    related: ["scholarship-apply", "scholarship-cert"]
  },
  {
    id: "scholarship-cert",
    category: "tuition",
    title: "장학금 수혜확인서 · 교육비 납입증명서",
    action: "발급",
    popular: false,
    description: "연말정산이나 외부 기관 제출용 장학금 수혜확인서 및 교육비 납입증명서를 무료 발급합니다.",
    legacyPath: "증명발급 > 포털증명발급",
    tasks: [
      "장학금 수혜확인서(국문/영문) 무료 출력",
      "연말정산용 교육비 납입증명서 발급"
    ],
    keywords: ["장학금수혜확인서", "교육비납입증명서", "연말정산", "세액공제", "무료증명"],
    related: ["cert-free", "scholarship-history"]
  },

  // ===================== 5. 증명서 발급 =====================
  {
    id: "cert-paid",
    category: "certificate",
    title: "인터넷 증명발급 (재학 · 성적 · 졸업)",
    action: "발급",
    popular: true,
    description: "재학증명서, 휴학증명서, 성적증명서, 졸업(예정)증명서를 PDF나 출력물로 즉시 발급받습니다.",
    legacyPath: "증명발급 > 인터넷증명발급",
    tasks: [
      "국문·영문 재학/휴학/성적/졸업(예정)/수료증명서 발급",
      "전자증명서(PDF) 저장 및 원본대조번호 포함 출력"
    ],
    keywords: ["증명서", "재학증명서", "성적증명서", "졸업증명서", "졸업예정증명서", "휴학증명서", "PDF", "영문증명서"],
    related: ["cert-free", "grade-semester"]
  },
  {
    id: "cert-free",
    category: "certificate",
    title: "포털 무료 증명발급",
    action: "발급",
    popular: false,
    description: "등록금 납부확인증, 장학금 수혜확인서, 교육비 납입증명서 등을 수수료 없이 발급합니다.",
    legacyPath: "증명발급 > 포털증명발급(무료)",
    tasks: [
      "등록금 납부확인증 무료 발급",
      "장학금 수혜확인서 및 교육비 납입증명서 출력"
    ],
    keywords: ["무료증명서", "포털증명", "납부확인증", "장학확인서", "교육비"],
    related: ["cert-paid", "scholarship-cert", "tuition-history"]
  },
  {
    id: "cert-student-id",
    category: "certificate",
    title: "학생증 · 모바일 ID 발급 관리",
    action: "발급",
    popular: false,
    description: "실물 학생증 신규/재발급 신청 및 도서관·건물 출입용 모바일 학생증을 관리합니다.",
    legacyPath: "신청 > 학생증 발급",
    tasks: [
      "신규 학생증 신청 및 분실 시 재발급 접수",
      "모바일 학생증(QR) 발급 및 출입 권한 안내"
    ],
    keywords: ["학생증", "모바일학생증", "ID카드", "재발급", "출입"],
    related: ["campus-library", "acad-info"]
  },

  // ===================== 6. 캠퍼스 생활 · 시설 =====================
  {
    id: "campus-dorm",
    category: "campus",
    title: "생활관 (기숙사) 입사 신청 · 조회",
    action: "신청",
    popular: true,
    description: "서울·ERICA 캠퍼스 기숙사 입사 신청, 합격 조회, 식수 및 외박 신청을 처리합니다.",
    legacyPath: "신청/조회 > 생활관",
    tasks: [
      "정규학기·방학 생활관 입사 신청 및 선발 결과 확인",
      "기숙사비 납부, 호실 배정 확인 및 시설 보수 요청"
    ],
    keywords: ["생활관", "기숙사", "입사신청", "호실", "외박", "기숙사비", "서울생활관", "창의인재원"],
    related: ["campus-food", "tuition-bill"]
  },
  {
    id: "campus-library",
    category: "campus",
    title: "백남학술정보관 (도서관) · 열람실 예약",
    action: "바로가기",
    popular: true,
    description: "도서 검색·대출 연장, 열람실 좌석 배정, 그룹스터디룸 및 학술 DB를 이용합니다.",
    legacyPath: "서비스 바로가기 > 백남학술정보관",
    tasks: [
      "소장 도서 검색, 대출 현황 조회 및 반납 연장",
      "열람실 좌석 예약 및 그룹스터디룸 예약",
      "교외 학술 논문 DB(RISS, DBpia, IEEE 등) 접속"
    ],
    keywords: ["도서관", "백남학술정보관", "열람실", "좌석예약", "스터디룸", "논문", "대출", "책"],
    related: ["campus-space", "cert-student-id"]
  },
  {
    id: "campus-space",
    category: "campus",
    title: "교내 공간대관 신청",
    action: "신청",
    popular: false,
    description: "동아리 행사, 세미나, 팀 프로젝트용 강의실 및 회의실 대관을 신청합니다.",
    legacyPath: "신청 > 시설/공간대관",
    tasks: [
      "건물별 대관 가능 강의실·세미나실 일정 조회",
      "공간 사용 신청서 제출 및 승인 상태 확인"
    ],
    keywords: ["공간대관", "강의실대관", "회의실", "세미나실", "동아리", "시설예약"],
    related: ["campus-library"]
  },
  {
    id: "campus-reserve",
    category: "campus",
    title: "예비군 전입신고 · 훈련 조회",
    action: "신청",
    popular: false,
    description: "대학생 예비군 전입신고, 편성 확인 및 연간 예비군 훈련 일정을 신청·조회합니다.",
    legacyPath: "신청/조회 > 예비군",
    tasks: [
      "복학 후 직장(대학) 예비군 전입신고",
      "예비군 훈련 일정 조회 및 참가 신청"
    ],
    keywords: ["예비군", "전입신고", "훈련", "군대", "전역"],
    related: ["acad-return", "acad-leave"]
  },
  {
    id: "campus-food",
    category: "campus",
    title: "학생식당 식단 · 셔틀버스 안내",
    action: "조회",
    popular: false,
    description: "오늘의 학생식당(학식) 메뉴와 교내 순환 셔틀버스 실시간 운행 정보를 확인합니다.",
    legacyPath: "캠퍼스 생활 > 식단/셔틀 안내",
    tasks: [
      "학생회관·생활관 등 식당별 오늘의 식단 및 가격 확인",
      "셔틀버스 노선 및 배차 시간표 확인"
    ],
    keywords: ["학식", "식단", "학생식당", "밥", "메뉴", "셔틀", "셔틀버스", "버스"],
    related: ["campus-dorm"]
  },
  {
    id: "campus-health",
    category: "campus",
    title: "보건진료소 · 건강센터 안내",
    action: "조회",
    popular: false,
    description: "교내 보건진료소 이용, 학생 건강검진 및 상비약·진료 안내를 확인합니다.",
    legacyPath: "캠퍼스 생활 > 보건진료소",
    tasks: [
      "교내 진료 시간 및 위치 확인",
      "학생 정기 건강검진 예약 및 결과 조회"
    ],
    keywords: ["보건소", "보건진료소", "건강센터", "병원", "건강검진", "약"],
    related: ["acad-counsel"]
  },

  // ===================== 7. 취업 · 비교과 =====================
  {
    id: "career-hylu",
    category: "career",
    title: "HY-LU (비교과 프로그램 · 마일리지)",
    action: "바로가기",
    popular: true,
    description: "특강, 공모전, 역량 강화 비교과 프로그램을 신청하고 비교과 마일리지를 관리합니다.",
    legacyPath: "서비스 바로가기 > HY-LU 비교과 포털",
    tasks: [
      "모집 중인 비교과 프로그램 검색 및 신청",
      "이수 완료 프로그램 확인 및 마일리지·이수증 발급"
    ],
    keywords: ["HY-LU", "하이루", "비교과", "마일리지", "특강", "프로그램", "공모전"],
    related: ["career-job", "career-intern"]
  },
  {
    id: "career-job",
    category: "career",
    title: "취업지원센터 · 추천채용",
    action: "바로가기",
    popular: false,
    description: "학교 추천채용 공고, 채용설명회 일정 및 취업 준비 부트캠프를 확인합니다.",
    legacyPath: "서비스 바로가기 > 커리어개발센터",
    tasks: [
      "한양대 추천채용 및 기업 채용 공고 조회",
      "채용박람회·현직자 멘토링 신청"
    ],
    keywords: ["취업", "채용", "추천채용", "커리어", "공채", "자소서", "면접"],
    related: ["career-counsel", "career-intern", "career-hylu"]
  },
  {
    id: "career-counsel",
    category: "career",
    title: "진로 · 취업 상담 신청",
    action: "신청",
    popular: false,
    description: "자기소개서 첨삭, 모의면접, 진로 설계를 위한 1:1 전문 취업 상담을 예약합니다.",
    legacyPath: "커리어개발센터 > 1:1 상담예약",
    tasks: [
      "전문 컨설턴트 1:1 진로·이력서·자소서 상담 예약",
      "모의면접 및 직무 탐색 프로그램 신청"
    ],
    keywords: ["취업상담", "진로상담", "자소서첨삭", "모의면접", "컨설팅"],
    related: ["career-job", "acad-counsel"]
  },
  {
    id: "career-intern",
    category: "career",
    title: "현장실습 · 인턴십 신청",
    action: "신청",
    popular: false,
    description: "학점 인정 산학협력 현장실습(HY-WEP) 기업 조회 및 지원서를 제출합니다.",
    legacyPath: "서비스 바로가기 > HY-WEP 현장실습",
    tasks: [
      "학기제·방학제 현장실습 참여 기업 검색 및 지원",
      "현장실습 주간 보고서 제출 및 학점 인정 관리"
    ],
    keywords: ["현장실습", "인턴", "인턴십", "HY-WEP", "산학협력", "학점인정"],
    related: ["career-job", "career-hylu"]
  },

  // ===================== 8. IT · 계정 · MY홈 =====================
  {
    id: "my-mail",
    category: "myhome",
    title: "클라우드 한양메일 (Google Workspace)",
    action: "바로가기",
    popular: true,
    description: "학교 공식 이메일(@hanyang.ac.kr)과 Google 드라이브 등 협업 도구를 이용합니다.",
    legacyPath: "상단 바로가기 > 한양메일",
    tasks: [
      "한양인 계정 통합 로그인(SSO)으로 Gmail 접속",
      "학교 공지·교수님 메일 수신 및 Google Workspace 이용"
    ],
    keywords: ["메일", "한양메일", "이메일", "웹메일", "구글", "지메일", "Gmail", "드라이브"],
    related: ["my-software", "my-notice"]
  },
  {
    id: "my-notice",
    category: "myhome",
    title: "학교 공지사항 · 학사일정",
    action: "조회",
    popular: true,
    description: "수강신청, 휴·복학, 장학, 졸업 등 놓치면 안 되는 공식 학사 공지와 일정을 확인합니다.",
    legacyPath: "MY홈 > 공지사항 / 학사일정",
    tasks: [
      "학사·장학·모집·행사별 주요 공지사항 검색",
      "월별 학사일정(개강·수강정정·시험기간·방학) 확인"
    ],
    keywords: ["공지", "공지사항", "학사일정", "일정", "달력", "개강", "종강", "시험기간"],
    related: ["my-mail", "course-register"]
  },
  {
    id: "my-profile",
    category: "myhome",
    title: "비밀번호 변경 · 개인정보 수정",
    action: "설정",
    popular: false,
    description: "포털 로그인 비밀번호 변경, 휴대폰 번호·이메일 수정 및 2단계 보안 설정을 관리합니다.",
    legacyPath: "MY홈 > 기본설정 > 개인정보/비밀번호",
    tasks: [
      "최초 비밀번호 재설정 및 정기 비밀번호 변경",
      "휴대폰 번호·비상연락처·우편물 수령 주소 수정"
    ],
    keywords: ["비밀번호", "비번", "개인정보", "전화번호", "보안", "계정", "로그인"],
    related: ["my-role", "acad-info"]
  },
  {
    id: "my-role",
    category: "myhome",
    title: "멀티 신분 (학부 · 대학원) 전환",
    action: "설정",
    popular: false,
    description: "학부생·대학원생·조교 등 여러 신분을 가진 경우 기본 접속 신분을 선택·전환합니다.",
    legacyPath: "MY홈 > 환경설정 > 기본신분선택",
    tasks: [
      "학부 / 대학원 / 교직원 등 보유 신분 목록 확인",
      "로그인 시 기본으로 열릴 대표 신분 설정"
    ],
    keywords: ["신분전환", "멀티사용자", "대학원", "학부", "조교", "환경설정"],
    related: ["my-profile", "acad-info"]
  },
  {
    id: "my-software",
    category: "myhome",
    title: "무료 소프트웨어 다운로드 (MS Office 등)",
    action: "바로가기",
    popular: false,
    description: "재학생에게 무료 제공되는 Microsoft 365, 한글, MATLAB 등 정품 소프트웨어를 받습니다.",
    legacyPath: "IT서비스 > 소프트웨어 다운로드",
    tasks: [
      "Microsoft 365 (Word, Excel, PowerPoint) 학생 인증 설치",
      "MATLAB, SPSS, 한글 등 캠퍼스 라이선스 소프트웨어 안내"
    ],
    keywords: ["소프트웨어", "오피스", "MS", "엑셀", "파워포인트", "PPT", "워드", "한글", "매트랩", "무료"],
    related: ["my-mail"]
  }
];
