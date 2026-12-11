/**
 * 우측 슬라이드 가이드 / 빠른 실행 드로어 컴포넌트
 * - 초보자 가이드 모드: 누가·언제·준비물·처리기간 + 단계별 스텝퍼 + 체크리스트 + 모의 신청
 * - 빠른 실행 모드: 설명을 최소화한 단축 입력 폼 및 즉시 실행 패널
 * - 모의 제출 즉시 진행 상태 스텝퍼(시스템 상태의 가시성)를 표시하고 대시보드에 저장
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.components = HYPortal.components || {};

  function initGuideDrawer(callbacks) {
    const { escapeHtml } = HYPortal.utils;
    const mascot = HYPortal.components.hanyangie;

    const backdrop = document.getElementById("guide-drawer-backdrop");
    const body = document.getElementById("drawer-body");
    const titleEl = document.getElementById("drawer-title");
    const badgesEl = document.getElementById("drawer-badges");
    const closeBtn = document.getElementById("drawer-close");
    const modeSwitchEl = document.getElementById("drawer-mode-switch");
    const favBtn = document.getElementById("drawer-fav-btn");

    const drawerState = {
      menuId: null,
      viewMode: "guide", // 'guide' | 'quick'
      stepIndex: 0,
      checkedKeys: new Set(),
      attachedFile: null,
      justSubmitted: null
    };

    function getMenu(menuId) {
      return HYPortal.data.MENUS.find((m) => m.id === menuId) || null;
    }

    function getGuide(menuId) {
      return HYPortal.data.GUIDES[menuId] || null;
    }

    function renderForm(guide, prefix) {
      if (!guide || !guide.quickForm) {
        return `
          <div class="sim-card sim-link-only">
            <p>이 메뉴는 조회/외부 연동 업무입니다. 공식 한양인 포털에서 통합 로그인(SSO) 후 바로 이용할 수 있습니다.</p>
            <a href="https://portal.hanyang.ac.kr/port.do" target="_blank" rel="noopener noreferrer" class="btn-primary">
              공식 한양인에서 바로 열기 ↗
            </a>
          </div>
        `;
      }

      const fieldsHtml = guide.quickForm.fields
        .map((f) => {
          const inputId = `${prefix}-${f.id}`;
          if (f.type === "select") {
            return `
              <label class="form-field" for="${inputId}">
                <span>${escapeHtml(f.label)}</span>
                <select id="${inputId}" name="${escapeHtml(f.id)}">
                  ${f.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}
                </select>
              </label>
            `;
          }
          return `
            <label class="form-field" for="${inputId}">
              <span>${escapeHtml(f.label)}</span>
              <input
                id="${inputId}"
                name="${escapeHtml(f.id)}"
                type="${escapeHtml(f.type)}"
                value="${escapeHtml(f.defaultValue || "")}"
                placeholder="${escapeHtml(f.placeholder || "")}"
              />
            </label>
          `;
        })
        .join("");

      const fileHtml = guide.quickForm.sampleFileName
        ? `
          <div class="form-field">
            <span>증빙서류 첨부 (시연용 샘플 지원)</span>
            <div class="file-attach-row">
              <button type="button" class="btn-outline-sm" data-attach-sample="${escapeHtml(guide.quickForm.sampleFileName)}">
                ${drawerState.attachedFile ? "✓ 서류 첨부됨 (다시 선택)" : "+ 샘플 증빙서류 첨부"}
              </button>
              <span class="file-name-pill ${drawerState.attachedFile ? "attached" : ""}">
                ${escapeHtml(drawerState.attachedFile || "첨부된 파일 없음")}
              </span>
            </div>
          </div>
        `
        : "";

      return `
        <form class="sim-card" id="guide-sim-form">
          <div class="sim-card-head">
            <strong>모의 온라인 접수 체험</strong>
            <span class="static-tag">실제 전송되지 않는 시연용</span>
          </div>
          ${fieldsHtml}
          ${fileHtml}
          <button type="submit" class="btn-primary btn-full">${escapeHtml(guide.quickForm.submitLabel)}</button>
        </form>
      `;
    }

    function renderSubmittedView(sub) {
      const stagesHtml = sub.stages
        .map((st, idx) => {
          const cls = idx < sub.currentStage ? "done" : idx === sub.currentStage ? "current" : "todo";
          return `
            <li class="status-step ${cls}">
              <span class="status-dot">${idx < sub.currentStage ? "✓" : idx + 1}</span>
              <span class="status-label">${escapeHtml(st)}</span>
            </li>
          `;
        })
        .join("");

      return `
        <div class="submitted-panel">
          <div class="submitted-top">
            ${mascot.renderMascotSvg(64, "happy")}
            <div>
              <span class="submitted-badge">접수 번호 ${escapeHtml(sub.id)}</span>
              <h3>모의 신청이 정상 접수되었습니다!</h3>
              <p>${escapeHtml(sub.summary)}</p>
              ${sub.fileName ? `<small>첨부 파일: ${escapeHtml(sub.fileName)}</small>` : ""}
            </div>
          </div>

          <div class="status-card">
            <div class="status-card-head">
              <strong>실시간 처리 상태 (시스템 상태의 가시성)</strong>
              <span class="status-current-pill">${escapeHtml(sub.stages[sub.currentStage])}</span>
            </div>
            <ol class="status-stepper">${stagesHtml}</ol>
            <div class="status-actions">
              ${
                sub.currentStage < sub.stages.length - 1
                  ? `<button type="button" class="btn-primary" data-sim-advance="${escapeHtml(sub.id)}">다음 처리 단계 시뮬레이션 →</button>`
                  : `<span class="status-complete-msg">✓ 모든 처리가 완료되어 출결/학사 정보에 반영되었습니다.</span>`
              }
              <button type="button" class="btn-outline-sm" data-reset-sim>새로 체험하기</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderBeginnerGuide(guide, menu) {
      const steps = guide.steps;
      const current = steps[drawerState.stepIndex];
      const progressPct = Math.round(((drawerState.stepIndex + 1) / steps.length) * 100);

      const stepperHtml = steps
        .map((s, idx) => {
          const cls =
            idx < drawerState.stepIndex ? "done" : idx === drawerState.stepIndex ? "active" : "";
          return `
            <button type="button" class="guide-step-tab ${cls}" data-step-index="${idx}">
              <span class="step-num">${idx < drawerState.stepIndex ? "✓" : idx + 1}</span>
              <span class="step-txt">${escapeHtml(s.title)}</span>
            </button>
          `;
        })
        .join("");

      const checklistHtml = (current.checklist || [])
        .map((item, cIdx) => {
          const key = `${guide.id}-${drawerState.stepIndex}-${cIdx}`;
          const checked = drawerState.checkedKeys.has(key);
          return `
            <label class="check-row ${checked ? "checked" : ""}">
              <input type="checkbox" data-check-key="${escapeHtml(key)}" ${checked ? "checked" : ""} />
              <span>${escapeHtml(item)}</span>
            </label>
          `;
        })
        .join("");

      return `
        <div class="drawer-mascot-tip">
          ${mascot.renderMascotSvg(54, "guide")}
          <p><strong>하냥이 한마디:</strong> ${escapeHtml(guide.hanyangieTip)}</p>
        </div>

        <div class="overview-grid">
          <div class="ov-item"><span>누가 신청하나요?</span><p>${escapeHtml(guide.overview.who)}</p></div>
          <div class="ov-item"><span>언제 신청하나요?</span><p>${escapeHtml(guide.overview.when)}</p></div>
          <div class="ov-item"><span>무엇이 필요한가요?</span><p>${escapeHtml(guide.overview.prep)}</p></div>
          <div class="ov-item"><span>예상 처리 기간</span><p>${escapeHtml(guide.overview.eta)}</p></div>
        </div>

        <div class="stepper-wrap">
          <div class="stepper-header">
            <strong>단계별 진행 안내</strong>
            <span class="stepper-pct">${drawerState.stepIndex + 1} / ${steps.length}단계 (${progressPct}%)</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width: ${progressPct}%"></div>
          </div>
          <div class="guide-step-tabs">${stepperHtml}</div>
        </div>

        <div class="step-detail-card">
          <span class="static-tag accent">${escapeHtml(current.tag)}</span>
          <h3>${escapeHtml(current.title)}</h3>
          <p class="step-summary">${escapeHtml(current.summary)}</p>
          <ul class="step-bullets">
            ${current.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>

          ${checklistHtml ? `<div class="checklist-box"><strong>확인 체크리스트</strong>${checklistHtml}</div>` : ""}
          ${current.hasSimulator ? renderForm(guide, "guide") : ""}

          <div class="step-nav-row">
            <button type="button" class="btn-outline" data-step-prev ${drawerState.stepIndex === 0 ? "disabled" : ""}>
              ← 이전 단계
            </button>
            ${
              drawerState.stepIndex < steps.length - 1
                ? `<button type="button" class="btn-primary" data-step-next>다음 단계로 →</button>`
                : `<a href="https://portal.hanyang.ac.kr/port.do" target="_blank" rel="noopener noreferrer" class="btn-primary">공식 한양인으로 이동 ↗</a>`
            }
          </div>
        </div>

        ${renderRelatedSection(menu)}
      `;
    }

    function renderQuickView(guide, menu) {
      return `
        <div class="quick-banner">
          <div>
            <strong>⚡ 빠른 실행 (단축 모드)</strong>
            <p>단계별 설명을 생략하고 핵심 정보와 즉시 접수 폼만 표시합니다.</p>
          </div>
          ${
            guide
              ? `<button type="button" class="btn-outline-sm" data-drawer-mode="guide">단계별 가이드 보기</button>`
              : ""
          }
        </div>

        <div class="quick-summary-strip">
          <span><strong>기존 경로:</strong> ${escapeHtml(menu.legacyPath)}</span>
          <span><strong>예상 소요:</strong> ${escapeHtml(menu.duration)}</span>
          <span><strong>핵심 요약:</strong> ${escapeHtml(menu.quickNote)}</span>
        </div>

        ${guide ? renderForm(guide, "quick") : renderGenericSummary(menu)}
        ${renderRelatedSection(menu)}
      `;
    }

    function renderGenericSummary(menu) {
      return `
        <div class="generic-menu-box">
          <p class="step-summary">${escapeHtml(menu.description)}</p>
          <div class="overview-grid">
            <div class="ov-item"><span>주요 대상</span><p>${escapeHtml(menu.targetAudience)}</p></div>
            <div class="ov-item"><span>예상 소요</span><p>${escapeHtml(menu.duration)}</p></div>
            <div class="ov-item"><span>기존 한양인 위치</span><p>${escapeHtml(menu.legacyPath)}</p></div>
            <div class="ov-item"><span>개선 포인트</span><p>${escapeHtml(menu.legacyPain)}</p></div>
          </div>
          <div class="sim-card sim-link-only">
            <p>프로토타입 메뉴 정리 화면입니다. 실제 조회·신청은 공식 한양인 포털과 연결됩니다.</p>
            <a href="https://portal.hanyang.ac.kr/port.do" target="_blank" rel="noopener noreferrer" class="btn-primary">
              공식 한양인 포털에서 열기 ↗
            </a>
          </div>
        </div>
      `;
    }

    function renderRelatedSection(menu) {
      const related = (menu.related || []).map(getMenu).filter(Boolean);
      if (!related.length) return "";
      return `
        <div class="drawer-related">
          <h4>함께 많이 찾는 연관 메뉴</h4>
          <div class="related-chips">
            ${related
              .map(
                (rm) =>
                  `<button type="button" class="rel-jump-btn" data-open-menu-inline="${escapeHtml(rm.id)}">${escapeHtml(rm.title)} →</button>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function render() {
      const menu = getMenu(drawerState.menuId);
      if (!menu) return;
      const guide = getGuide(menu.id);
      const cat = HYPortal.data.CATEGORIES.find((c) => c.id === menu.category);
      const isFav = callbacks.isFavorite(menu.id);

      badgesEl.innerHTML = `
        <span class="static-tag">${cat ? escapeHtml(cat.name) : ""}</span>
        <span class="action-badge" data-type="${escapeHtml(menu.action)}">${escapeHtml(menu.action)}</span>
        ${guide ? `<span class="guide-badge">단계별 가이드 지원</span>` : ""}
      `;
      titleEl.textContent = menu.title;
      favBtn.textContent = isFav ? "★ 바로가기 고정됨" : "☆ 바로가기 추가";
      favBtn.setAttribute("aria-pressed", String(isFav));

      if (guide) {
        modeSwitchEl.hidden = false;
        modeSwitchEl.querySelectorAll("[data-drawer-mode]").forEach((btn) => {
          const active = btn.dataset.drawerMode === drawerState.viewMode;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      } else {
        modeSwitchEl.hidden = true;
      }

      if (drawerState.justSubmitted) {
        body.innerHTML = renderSubmittedView(drawerState.justSubmitted);
      } else if (guide && drawerState.viewMode === "guide") {
        body.innerHTML = renderBeginnerGuide(guide, menu);
      } else if (drawerState.viewMode === "quick") {
        body.innerHTML = renderQuickView(guide, menu);
      } else {
        body.innerHTML = `${renderGenericSummary(menu)}${renderRelatedSection(menu)}`;
      }
    }

    function open(menuId, globalMode, initialStep) {
      const menu = getMenu(menuId);
      if (!menu) return;
      drawerState.menuId = menuId;
      drawerState.viewMode = globalMode === "quick" ? "quick" : "guide";
      drawerState.stepIndex = typeof initialStep === "number" ? initialStep : 0;
      drawerState.attachedFile = null;
      drawerState.justSubmitted = null;
      render();
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      backdrop.hidden = true;
      drawerState.menuId = null;
      document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    favBtn.addEventListener("click", () => {
      if (!drawerState.menuId) return;
      callbacks.onToggleFavorite(drawerState.menuId);
      render();
    });

    modeSwitchEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-drawer-mode]");
      if (!btn) return;
      drawerState.viewMode = btn.dataset.drawerMode;
      drawerState.justSubmitted = null;
      render();
    });

    body.addEventListener("click", (e) => {
      const modeBtn = e.target.closest("[data-drawer-mode]");
      if (modeBtn) {
        drawerState.viewMode = modeBtn.dataset.drawerMode;
        render();
        return;
      }

      const stepBtn = e.target.closest("[data-step-index]");
      if (stepBtn) {
        drawerState.stepIndex = Number(stepBtn.dataset.stepIndex);
        render();
        return;
      }

      if (e.target.closest("[data-step-prev]") && drawerState.stepIndex > 0) {
        drawerState.stepIndex--;
        render();
        return;
      }

      const guide = getGuide(drawerState.menuId);
      if (e.target.closest("[data-step-next]") && guide && drawerState.stepIndex < guide.steps.length - 1) {
        drawerState.stepIndex++;
        render();
        return;
      }

      const attachBtn = e.target.closest("[data-attach-sample]");
      if (attachBtn) {
        drawerState.attachedFile = attachBtn.dataset.attachSample;
        render();
        callbacks.onToast("샘플 증빙서류가 첨부되었습니다.");
        return;
      }

      const advBtn = e.target.closest("[data-sim-advance]");
      if (advBtn) {
        const updated = callbacks.onAdvanceSubmission(advBtn.dataset.simAdvance);
        if (updated) {
          drawerState.justSubmitted = updated;
          render();
        }
        return;
      }

      if (e.target.closest("[data-reset-sim]")) {
        drawerState.justSubmitted = null;
        drawerState.attachedFile = null;
        render();
        return;
      }

      const inlineMenu = e.target.closest("[data-open-menu-inline]");
      if (inlineMenu) {
        const target = getMenu(inlineMenu.dataset.openMenuInline);
        if (target && target.sectionJump) {
          close();
          callbacks.onJumpSection(target.sectionJump);
        } else {
          open(inlineMenu.dataset.openMenuInline, drawerState.viewMode, 0);
        }
      }
    });

    body.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-check-key]");
      if (!cb) return;
      const key = cb.dataset.checkKey;
      if (cb.checked) drawerState.checkedKeys.add(key);
      else drawerState.checkedKeys.delete(key);
      cb.closest(".check-row")?.classList.toggle("checked", cb.checked);
    });

    body.addEventListener("submit", (e) => {
      if (e.target.id !== "guide-sim-form") return;
      e.preventDefault();
      const guide = getGuide(drawerState.menuId);
      if (!guide) return;

      const fd = new FormData(e.target);
      const reason = fd.get("reason") || "";
      const course = fd.get("course") || "";
      const date = fd.get("date") ? ` (${fd.get("date")})` : "";
      const now = new Date();
      const stamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(
        now.getDate()
      ).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;

      const submission = {
        id: `SUB-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`,
        guideId: guide.id,
        title: guide.title,
        summary: `${reason}${course ? " · " + course : ""}${date}`,
        submittedAt: stamp,
        fileName: drawerState.attachedFile || (guide.quickForm.sampleFileName ? "미첨부 (추후 보완 가능)" : ""),
        stages: guide.statusStages.slice(),
        currentStage: guide.id === "certificate-issue" ? guide.statusStages.length - 1 : 0
      };

      callbacks.onCreateSubmission(submission);
      drawerState.justSubmitted = submission;
      render();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hidden) close();
    });

    return {
      open,
      close,
      isOpen: () => !backdrop.hidden
    };
  }

  HYPortal.components.guideDrawer = { initGuideDrawer };
})(window);
