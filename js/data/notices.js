/**
 * 통합 공지사항(캠퍼스 · 주제 필터 지원) 및 주요 학사일정 목업 데이터
 * - 공지 상세에서 관련 신청 가이드/섹션으로 곧바로 이어지도록 actionGuideId / actionSection 연결
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.data = HYPortal.data || {};

  const NOTICES = [
    {
      id: "n-1",
      campus: "공통",
      topic: "학사",
      pinned: true,
      badge: "D-5",
      title: "2026학년도 2학기 기말고사 유고결석(공결) 신청 및 증빙서류 제출 안내",
      date: "2026.12.10",
      department: "학사팀",
      summary: "기말고사 기간 중 질병·병무·취업 등으로 응시가 어려운 학생은 사유 종료일로부터 7일 이내에 증빙서류를 첨부해 공결 신청을 완료해야 합니다.",
      bullets: [
        "대상: 법정감염병·입원·응급진료, 병무 소집, 직계 경조사, 공식 취업 면접 등",
        "필수 서류: 성명·일자·기관 직인이 포함된 공식 확인서(단순 약국 영수증 불가)",
        "승인 절차: 온라인 접수 → 단과대 행정팀 검토 → 담당 교수 최종 확인"
      ],
      actionLabel: "공결 신청 가이드 바로 열기",
      actionGuideId: "excused-absence"
    },
    {
      id: "n-2",
      campus: "공통",
      topic: "장학",
      pinned: true,
      badge: "접수중",
      title: "2027학년도 1학기 국가장학금 1차 및 교내 복지장학금(사랑의실천) 신청 안내",
      date: "2026.12.08",
      department: "학생지원팀(장학)",
      summary: "재학생은 원칙적으로 1차 신청 기간에 국가장학금을 신청해야 하며, 한양인 본인 명의 계좌 등록을 함께 마쳐야 교내장학 심사까지 연계됩니다.",
      bullets: [
        "신청 기간: 2026.11.24(화) ~ 2026.12.26(토) 18:00",
        "가구원 정보제공 동의 기한 내 미완료 시 지원구간 미산정",
        "한양인 내 학생 본인 명의 계좌 반드시 사전 점검"
      ],
      actionLabel: "장학금 신청 단계별 가이드 보기",
      actionGuideId: "scholarship-apply"
    },
    {
      id: "n-3",
      campus: "서울",
      topic: "학사",
      pinned: false,
      badge: "필수",
      title: "[서울] 2026-2학기 기말 강의평가 실시 및 성적 열람 일정 안내",
      date: "2026.12.07",
      department: "서울 학사팀",
      summary: "수강 중인 모든 교과목의 강의평가를 완료해야 기말 성적 공시 기간에 실시간 조회가 가능합니다.",
      bullets: [
        "강의평가 기간: 2026.12.07(월) ~ 2026.12.28(월)",
        "성적 열람 및 정정 기간: 2026.12.29(화) ~ 2027.01.04(월)",
        "평가 응답은 익명 처리되며 교수자에게는 통계 요약만 제공"
      ],
      actionLabel: "성적 조회 · 강의평가 가이드 열기",
      actionGuideId: "grade-lookup"
    },
    {
      id: "n-4",
      campus: "ERICA",
      topic: "학사",
      pinned: false,
      badge: "신규",
      title: "[ERICA] 2027학년도 소프트웨어융합대학 ICT융합학부 이수체계도 개편 안내",
      date: "2026.12.06",
      department: "ERICA 교무처",
      summary: "디자인·미디어·컬처테크놀로지 트랙별 권장 선수과목과 AI서비스경험설계 과목 연계 기준이 새롭게 업데이트되었습니다.",
      bullets: [
        "HCI이론및실습 수강 전 인터랙션디자인·사용자조사방법론 선수 권장",
        "캡스톤프로젝트 연계 트랙 표기 직관화",
        "아래 학과 커리큘럼 탐색기에서 선수·후수 관계를 바로 확인 가능"
      ],
      actionLabel: "ICT융합학부 커리큘럼 바로 보기",
      actionDeptId: "ict"
    },
    {
      id: "n-5",
      campus: "서울",
      topic: "취업",
      pinned: false,
      badge: "모집",
      title: "[서울] 동계방학 UX/UI 프로덕트 디자이너 · 프론트엔드 현직자 멘토링 모집",
      date: "2026.12.05",
      department: "커리어개발센터",
      summary: "IT 플랫폼 현직 동문과 함께 포트폴리오 리뷰, 사용성 평가 케이스 정리, 모의 면접을 진행하는 소그룹 멘토링입니다.",
      bullets: [
        "모집 대상: 전공 무관 재학생 및 졸업유예생 40명",
        "활동 혜택: HY-LU 비교과 마일리지 적립 및 이수증 발급"
      ],
      actionLabel: "진로 · 취업 메뉴로 이동",
      actionCategory: "career"
    },
    {
      id: "n-6",
      campus: "ERICA",
      topic: "행사·비교과",
      pinned: false,
      badge: "마일리지",
      title: "[ERICA] 2026 겨울 HY-LU AI 프로토타이핑 해커톤 참가팀 모집",
      date: "2026.12.04",
      department: "IC-PBL교수학습센터",
      summary: "캠퍼스 생활 불편 문제를 발굴해 48시간 동안 인터랙티브 웹·앱 프로토타입으로 해결하는 융합 해커톤입니다.",
      bullets: [
        "팀 구성: 3~4인 (타 단과대 연합 팀 가산점)",
        "우수팀 총장상·학장상 및 비교과 마일리지 지급"
      ],
      actionLabel: "진로 · 취업 메뉴로 이동",
      actionCategory: "career"
    },
    {
      id: "n-7",
      campus: "공통",
      topic: "학사",
      pinned: false,
      badge: "예고",
      title: "2027학년도 1학기 일반휴학 · 복학(일반/제대) 신청 사전 일정 안내",
      date: "2026.12.02",
      department: "학사팀",
      summary: "복학 예정자는 정규 수강신청 전에 반드시 복학 승인을 완료해야 하며, 제대복학자는 전역증을 사전에 PDF로 준비해 주세요.",
      bullets: [
        "1차 집중 신청 기간: 2027.01.25(월) ~ 2027.02.05(금)",
        "군입대 휴학은 입영일 14일 전부터 수시 신청 가능"
      ],
      actionLabel: "휴·복학 신청 가이드 바로 열기",
      actionGuideId: "leave-return"
    },
    {
      id: "n-8",
      campus: "서울",
      topic: "행사·비교과",
      pinned: false,
      badge: "안내",
      title: "[서울] 기말고사 기간 백남학술정보관 열람실 24시간 연장 개방 및 간식 행사",
      date: "2026.12.01",
      department: "백남학술정보관",
      summary: "시험 기간 동안 제1~3열람실이 24시간 운영되며 모바일 학생증 좌석 배정 후 3시간 단위 연장이 가능합니다.",
      bullets: [
        "연장 기간: 2026.12.09(수) ~ 2026.12.22(화)",
        "하냥이 포토존 및 응원 간식 배부: 12.14(월) 18:00 로비"
      ],
      actionLabel: "증명서 · 학생증 메뉴 확인",
      actionGuideId: "certificate-issue"
    }
  ];

  const CALENDAR = [
    { date: "12.07 ~ 12.28", label: "기말 강의평가 기간", status: "진행중", menuId: "grade-lookup" },
    { date: "12.14 ~ 12.21", label: "2026-2학기 기말고사", status: "D-3", menuId: "excused-absence" },
    { date: "~ 12.26", label: "2027-1 국가장학금 1차 마감", status: "접수중", menuId: "scholarship-apply" },
    { date: "12.29 ~ 01.04", label: "성적 열람 및 정정 기간", status: "예정", menuId: "grade-lookup" },
    { date: "01.25 ~ 02.05", label: "2027-1 휴·복학 신청", status: "예정", menuId: "leave-return" }
  ];

  HYPortal.data.NOTICES = NOTICES;
  HYPortal.data.CALENDAR = CALENDAR;
})(window);
