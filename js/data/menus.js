/**
 * 1차 4대 메뉴(최대 2뎁스) 및 전체 포털 기능 카탈로그
 * - Hick's Law & 멘탈 모델 개선: 기존 분산 메뉴를 4개 대분류로 단순화
 * - 기본 '자주 찾는 메뉴'는 화면 과밀 방지를 위해 핵심 6개만 엄선
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.data = App.data || {};

  const NAV_GROUPS = [
    {
      id: "academics",
      label: "학사 정보",
      items: [
        { id: "calendar", label: "학사 일정", desc: "월별 주요 학사 일정 및 마감일 확인" },
        { id: "course-register", label: "수강신청", desc: "개설 강좌 검색, 수강신청 및 정정" },
        { id: "grades", label: "성적 조회", desc: "학기별 성적 및 누적 평점(GPA) 확인" },
        {
          id: "curriculum",
          label: "학과 커리큘럼(교육과정)",
          desc: "단과대·학과별 1~4학년 이수체계도",
          highlight: true
        }
      ]
    },
    {
      id: "services",
      label: "학생 서비스",
      items: [
        { id: "excused-absence", label: "공결 신청", desc: "질병·병무·취업 등 유고결석 출석 인정" },
        { id: "certificates", label: "증명서 발급", desc: "재학·성적·졸업 및 무료 확인서 발급" },
        { id: "scholarship", label: "장학 / 등록", desc: "장학금 신청·수혜 내역 및 등록금 고지서" },
        { id: "facility", label: "시설 예약", desc: "열람실·그룹스터디룸·강의실 공간 대관" }
      ]
    },
    {
      id: "campus",
      label: "공지 및 캠퍼스",
      items: [
        { id: "notices", label: "통합 공지사항", desc: "서울·ERICA 캠퍼스 및 주제별 공지" },
        { id: "campus-info", label: "셔틀 / 식단 안내", desc: "교내 순환 셔틀버스 및 오늘의 학식" },
        { id: "extracurricular", label: "비교과 프로그램", desc: "HY-LU 비교과 신청 및 마일리지" }
      ]
    },
    {
      id: "guide",
      label: "이용 안내",
      items: [
        { id: "manual", label: "홈페이지 사용설명서", desc: "신입생을 위한 핵심 기능 단계별 안내" },
        { id: "faq", label: "자주 묻는 질문(FAQ)", desc: "공결·수강·증명서 자주 묻는 질문 모음" }
      ]
    }
  ];

  // 전체 기능 마스터 (검색, 바로가기 편집, 라우팅에 공통 사용)
  const FEATURES = [
    {
      id: "excused-absence",
      title: "공결 신청",
      group: "학생 서비스",
      icon: "clipboard",
      shortDesc: "유고결석 증빙 제출 및 승인 현황",
      route: "excused-absence",
      manualTab: "excused-absence",
      pinnable: true,
      keywords: ["공결", "공결신청", "유고결석", "결석", "출석인정", "병결", "진단서", "진료확인서", "예비군공결", "아픔"]
    },
    {
      id: "course-register",
      title: "수강신청",
      group: "학사 정보",
      icon: "book",
      shortDesc: "개설 강좌 검색 및 모의 수강신청",
      route: "course-register",
      manualTab: "course-register",
      pinnable: true,
      keywords: ["수강신청", "수강", "장바구니", "희망수업", "수강정정", "강의신청", "시간표"]
    },
    {
      id: "curriculum",
      title: "학과 커리큘럼",
      group: "학사 정보",
      icon: "layers",
      shortDesc: "단과대·학과별 1~4학년 이수체계도",
      route: "curriculum",
      manualTab: "curriculum",
      pinnable: true,
      keywords: ["학과커리큘럼", "커리큘럼", "교육과정", "이수체계도", "이수체계", "전공과목", "선수과목", "로드맵", "컴공", "ICT융합", "HCI"]
    },
    {
      id: "calendar",
      title: "학사 일정",
      group: "학사 정보",
      icon: "calendar",
      shortDesc: "학기별 주요 일정 및 신청 마감일",
      route: "calendar",
      pinnable: true,
      keywords: ["학사일정", "일정", "달력", "개강", "종강", "기말고사", "시험기간", "복학일정"]
    },
    {
      id: "grades",
      title: "성적 조회",
      group: "학사 정보",
      icon: "award",
      shortDesc: "학기 성적 · 누적 평점(GPA) 확인",
      route: "grades",
      pinnable: true,
      keywords: ["성적", "성적조회", "학점", "평점", "GPA", "강의평가", "성적표", "석차"]
    },
    {
      id: "certificates",
      title: "증명서 발급",
      group: "학생 서비스",
      icon: "file",
      shortDesc: "재학·성적·졸업 및 무료 확인서",
      route: "certificates",
      manualTab: "certificates",
      pinnable: true,
      keywords: ["증명서", "증명서발급", "재학증명서", "성적증명서", "졸업증명서", "PDF", "무료증명", "제증명"]
    },
    {
      id: "scholarship",
      title: "장학 / 등록",
      group: "학생 서비스",
      icon: "wallet",
      shortDesc: "국가·교내장학금 및 등록금 고지서",
      route: "scholarship",
      pinnable: true,
      keywords: ["장학", "장학금", "국가장학금", "등록금", "고지서", "학비", "분할납부", "계좌등록"]
    },
    {
      id: "facility",
      title: "시설 예약",
      group: "학생 서비스",
      icon: "building",
      shortDesc: "도서관 열람실 · 스터디룸 · 공간 대관",
      route: "facility",
      pinnable: true,
      keywords: ["시설예약", "공간대관", "열람실", "도서관", "스터디룸", "회의실", "백남학술정보관"]
    },
    {
      id: "campus-info",
      title: "셔틀 / 식단 안내",
      group: "공지 및 캠퍼스",
      icon: "bus",
      shortDesc: "캠퍼스 셔틀버스 시간표 및 학식 메뉴",
      route: "campus-info",
      pinnable: true,
      keywords: ["셔틀", "셔틀버스", "식단", "학식", "학생식당", "밥", "메뉴"]
    },
    {
      id: "extracurricular",
      title: "비교과 프로그램",
      group: "공지 및 캠퍼스",
      icon: "compass",
      shortDesc: "HY-LU 비교과 특강 · 마일리지 신청",
      route: "extracurricular",
      pinnable: true,
      keywords: ["비교과", "HY-LU", "하이루", "마일리지", "특강", "공모전", "취업프로그램"]
    },
    {
      id: "manual",
      title: "홈페이지 사용설명서",
      group: "이용 안내",
      icon: "help",
      shortDesc: "신입생을 위한 핵심 기능 단계별 안내",
      route: "manual",
      pinnable: false,
      keywords: ["사용설명서", "이용안내", "가이드", "신입생", "메뉴얼", "도움말", "방법"]
    },
    {
      id: "faq",
      title: "자주 묻는 질문(FAQ)",
      group: "이용 안내",
      icon: "help",
      shortDesc: "포털 이용 시 자주 묻는 질문과 답변",
      route: "faq",
      pinnable: false,
      keywords: ["FAQ", "자주묻는질문", "질문", "문의", "오류", "비밀번호"]
    }
  ];

  // 기본 자주 찾는 메뉴 6개 (명세 고정 순서)
  const DEFAULT_FAVORITES = [
    "excused-absence",
    "course-register",
    "curriculum",
    "calendar",
    "grades",
    "certificates"
  ];

  const RECOMMENDED_TAGS = [
    { label: "#공결신청", query: "공결신청" },
    { label: "#학과커리큘럼", query: "학과커리큘럼" },
    { label: "#수강신청", query: "수강신청" },
    { label: "#증명서발급", query: "증명서발급" }
  ];

  App.data.NAV_GROUPS = NAV_GROUPS;
  App.data.FEATURES = FEATURES;
  App.data.DEFAULT_FAVORITES = DEFAULT_FAVORITES;
  App.data.RECOMMENDED_TAGS = RECOMMENDED_TAGS;
})(window);
