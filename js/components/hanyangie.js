/**
 * 한양대 마스코트 '하냥이' 스타일 오리지널 일러스트 SVG 및 플로팅 가이드 위젯
 * - 호감도와 만족도(Aesthetic-Usability)를 높이되,
 *   장식 일러스트와 실제 조작 가능한 도우미 버튼의 지각된 어포던스를 명확히 구분
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.components = HYPortal.components || {};

  let svgSeq = 0;

  function renderMascotSvg(size, mood) {
    const px = size || 84;
    const uid = ++svgSeq;
    const isHappy = mood === "happy";
    const isGuide = mood === "guide";

    const eyes = isHappy
      ? `
        <path d="M40 53 Q44 48 48 53" stroke="#231815" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M62 53 Q66 48 70 53" stroke="#231815" stroke-width="3" fill="none" stroke-linecap="round"/>
      `
      : `
        <circle cx="44" cy="52" r="3.8" fill="#231815"/>
        <circle cx="45.2" cy="50.6" r="1.2" fill="#ffffff"/>
        <circle cx="66" cy="52" r="3.8" fill="#231815"/>
        <circle cx="67.2" cy="50.6" r="1.2" fill="#ffffff"/>
      `;

    const badge = isGuide
      ? `<g transform="translate(76, 14)">
           <circle cx="10" cy="10" r="10" fill="#0e4a84" stroke="#ffffff" stroke-width="2"/>
           <text x="10" y="14" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">?</text>
         </g>`
      : "";

    return `
      <svg width="${px}" height="${px}" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="hyManeGrad-${uid}" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#c97b2b"/>
            <stop offset="100%" stop-color="#9e5717"/>
          </radialGradient>
          <radialGradient id="hyFaceGrad-${uid}" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffd984"/>
            <stop offset="100%" stop-color="#f2b84b"/>
          </radialGradient>
        </defs>

        <!-- 갈기 (부드러운 스캘럽 실루엣) -->
        <g fill="url(#hyManeGrad-${uid})">
          <circle cx="55" cy="22" r="14"/>
          <circle cx="74" cy="27" r="14"/>
          <circle cx="86" cy="43" r="14"/>
          <circle cx="85" cy="62" r="14"/>
          <circle cx="72" cy="76" r="14"/>
          <circle cx="55" cy="80" r="14"/>
          <circle cx="38" cy="76" r="14"/>
          <circle cx="25" cy="62" r="14"/>
          <circle cx="24" cy="43" r="14"/>
          <circle cx="36" cy="27" r="14"/>
          <circle cx="55" cy="51" r="32"/>
        </g>

        <!-- 둥근 귀 -->
        <circle cx="32" cy="31" r="9.5" fill="#f2b84b" stroke="#9e5717" stroke-width="2"/>
        <circle cx="32" cy="31" r="4.8" fill="#ffe9b8"/>
        <circle cx="78" cy="31" r="9.5" fill="#f2b84b" stroke="#9e5717" stroke-width="2"/>
        <circle cx="78" cy="31" r="4.8" fill="#ffe9b8"/>

        <!-- 한양 블루 후드/머플러 -->
        <path d="M29 88 C33 74, 77 74, 81 88 L84 102 C72 107, 38 107, 26 102 Z" fill="#0e4a84"/>
        <path d="M35 78 C45 84, 65 84, 75 78 L77 87 C65 93, 45 93, 33 87 Z" fill="#1860a8"/>
        <rect x="61" y="84" width="11" height="16" rx="4" fill="#08325c"/>
        <text x="51" y="99" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" letter-spacing="0.4">HY</text>

        <!-- 얼굴 -->
        <circle cx="55" cy="53" r="26.5" fill="url(#hyFaceGrad-${uid})"/>

        <!-- 볼터치 -->
        <ellipse cx="36.5" cy="59" rx="5" ry="3.2" fill="#f27d72" opacity="0.48"/>
        <ellipse cx="73.5" cy="59" rx="5" ry="3.2" fill="#f27d72" opacity="0.48"/>

        <!-- 눈 -->
        ${eyes}

        <!-- 코와 입(주둥이) -->
        <ellipse cx="55" cy="61.5" rx="9.5" ry="6.8" fill="#fff5df"/>
        <path d="M51 58.2 C51 56.6, 59 56.6, 59 58.2 C59 60.2, 55 62.2, 55 62.2 C55 62.2, 51 60.2, 51 58.2 Z" fill="#3a2314"/>
        <path d="M55 62.2 L55 64.5 M55 64.5 Q51.5 67.2 48.8 64.6 M55 64.5 Q58.5 67.2 61.2 64.6" stroke="#3a2314" stroke-width="2" fill="none" stroke-linecap="round"/>

        <!-- 작은 수염 -->
        <path d="M27 57 L34 58 M27 62 L34 61.5 M83 57 L76 58 M83 62 L76 61.5" stroke="#9e5717" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>

        ${badge}
      </svg>
    `;
  }

  function initWidget(callbacks) {
    const heroSlot = document.getElementById("hero-hanyangie-avatar");
    const fabAvatar = document.getElementById("hanyangie-fab-avatar");
    const panelAvatar = document.getElementById("hanyangie-panel-avatar");
    const fabBtn = document.getElementById("hanyangie-fab");
    const panel = document.getElementById("hanyangie-panel");
    const closeBtn = document.getElementById("hanyangie-close");
    const bubble = document.getElementById("hero-hanyangie-speech");

    if (heroSlot) heroSlot.innerHTML = renderMascotSvg(76, "happy");
    if (fabAvatar) fabAvatar.innerHTML = renderMascotSvg(40, "wave");
    if (panelAvatar) panelAvatar.innerHTML = renderMascotSvg(54, "guide");

    function setOpen(open) {
      if (!panel || !fabBtn) return;
      panel.hidden = !open;
      fabBtn.setAttribute("aria-expanded", String(open));
    }

    if (fabBtn) {
      fabBtn.addEventListener("click", () => setOpen(panel.hidden));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }

    if (panel) {
      panel.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-helper-action]");
        if (!btn) return;
        const action = btn.dataset.helperAction;
        const target = btn.dataset.helperTarget;
        setOpen(false);
        if (callbacks && callbacks.onHelperAction) {
          callbacks.onHelperAction(action, target);
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel && !panel.hidden) {
        setOpen(false);
      }
    });

    function updateSpeech(mode) {
      if (!bubble) return;
      if (mode === "quick") {
        bubble.innerHTML =
          "<strong>빠른 실행 모드</strong>예요! 불필요한 설명을 줄여 자주 쓰는 기능을 바로 열 수 있어요.";
      } else {
        bubble.innerHTML =
          "안녕! <strong>초보자 가이드 모드</strong>에서는 공결·장학·휴학 절차를 단계별로 함께 확인해 드려요.";
      }
    }

    return { renderMascotSvg, setOpen, updateSpeech };
  }

  HYPortal.components.hanyangie = {
    renderMascotSvg,
    initWidget
  };
})(window);
