/**
 * 신입생을 위한 '홈페이지 사용설명서 (이용 안내)' 및 FAQ 전용 뷰
 * - 하냥이 절제 배치 구역 ②/3
 * - 4개 핵심 기능 탭(공결 신청 방법 기본 선택 + 신입생 추천 뱃지) & FAQ 탭
 * - 각 설명서: 이용 목적 요약, Step 1~3 절차, 실제 화면 가이드 예시 박스, '지금 바로 신청/이동하기' CTA
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.views = App.views || {};

  function renderManual(container, ctx, initialTab) {
    const { escapeHtml } = App.utils;
    const { MANUAL_GUIDES, FAQS } = App.data;
    const hanyangi = App.components.hanyangi;

    let activeTab = initialTab || "excused-absence";
    const validIds = [...MANUAL_GUIDES.map((g) => g.id), "faq"];
    if (!validIds.includes(activeTab)) activeTab = "excused-absence";

    function paint() {
      const guide = MANUAL_GUIDES.find((g) => g.id === activeTab);

      const contentHtml =
        activeTab === "faq"
          ? `
            <div class="card manual-body-card">
              <div class="manual-section-head">
                <h2>자주 묻는 질문 (FAQ)</h2>
                <p>신입생과 재학생이 포털 이용 중 가장 자주 묻는 질문 5가지를 모았습니다.</p>
              </div>
              <div class="faq-list">
                ${FAQS.map(
                  (f, idx) => `
                  <details class="faq-item" ${idx === 0 ? "open" : ""}>
                    <summary><span>Q.</span> ${escapeHtml(f.q)}</summary>
                    <p>${escapeHtml(f.a)}</p>
                  </details>
                `
                ).join("")}
              </div>
            </div>
          `
          : `
            <div class="card manual-body-card">
              <div class="manual-section-head">
                <div class="manual-title-row">
                  <h2>${escapeHtml(guide.title)}</h2>
                  ${guide.recommended ? `<span class="rec-badge">신입생 추천</span>` : ""}
                </div>
                <p class="manual-meta">${escapeHtml(guide.meta)}</p>
              </div>

              <!-- 1. 이용 목적 한 줄 요약 -->
              <div class="purpose-box">
                <span class="purpose-label">이용 목적</span>
                <p>${escapeHtml(guide.purpose)}</p>
              </div>

              <!-- 2. 단계별 진행 절차 (Step 1 -> Step 2 -> Step 3) -->
              <div class="manual-block">
                <h3>단계별 진행 절차</h3>
                <ol class="step-list">
                  ${guide.steps
                    .map(
                      (s) => `
                      <li class="step-card">
                        <span class="step-pill">${escapeHtml(s.step)}</span>
                        <div>
                          <strong>${escapeHtml(s.title)}</strong>
                          <p>${escapeHtml(s.desc)}</p>
                        </div>
                      </li>
                    `
                    )
                    .join("")}
                </ol>
              </div>

              <!-- 3. 실제 화면 가이드 예시 박스 (와이어프레임/캡처 교체 슬롯) -->
              <div class="manual-block">
                <h3>실제 화면 가이드 예시</h3>
                <div class="wireframe-box">
                  <div class="wireframe-bar">
                    <span class="wf-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="wf-url">portal.hanyang.ac.kr · ${escapeHtml(guide.wireframe.screenTitle)}</span>
                  </div>
                  <div class="wireframe-body">
                    ${guide.wireframe.callouts
                      .map(
                        (c) => `
                        <div class="wf-row">
                          <span class="wf-num">${escapeHtml(c.num)}</span>
                          <div class="wf-col">
                            <strong>${escapeHtml(c.label)}</strong>
                            <span>${escapeHtml(c.preview)}</span>
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                  <div class="wireframe-caption">${escapeHtml(guide.wireframe.caption)}</div>
                </div>
              </div>

              <!-- 4. 즉시 과업 실행 CTA -->
              <div class="manual-cta-bar">
                <button type="button" class="btn-outline" data-nav-route="home">← 메인으로 돌아가기</button>
                <button type="button" class="btn-primary btn-lg" data-nav-route="${escapeHtml(guide.ctaRoute)}">
                  ${escapeHtml(guide.ctaLabel)} →
                </button>
              </div>
            </div>
          `;

      container.innerHTML = `
        <div class="page-head-row">
          <div class="breadcrumb">
            <button type="button" class="crumb-link" data-nav-route="home">홈</button>
            <span>/</span>
            <span>이용 안내</span>
            <span>/</span>
            <strong>${activeTab === "faq" ? "자주 묻는 질문(FAQ)" : "홈페이지 사용설명서"}</strong>
          </div>
          <button type="button" class="btn-ghost-sm" data-nav-route="home">← 메인으로</button>
        </div>

        <!-- 하냥이 이용 안내 배너 (절제 배치 구역 ②/3) -->
        <section class="manual-hero">
          ${hanyangi.render({ size: 68, mood: "guide" })}
          <div>
            <h1>한양인 홈페이지 사용설명서</h1>
            <p>처음 이용하는 학사 기능도 헤매지 않도록 목적과 순서를 3단계로 정리했습니다. 확인 후 바로 이동해 신청할 수 있습니다.</p>
          </div>
        </section>

        <!-- 기능별 탭 -->
        <div class="manual-tabs" role="tablist" aria-label="사용설명서 항목">
          ${MANUAL_GUIDES.map(
            (g) => `
            <button
              type="button"
              role="tab"
              aria-selected="${activeTab === g.id}"
              class="manual-tab-btn ${activeTab === g.id ? "active" : ""}"
              data-manual-tab="${escapeHtml(g.id)}"
            >
              <span>${escapeHtml(g.tabLabel)}</span>
              ${g.recommended ? `<em class="tab-rec">추천</em>` : ""}
            </button>
          `
          ).join("")}
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === "faq"}"
            class="manual-tab-btn ${activeTab === "faq" ? "active" : ""}"
            data-manual-tab="faq"
          >
            <span>자주 묻는 질문 (FAQ)</span>
          </button>
        </div>

        ${contentHtml}
      `;

      container.querySelectorAll("[data-manual-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.manualTab;
          paint();
        });
      });
    }

    paint();
  }

  App.views.renderManual = renderManual;
})(window);
