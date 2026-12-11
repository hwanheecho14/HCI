/**
 * 발표 · 시연용 'HCI 개선 포인트 보기' 토글, 존 어노테이션 & Before/After 비교 모달
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.components = HYPortal.components || {};

  function initHciOverlay(callbacks) {
    const { escapeHtml } = HYPortal.utils;
    const points = HYPortal.data.HCI_POINTS;
    const rows = HYPortal.data.COMPARISON_ROWS;

    const toggleBtn = document.getElementById("hci-mode-toggle");
    const presenterBar = document.getElementById("presenter-bar");
    const closeBarBtn = document.getElementById("presenter-bar-close");
    const openTableBtn = document.getElementById("open-hci-table-btn");

    const modal = document.getElementById("hci-modal-backdrop");
    const modalTitle = document.getElementById("hci-modal-title");
    const modalBody = document.getElementById("hci-modal-body");
    const modalClose = document.getElementById("hci-modal-close");

    let active = false;

    function setActive(next) {
      active = Boolean(next);
      document.body.classList.toggle("hci-mode", active);
      if (toggleBtn) {
        toggleBtn.classList.toggle("active", active);
        toggleBtn.setAttribute("aria-pressed", String(active));
      }
      if (presenterBar) {
        presenterBar.hidden = !active;
      }
    }

    function openPointModal(pointId) {
      const p = points[pointId];
      if (!p) return;
      modalTitle.textContent = p.title;
      modalBody.innerHTML = `
        <div class="hci-theories">
          ${p.theories.map((t) => `<span class="theory-chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="ba-grid">
          <div class="ba-card before">
            <span class="ba-label">BEFORE · 기존 한양인 문제점</span>
            <p>${escapeHtml(p.before)}</p>
          </div>
          <div class="ba-card after">
            <span class="ba-label">AFTER · 본 프로토타입 개선</span>
            <p>${escapeHtml(p.after)}</p>
          </div>
        </div>
        <div class="demo-tip-box">
          <strong>발표 시연 팁:</strong> ${escapeHtml(p.demoTip)}
        </div>
      `;
      modal.hidden = false;
      modalClose.focus();
    }

    function openComparisonTable() {
      modalTitle.textContent = "기존 포털(Before) vs 개선 프로토타입(After) 핵심 비교";
      modalBody.innerHTML = `
        <p class="hci-table-intro">
          한양대학교 홈페이지 및 한양인(HY-in)의 주요 사용성 문제를 HCI 핵심 이론에 근거하여 재설계한 요약표입니다.
        </p>
        <div class="hci-table-scroll">
          <table class="hci-table">
            <thead>
              <tr>
                <th>영역</th>
                <th>적용 HCI 이론</th>
                <th>기존 문제점 (Before)</th>
                <th>개선 내용 (After)</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.area)}</strong></td>
                    <td><span class="theory-inline">${escapeHtml(r.theory)}</span></td>
                    <td class="col-before">${escapeHtml(r.before)}</td>
                    <td class="col-after">${escapeHtml(r.after)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
      modal.hidden = false;
      modalClose.focus();
    }

    function closeModal() {
      modal.hidden = true;
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => setActive(!active));
    }
    if (closeBarBtn) {
      closeBarBtn.addEventListener("click", () => setActive(false));
    }
    if (openTableBtn) {
      openTableBtn.addEventListener("click", openComparisonTable);
    }

    document.addEventListener("click", (e) => {
      const pin = e.target.closest("[data-hci-pin]");
      if (pin) {
        e.stopPropagation();
        openPointModal(pin.dataset.hciPin);
        return;
      }

      const demoBtn = e.target.closest("[data-demo-scenario]");
      if (demoBtn && callbacks && callbacks.onRunScenario) {
        callbacks.onRunScenario(demoBtn.dataset.demoScenario);
      }
    });

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    return { setActive, openComparisonTable, openPointModal };
  }

  HYPortal.components.hciOverlay = { initHciOverlay };
})(window);
