/**
 * 메인 애플리케이션 진입점 (상태 관리 및 컴포넌트 조율)
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});

  const KEYS = {
    mode: "hyin_hci_user_mode_v2",
    fontSize: "hyin_redesign_fontsize_v1",
    favorites: "hyin_hci_favorites_v2",
    recent: "hyin_hci_recent_v2",
    submissions: "hyin_hci_submissions_v2"
  };

  function boot() {
    const { CATEGORIES, MENUS, DEFAULT_FAVORITES, NOTICES, CALENDAR, INITIAL_SUBMISSIONS } = HYPortal.data;
    const { escapeHtml, highlightText, loadStorage, saveStorage, searchMenus, searchUnified, icon } = HYPortal.utils;

    const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));
    const menuMap = new Map(MENUS.map((m) => [m.id, m]));

    const state = {
      mode: loadStorage(KEYS.mode, "guide"), // 'guide' | 'quick'
      fontSize: loadStorage(KEYS.fontSize, "large"), // 'normal' | 'large' | 'xlarge'
      query: "",
      category: "all",
      actionFilter: "all",
      noticeCampus: "전체",
      noticeTopic: "전체",
      favorites: loadStorage(KEYS.favorites, DEFAULT_FAVORITES),
      recent: loadStorage(KEYS.recent, []),
      submissions: loadStorage(KEYS.submissions, INITIAL_SUBMISSIONS),
      dropdownOpen: false,
      activeDropdownIndex: -1
    };

    const el = {
      brandReset: document.getElementById("brand-reset"),
      searchInput: document.getElementById("global-search-input"),
      searchClear: document.getElementById("global-search-clear"),
      searchDropdown: document.getElementById("search-dropdown"),
      searchBoxWrap: document.getElementById("search-box-wrap"),
      recentRow: document.getElementById("recent-search-row"),
      recentList: document.getElementById("recent-search-list"),
      recentClear: document.getElementById("recent-search-clear"),
      shortcutsGrid: document.getElementById("shortcuts-grid"),
      shortcutsSubtitle: document.getElementById("shortcuts-subtitle"),
      favCountPill: document.getElementById("fav-count-pill"),
      statusList: document.getElementById("submission-status-list"),
      statusCountPill: document.getElementById("status-count-pill"),
      categoryTabs: document.getElementById("category-tabs"),
      actionFilters: document.getElementById("action-filters"),
      menuResultCount: document.getElementById("menu-result-count"),
      menuResetBtn: document.getElementById("menu-reset-btn"),
      menuBoard: document.getElementById("menu-board"),
      menuEmpty: document.getElementById("menu-empty"),
      menuEmptyText: document.getElementById("menu-empty-text"),
      menuEmptyReset: document.getElementById("menu-empty-reset"),
      campusFilters: document.getElementById("notice-campus-filters"),
      topicFilters: document.getElementById("notice-topic-filters"),
      noticeList: document.getElementById("notice-list"),
      noticeCount: document.getElementById("notice-count"),
      calendarList: document.getElementById("calendar-list"),
      noticeModal: document.getElementById("notice-modal-backdrop"),
      noticeModalClose: document.getElementById("notice-modal-close"),
      noticeModalBadges: document.getElementById("notice-modal-badges"),
      noticeModalTitle: document.getElementById("notice-modal-title"),
      noticeModalBody: document.getElementById("notice-modal-body"),
      noticeModalFooter: document.getElementById("notice-modal-footer"),
      toast: document.getElementById("toast")
    };

    let toastTimer = null;
    function showToast(msg) {
      if (!el.toast) return;
      el.toast.textContent = msg;
      el.toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.toast.hidden = true;
      }, 2400);
    }

    function scrollToSection(id) {
      const node = document.getElementById(id);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function addRecent(term) {
      const clean = (term || "").trim();
      if (clean.length < 2) return;
      state.recent = [clean, ...state.recent.filter((t) => t !== clean)].slice(0, 6);
      saveStorage(KEYS.recent, state.recent);
      renderRecentRow();
    }

    function toggleFavorite(menuId) {
      const exists = state.favorites.includes(menuId);
      state.favorites = exists
        ? state.favorites.filter((id) => id !== menuId)
        : [menuId, ...state.favorites];
      saveStorage(KEYS.favorites, state.favorites);
      renderShortcuts();
      renderMenuBoard();
      showToast(exists ? "자주 찾는 바로가기에서 해제했습니다." : "자주 찾는 바로가기에 고정했습니다.");
    }

    function openMenuTarget(menuId, overrideMode) {
      const menu = menuMap.get(menuId);
      if (!menu) return;
      if (menu.sectionJump) {
        scrollToSection(menu.sectionJump);
        return;
      }
      guideDrawer.open(menu.id, overrideMode || state.mode, 0);
    }

    // 하위 컴포넌트 초기화
    const curriculumView = HYPortal.components.curriculumView.initCurriculumView({
      onToast: showToast
    });

    const guideDrawer = HYPortal.components.guideDrawer.initGuideDrawer({
      isFavorite: (id) => state.favorites.includes(id),
      onToggleFavorite: toggleFavorite,
      onJumpSection: scrollToSection,
      onToast: showToast,
      onCreateSubmission: (sub) => {
        state.submissions = [sub, ...state.submissions].slice(0, 5);
        saveStorage(KEYS.submissions, state.submissions);
        renderSubmissions();
        showToast(`'${sub.title}' 모의 신청이 접수되었습니다.`);
      },
      onAdvanceSubmission: (subId) => {
        let updated = null;
        state.submissions = state.submissions.map((s) => {
          if (s.id === subId && s.currentStage < s.stages.length - 1) {
            updated = Object.assign({}, s, { currentStage: s.currentStage + 1 });
            return updated;
          }
          return s;
        });
        saveStorage(KEYS.submissions, state.submissions);
        renderSubmissions();
        if (updated) {
          showToast(`상태가 '${updated.stages[updated.currentStage]}'(으)로 업데이트되었습니다.`);
        }
        return updated;
      }
    });

    const hanyangie = HYPortal.components.hanyangie.initWidget({
      onHelperAction: (action, target) => {
        if (action === "guide") {
          guideDrawer.open(target, "guide", 0);
        } else if (action === "curriculum") {
          scrollToSection("curriculum-section");
          if (target) curriculumView.selectDepartment(target);
        } else if (action === "mode") {
          applyMode(target);
          showToast(
            target === "quick"
              ? "빠른 실행(단축) 모드로 전환했습니다."
              : "초보자 가이드 모드로 전환했습니다."
          );
        } else if (action === "hci") {
          hciOverlay.setActive(true);
          hciOverlay.openComparisonTable();
        }
      }
    });

    const hciOverlay = HYPortal.components.hciOverlay.initHciOverlay({
      onRunScenario: (scenario) => {
        if (scenario === "search") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          state.query = "공결";
          state.category = "all";
          el.searchInput.value = "공결";
          el.searchInput.focus();
          renderRecentRow();
          renderDropdown(true);
          renderCategoryTabs();
          renderMenuBoard();
          showToast("시연 ① '공결' 통합 검색 · 자동완성 활성");
        } else if (scenario === "guide") {
          closeDropdown();
          applyMode("guide");
          guideDrawer.open("excused-absence", "guide", 0);
          showToast("시연 ② 공결 신청 초보자 단계별 가이드");
        } else if (scenario === "curriculum") {
          closeDropdown();
          curriculumView.selectDepartment("cse", "ITE3068");
          scrollToSection("curriculum-section");
          showToast("시연 ③ 컴퓨터소프트웨어학부 '인간컴퓨터상호작용' 선수·후수 하이라이트");
        } else if (scenario === "mode") {
          closeDropdown();
          const nextMode = state.mode === "guide" ? "quick" : "guide";
          applyMode(nextMode);
          scrollToSection("shortcuts-section");
          showToast(
            nextMode === "quick"
              ? "시연 ④ 빠른 실행 모드로 전환됨 — 밀도와 클릭 화면을 비교해 보세요"
              : "시연 ④ 초보자 가이드 모드로 전환됨 — 설명·단계 배지를 비교해 보세요"
          );
        }
      }
    });

    // 모드 전환 (초보자 가이드 vs 빠른 실행)
    function applyMode(nextMode) {
      state.mode = nextMode === "quick" ? "quick" : "guide";
      saveStorage(KEYS.mode, state.mode);
      document.documentElement.setAttribute("data-user-mode", state.mode);

      document.querySelectorAll("[data-set-mode]").forEach((btn) => {
        const active = btn.dataset.setMode === state.mode;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      hanyangie.updateSpeech(state.mode);
      renderShortcuts();
      renderMenuBoard();
    }

    // 글자 크기 3단계 적용
    function applyFontSize(nextSize) {
      const valid = ["normal", "large", "xlarge"].includes(nextSize) ? nextSize : "large";
      state.fontSize = valid;
      saveStorage(KEYS.fontSize, valid);
      document.documentElement.setAttribute("data-font-size", valid);

      document.querySelectorAll("[data-font-btn]").forEach((btn) => {
        const active = btn.dataset.fontBtn === valid;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    // 최근 검색어 렌더링
    function renderRecentRow() {
      if (!state.recent.length) {
        el.recentRow.hidden = true;
        return;
      }
      el.recentRow.hidden = false;
      el.recentList.innerHTML = state.recent
        .map(
          (term) =>
            `<button type="button" class="recent-chip" data-pick-query="${escapeHtml(term)}">${escapeHtml(term)}</button>`
        )
        .join("");
    }

    // 실시간 자동완성 드롭다운
    function closeDropdown() {
      state.dropdownOpen = false;
      state.activeDropdownIndex = -1;
      el.searchDropdown.hidden = true;
      el.searchInput.setAttribute("aria-expanded", "false");
    }

    function renderDropdown(forceOpen) {
      const q = state.query.trim();
      el.searchClear.hidden = !state.query;

      if (!forceOpen && !state.dropdownOpen) return;

      if (!q) {
        const recommendations = [
          { q: "공결", note: "출석 인정 신청 · 4단계 가이드" },
          { q: "커리큘럼", note: "단과대/학과별 1~4학년 이수체계도" },
          { q: "장학", note: "국가·교내장학금 신청 및 계좌 등록" },
          { q: "휴학", note: "일반·군휴학 및 복학 절차 안내" },
          { q: "HCI", note: "인간컴퓨터상호작용 관련 교과 바로가기" }
        ];
        el.searchDropdown.innerHTML = `
          <div class="dd-section">
            <div class="dd-heading">추천 시연 검색어 · 초성 검색 지원 (예: ㄱㄱ, ㅋㄹㅋㄹ, ㅈㅎ)</div>
            ${recommendations
              .map(
                (r) => `
                <button type="button" class="dd-item" data-dd-query="${escapeHtml(r.q)}">
                  <span class="dd-icon">${icon("search")}</span>
                  <span class="dd-main">
                    <strong>${escapeHtml(r.q)}</strong>
                    <small>${escapeHtml(r.note)}</small>
                  </span>
                  <span class="dd-tag">검색</span>
                </button>
              `
              )
              .join("")}
          </div>
        `;
        state.dropdownOpen = true;
        state.activeDropdownIndex = -1;
        el.searchDropdown.hidden = false;
        el.searchInput.setAttribute("aria-expanded", "true");
        return;
      }

      const res = searchUnified(q);
      const total = res.menus.length + res.curriculum.length + res.notices.length;

      if (total === 0) {
        el.searchDropdown.innerHTML = `
          <div class="dd-empty">
            <strong>"${escapeHtml(q)}"</strong>에 일치하는 항목이 없습니다.
            <span>예: 공결, 커리큘럼, 장학, 휴학, 증명서, 컴공, ICT융합, ㄱㄱ</span>
          </div>
        `;
      } else {
        const sections = [];

        if (res.menus.length) {
          sections.push(`
            <div class="dd-section">
              <div class="dd-heading">행정 · 학사 메뉴 및 신청 가이드 (${res.menus.length})</div>
              ${res.menus
                .map((m) => {
                  const cat = categoryMap.get(m.category);
                  return `
                    <button type="button" class="dd-item" data-dd-menu="${escapeHtml(m.id)}">
                      <span class="dd-icon">${icon(cat ? cat.icon : "grid")}</span>
                      <span class="dd-main">
                        <strong>${highlightText(m.title, q)}</strong>
                        <small>${escapeHtml(cat ? cat.shortName : "")} · ${escapeHtml(m.quickNote)}</small>
                      </span>
                      <span class="dd-tag ${m.hasGuide ? "guide" : ""}">${m.hasGuide ? "단계 가이드" : escapeHtml(m.action)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `);
        }

        if (res.curriculum.length) {
          sections.push(`
            <div class="dd-section">
              <div class="dd-heading">학과 · 커리큘럼 (${res.curriculum.length})</div>
              ${res.curriculum
                .map((item) => {
                  const payload =
                    item.kind === "course"
                      ? `${item.dept.id}:${item.course.code}`
                      : `${item.dept.id}:`;
                  return `
                    <button type="button" class="dd-item" data-dd-curr="${escapeHtml(payload)}">
                      <span class="dd-icon">${icon("map")}</span>
                      <span class="dd-main">
                        <strong>${highlightText(item.title, q)}</strong>
                        <small>${escapeHtml(item.meta)}</small>
                      </span>
                      <span class="dd-tag curr">${item.kind === "course" ? "과목 보기" : "이수체계도"}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `);
        }

        if (res.notices.length) {
          sections.push(`
            <div class="dd-section">
              <div class="dd-heading">관련 공지사항 (${res.notices.length})</div>
              ${res.notices
                .map(
                  (n) => `
                  <button type="button" class="dd-item" data-dd-notice="${escapeHtml(n.id)}">
                    <span class="dd-icon">${icon("megaphone")}</span>
                    <span class="dd-main">
                      <strong>${highlightText(n.title, q)}</strong>
                      <small>${escapeHtml(n.campus)} · ${escapeHtml(n.topic)} · ${escapeHtml(n.date)}</small>
                    </span>
                    <span class="dd-tag">공지</span>
                  </button>
                `
                )
                .join("")}
            </div>
          `);
        }

        el.searchDropdown.innerHTML = sections.join("");
      }

      state.dropdownOpen = true;
      state.activeDropdownIndex = -1;
      el.searchDropdown.hidden = false;
      el.searchInput.setAttribute("aria-expanded", "true");
    }

    function updateDropdownHighlight() {
      const items = el.searchDropdown.querySelectorAll(".dd-item");
      items.forEach((item, idx) => {
        item.classList.toggle("is-active", idx === state.activeDropdownIndex);
      });
      if (items[state.activeDropdownIndex]) {
        items[state.activeDropdownIndex].scrollIntoView({ block: "nearest" });
      }
    }

    // 자주 찾는 바로가기 렌더링 (초보자 가이드 vs 빠른 실행 모드 차별화)
    function renderShortcuts() {
      const favMenus = state.favorites.map((id) => menuMap.get(id)).filter(Boolean);
      const isQuick = state.mode === "quick";
      el.favCountPill.textContent = String(favMenus.length);
      el.shortcutsGrid.classList.toggle("is-quick", isQuick);

      el.shortcutsSubtitle.textContent = isQuick
        ? "빠른 실행 모드: 자주 쓰는 기능을 밀도 높은 단축 타일과 키보드 단축키(Alt+숫자)로 바로 실행합니다."
        : "초보자 가이드 모드: '단계 가이드' 배지가 붙은 항목을 누르면 준비물과 순서를 차근차근 안내해 드립니다.";

      if (!favMenus.length) {
        el.shortcutsGrid.innerHTML = `<p class="empty-inline">고정된 바로가기가 없습니다. 아래 전체 메뉴 카드의 별(☆)을 눌러 추가해 보세요.</p>`;
        return;
      }

      el.shortcutsGrid.innerHTML = favMenus
        .map((m) => {
          const cat = categoryMap.get(m.category);
          if (isQuick) {
            return `
              <button type="button" class="shortcut-tile quick" data-open-menu="${escapeHtml(m.id)}">
                <span class="sc-icon">${icon(cat ? cat.icon : "grid")}</span>
                <span class="sc-quick-text">
                  <strong>${escapeHtml(m.shortLabel)}</strong>
                  <small>${escapeHtml(m.action)} · ${escapeHtml(m.duration)}</small>
                </span>
                ${m.shortcutKey ? `<kbd class="sc-kbd">${escapeHtml(m.shortcutKey)}</kbd>` : `<span class="sc-arrow" aria-hidden="true">→</span>`}
              </button>
            `;
          }
          return `
            <button type="button" class="shortcut-tile guide" data-open-menu="${escapeHtml(m.id)}">
              <div class="sc-top">
                <span class="sc-icon">${icon(cat ? cat.icon : "grid")}</span>
                ${m.hasGuide ? `<span class="guide-badge">단계 가이드</span>` : `<span class="action-badge" data-type="${escapeHtml(m.action)}">${escapeHtml(m.action)}</span>`}
              </div>
              <strong>${escapeHtml(m.shortLabel)}</strong>
              <p>${escapeHtml(m.quickNote)}</p>
              <span class="sc-foot">
                <span>${escapeHtml(m.duration)}</span>
                <span class="sc-arrow" aria-hidden="true">${m.hasGuide ? "안내 보기 →" : "바로 이동 →"}</span>
              </span>
            </button>
          `;
        })
        .join("");
    }

    // 내 신청 진행 현황 (시스템 상태의 가시성)
    function renderSubmissions() {
      el.statusCountPill.textContent = String(state.submissions.length);
      if (!state.submissions.length) {
        el.statusList.innerHTML = `<p class="empty-inline">진행 중인 신청 내역이 없습니다. '공결 신청'이나 '장학금 신청'에서 모의 접수를 체험해 보세요.</p>`;
        return;
      }

      el.statusList.innerHTML = state.submissions
        .map((sub) => {
          const isDone = sub.currentStage >= sub.stages.length - 1;
          const pct = Math.round(((sub.currentStage + 1) / sub.stages.length) * 100);
          return `
            <article class="tracker-item">
              <div class="tracker-head">
                <div>
                  <div class="badge-group">
                    <span class="static-tag">${escapeHtml(sub.id)}</span>
                    <span class="status-current-pill ${isDone ? "done" : ""}">${escapeHtml(sub.stages[sub.currentStage])}</span>
                  </div>
                  <h4>${escapeHtml(sub.title)}</h4>
                  <p>${escapeHtml(sub.summary)} · <time>${escapeHtml(sub.submittedAt)}</time></p>
                </div>
                <div class="tracker-actions">
                  ${
                    !isDone
                      ? `<button type="button" class="btn-outline-sm" data-advance-tracker="${escapeHtml(sub.id)}">다음 단계 시뮬레이션 →</button>`
                      : `<span class="done-check-text">✓ 처리 완료</span>`
                  }
                </div>
              </div>
              <ol class="mini-stepper" aria-label="진행률 ${pct}%">
                ${sub.stages
                  .map((st, idx) => {
                    const cls = idx < sub.currentStage ? "done" : idx === sub.currentStage ? "current" : "";
                    return `<li class="${cls}"><span>${escapeHtml(st)}</span></li>`;
                  })
                  .join("")}
              </ol>
            </article>
          `;
        })
        .join("");
    }

    // 5대 핵심 카테고리 탭
    function renderCategoryTabs() {
      const searched = searchMenus(state.query);
      const filteredByAction =
        state.actionFilter === "all"
          ? searched
          : searched.filter((m) => m.action === state.actionFilter);

      const counts = new Map();
      filteredByAction.forEach((m) => counts.set(m.category, (counts.get(m.category) || 0) + 1));

      const tabs = [
        {
          id: "all",
          name: "전체 보기",
          iconName: "grid",
          count: filteredByAction.length
        },
        ...CATEGORIES.map((c) => ({
          id: c.id,
          name: c.name,
          iconName: c.icon,
          count: counts.get(c.id) || 0
        }))
      ];

      el.categoryTabs.innerHTML = tabs
        .map((t) => {
          const active = state.category === t.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              class="cat-tab ${active ? "active" : ""}"
              data-category-tab="${escapeHtml(t.id)}"
            >
              <span class="cat-tab-icon">${icon(t.iconName)}</span>
              <span class="cat-tab-meta">
                <strong>${escapeHtml(t.name)}</strong>
                <small>${t.count}개</small>
              </span>
            </button>
          `;
        })
        .join("");
    }

    // 통합 메뉴 카드 보드
    function renderMenuCard(menu) {
      const isFav = state.favorites.includes(menu.id);
      const isQuick = state.mode === "quick";
      const q = state.query;

      return `
        <article
          class="menu-card ${isQuick ? "compact" : ""}"
          tabindex="0"
          role="button"
          data-open-menu="${escapeHtml(menu.id)}"
          aria-label="${escapeHtml(menu.title)} 열기"
        >
          <div class="menu-card-body">
            <div class="menu-card-top">
              <div class="badge-group">
                <span class="action-badge" data-type="${escapeHtml(menu.action)}">${escapeHtml(menu.action)}</span>
                ${menu.hasGuide ? `<span class="guide-badge">단계 가이드</span>` : ""}
              </div>
              <button
                type="button"
                class="fav-star-btn ${isFav ? "active" : ""}"
                data-toggle-fav="${escapeHtml(menu.id)}"
                aria-label="${isFav ? "바로가기 해제" : "바로가기 추가"}"
                aria-pressed="${isFav}"
                title="${isFav ? "바로가기 해제" : "바로가기 추가"}"
              >
                ${isFav ? "★" : "☆"}
              </button>
            </div>
            <h3 class="menu-card-title">${highlightText(menu.title, q)}</h3>
            <p class="menu-card-desc">${highlightText(isQuick ? menu.quickNote : menu.description, q)}</p>
          </div>
          <div class="menu-card-foot">
            <span class="legacy-hint" title="기존 위치: ${escapeHtml(menu.legacyPath)}">기존: ${escapeHtml(menu.legacyPath)}</span>
            <span class="card-cta" aria-hidden="true">${menu.sectionJump ? "바로 탐색 →" : isQuick ? "빠른 실행 →" : menu.hasGuide ? "가이드 →" : "상세 →"}</span>
          </div>
        </article>
      `;
    }

    function renderMenuBoard() {
      const q = state.query.trim();
      const searched = searchMenus(q);
      const filtered = searched.filter((m) => {
        if (state.category !== "all" && m.category !== state.category) return false;
        if (state.actionFilter !== "all" && m.action !== state.actionFilter) return false;
        return true;
      });

      const hasFilters = Boolean(q || state.category !== "all" || state.actionFilter !== "all");
      el.menuResetBtn.hidden = !hasFilters;

      if (q) {
        el.menuResultCount.textContent = `"${q}" 검색 결과 ${filtered.length}개 메뉴`;
      } else if (state.category !== "all") {
        const cat = categoryMap.get(state.category);
        el.menuResultCount.textContent = `${cat ? cat.name : ""} · ${filtered.length}개 메뉴`;
      } else {
        el.menuResultCount.textContent = `핵심 5개 카테고리 · 총 ${filtered.length}개 메뉴`;
      }

      // 검색어가 커리큘럼·과목과 매치될 경우 보드 최상단에 퀵 배너 노출
      let currShortcutHtml = "";
      if (q) {
        const uRes = searchUnified(q);
        if (uRes.curriculum.length) {
          currShortcutHtml = `
            <div class="search-curr-banner">
              <div>
                <strong>🗺️ "${escapeHtml(q)}" 관련 학과 · 커리큘럼도 ${uRes.curriculum.length}건 찾았어요</strong>
                <div class="search-curr-chips">
                  ${uRes.curriculum
                    .map((item) => {
                      const payload = item.kind === "course" ? `${item.dept.id}:${item.course.code}` : `${item.dept.id}:`;
                      return `<button type="button" class="rel-jump-btn" data-dd-curr="${escapeHtml(payload)}">${escapeHtml(item.title)} →</button>`;
                    })
                    .join("")}
                </div>
              </div>
            </div>
          `;
        }
      }

      if (!filtered.length && !currShortcutHtml) {
        el.menuBoard.innerHTML = "";
        el.menuEmpty.hidden = false;
        el.menuEmptyText.textContent = q
          ? `"${q}"에 해당하는 메뉴를 찾지 못했습니다. '공결', '커리큘럼', '장학', '휴학' 등으로 검색해 보세요.`
          : "선택한 유형 조건에 맞는 메뉴가 없습니다.";
        return;
      }

      el.menuEmpty.hidden = true;

      if (q) {
        el.menuBoard.innerHTML = `
          ${currShortcutHtml}
          ${
            filtered.length
              ? `
                <div class="menu-group">
                  <div class="menu-group-head">
                    <h3>관련도순 검색 결과</h3>
                    <span class="count-pill">${filtered.length}개</span>
                  </div>
                  <div class="menu-grid ${state.mode === "quick" ? "is-quick" : ""}">
                    ${filtered.map(renderMenuCard).join("")}
                  </div>
                </div>
              `
              : ""
          }
        `;
        return;
      }

      const cats = state.category === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === state.category);
      el.menuBoard.innerHTML = cats
        .map((cat) => {
          const items = filtered.filter((m) => m.category === cat.id);
          if (!items.length) return "";
          return `
            <div class="menu-group">
              <div class="menu-group-head">
                <div class="menu-group-title">
                  <span class="group-icon">${icon(cat.icon)}</span>
                  <div>
                    <h3>${escapeHtml(cat.name)}</h3>
                    <p>${escapeHtml(cat.summary)}</p>
                  </div>
                </div>
                <span class="count-pill">${items.length}개</span>
              </div>
              <div class="menu-grid ${state.mode === "quick" ? "is-quick" : ""}">
                ${items.map(renderMenuCard).join("")}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // 공지사항 & 학사일정 렌더링
    function renderNotices() {
      const list = NOTICES.filter((n) => {
        if (state.noticeCampus !== "전체" && n.campus !== state.noticeCampus && n.campus !== "공통") {
          return false;
        }
        if (state.noticeTopic !== "전체" && n.topic !== state.noticeTopic) {
          return false;
        }
        return true;
      });

      el.noticeCount.textContent = `${list.length}건`;

      if (!list.length) {
        el.noticeList.innerHTML = `<p class="empty-inline">선택한 캠퍼스·주제에 해당하는 공지가 없습니다.</p>`;
        return;
      }

      el.noticeList.innerHTML = list
        .map(
          (n) => `
          <button type="button" class="notice-row ${n.pinned ? "is-pinned" : ""}" data-open-notice="${escapeHtml(n.id)}">
            <div class="notice-row-badges">
              ${n.pinned ? `<span class="pin-badge">중요</span>` : ""}
              <span class="campus-dot" data-campus="${escapeHtml(n.campus)}">${escapeHtml(n.campus)}</span>
              <span class="static-tag">${escapeHtml(n.topic)}</span>
            </div>
            <strong class="notice-row-title">${escapeHtml(n.title)}</strong>
            <span class="notice-row-meta">
              <span>${escapeHtml(n.department)} · ${escapeHtml(n.date)}</span>
              <span class="notice-badge">${escapeHtml(n.badge)}</span>
            </span>
          </button>
        `
        )
        .join("");
    }

    function renderCalendar() {
      el.calendarList.innerHTML = CALENDAR.map(
        (c) => `
          <li>
            <button type="button" class="cal-item" data-open-menu="${escapeHtml(c.menuId)}">
              <span class="cal-date">${escapeHtml(c.date)}</span>
              <strong class="cal-label">${escapeHtml(c.label)}</strong>
              <span class="cal-status">${escapeHtml(c.status)}</span>
            </button>
          </li>
        `
      ).join("");
    }

    function openNoticeModal(noticeId) {
      const n = NOTICES.find((item) => item.id === noticeId);
      if (!n) return;
      el.noticeModalBadges.innerHTML = `
        <span class="campus-dot" data-campus="${escapeHtml(n.campus)}">${escapeHtml(n.campus)}</span>
        <span class="static-tag">${escapeHtml(n.topic)}</span>
        <span class="static-tag">${escapeHtml(n.department)} · ${escapeHtml(n.date)}</span>
      `;
      el.noticeModalTitle.textContent = n.title;
      el.noticeModalBody.innerHTML = `
        <p class="notice-detail-summary">${escapeHtml(n.summary)}</p>
        <ul class="step-bullets">
          ${n.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      `;
      el.noticeModalFooter.innerHTML = `
        <button type="button" class="btn-outline" id="notice-modal-ok">닫기</button>
        <button type="button" class="btn-primary" id="notice-modal-cta">${escapeHtml(n.actionLabel)} →</button>
      `;

      document.getElementById("notice-modal-ok").addEventListener("click", closeNoticeModal);
      document.getElementById("notice-modal-cta").addEventListener("click", () => {
        closeNoticeModal();
        if (n.actionGuideId) {
          guideDrawer.open(n.actionGuideId, state.mode, 0);
        } else if (n.actionDeptId) {
          curriculumView.selectDepartment(n.actionDeptId);
          scrollToSection("curriculum-section");
        } else if (n.actionCategory) {
          state.category = n.actionCategory;
          renderCategoryTabs();
          renderMenuBoard();
          scrollToSection("categories-section");
        }
      });

      el.noticeModal.hidden = false;
      el.noticeModalClose.focus();
    }

    function closeNoticeModal() {
      el.noticeModal.hidden = true;
    }

    function resetMenuFilters() {
      state.query = "";
      state.category = "all";
      state.actionFilter = "all";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      el.actionFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.actionFilter === "all");
      });
      closeDropdown();
      renderCategoryTabs();
      renderMenuBoard();
    }

    // 이벤트 연결
    let recentTimer = null;
    el.searchInput.addEventListener("focus", () => renderDropdown(true));
    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderDropdown(true);
      renderCategoryTabs();
      renderMenuBoard();
      clearTimeout(recentTimer);
      if (state.query.trim().length >= 2) {
        recentTimer = setTimeout(() => addRecent(state.query), 1000);
      }
    });

    el.searchInput.addEventListener("keydown", (e) => {
      const items = el.searchDropdown.querySelectorAll(".dd-item");
      if (e.key === "ArrowDown" && state.dropdownOpen && items.length) {
        e.preventDefault();
        state.activeDropdownIndex = (state.activeDropdownIndex + 1) % items.length;
        updateDropdownHighlight();
      } else if (e.key === "ArrowUp" && state.dropdownOpen && items.length) {
        e.preventDefault();
        state.activeDropdownIndex = (state.activeDropdownIndex - 1 + items.length) % items.length;
        updateDropdownHighlight();
      } else if (e.key === "Enter") {
        if (state.dropdownOpen && items[state.activeDropdownIndex]) {
          e.preventDefault();
          items[state.activeDropdownIndex].click();
        } else if (state.query.trim()) {
          addRecent(state.query);
          closeDropdown();
          scrollToSection("categories-section");
        }
      } else if (e.key === "Escape") {
        closeDropdown();
      }
    });

    el.searchClear.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      closeDropdown();
      renderCategoryTabs();
      renderMenuBoard();
    });

    const resetSubmissionsBtn = document.getElementById("reset-submissions-btn");
    if (resetSubmissionsBtn) {
      resetSubmissionsBtn.addEventListener("click", () => {
        state.submissions = INITIAL_SUBMISSIONS.slice();
        saveStorage(KEYS.submissions, state.submissions);
        renderSubmissions();
        showToast("진행 현황을 기본 샘플 상태로 초기화했습니다.");
      });
    }

    el.recentClear.addEventListener("click", () => {
      state.recent = [];
      saveStorage(KEYS.recent, []);
      renderRecentRow();
    });

    document.addEventListener("click", (e) => {
      if (!el.searchBoxWrap.contains(e.target)) {
        closeDropdown();
      }

      const modeBtn = e.target.closest("[data-set-mode]");
      if (modeBtn) {
        applyMode(modeBtn.dataset.setMode);
        showToast(
          modeBtn.dataset.setMode === "quick"
            ? "빠른 실행(단축) 모드로 전환했습니다."
            : "초보자 가이드 모드로 전환했습니다."
        );
        return;
      }

      const fontBtn = e.target.closest("[data-font-btn]");
      if (fontBtn) {
        applyFontSize(fontBtn.dataset.fontBtn);
        return;
      }

      const pickQuery = e.target.closest("[data-pick-query], [data-dd-query]");
      if (pickQuery) {
        const q = pickQuery.dataset.pickQuery || pickQuery.dataset.ddQuery;
        state.query = q;
        state.category = "all";
        el.searchInput.value = q;
        addRecent(q);
        renderCategoryTabs();
        renderMenuBoard();
        if (pickQuery.hasAttribute("data-dd-query")) {
          renderDropdown(true);
        } else {
          renderDropdown(true);
          el.searchInput.focus();
        }
        return;
      }

      const ddMenu = e.target.closest("[data-dd-menu]");
      if (ddMenu) {
        addRecent(state.query);
        closeDropdown();
        openMenuTarget(ddMenu.dataset.ddMenu);
        return;
      }

      const ddCurr = e.target.closest("[data-dd-curr]");
      if (ddCurr) {
        addRecent(state.query);
        closeDropdown();
        const [deptId, code] = ddCurr.dataset.ddCurr.split(":");
        curriculumView.selectDepartment(deptId, code || undefined);
        scrollToSection("curriculum-section");
        return;
      }

      const ddNotice = e.target.closest("[data-dd-notice]");
      if (ddNotice) {
        addRecent(state.query);
        closeDropdown();
        openNoticeModal(ddNotice.dataset.ddNotice);
        return;
      }

      const favToggle = e.target.closest("[data-toggle-fav]");
      if (favToggle) {
        e.stopPropagation();
        toggleFavorite(favToggle.dataset.toggleFav);
        return;
      }

      const openMenu = e.target.closest("[data-open-menu]");
      if (openMenu) {
        openMenuTarget(openMenu.dataset.openMenu);
        return;
      }

      const openNotice = e.target.closest("[data-open-notice]");
      if (openNotice) {
        openNoticeModal(openNotice.dataset.openNotice);
        return;
      }

      const advBtn = e.target.closest("[data-advance-tracker]");
      if (advBtn) {
        const id = advBtn.dataset.advanceTracker;
        let nextLabel = "";
        state.submissions = state.submissions.map((s) => {
          if (s.id === id && s.currentStage < s.stages.length - 1) {
            const ns = s.currentStage + 1;
            nextLabel = s.stages[ns];
            return Object.assign({}, s, { currentStage: ns });
          }
          return s;
        });
        saveStorage(KEYS.submissions, state.submissions);
        renderSubmissions();
        if (nextLabel) showToast(`진행 상태 업데이트: ${nextLabel}`);
        return;
      }

      const catTab = e.target.closest("[data-category-tab]");
      if (catTab) {
        state.category = catTab.dataset.categoryTab;
        renderCategoryTabs();
        renderMenuBoard();
        if (state.category === "curriculum" && !state.query.trim()) {
          showToast("아래 '학과별 이수체계도' 섹션에서 선수·후수과목도 탐색할 수 있어요.");
        }
        return;
      }

      const actionPill = e.target.closest("[data-action-filter]");
      if (actionPill) {
        state.actionFilter = actionPill.dataset.actionFilter;
        el.actionFilters.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === actionPill);
        });
        renderCategoryTabs();
        renderMenuBoard();
        return;
      }

      const campusPill = e.target.closest("[data-notice-campus]");
      if (campusPill) {
        state.noticeCampus = campusPill.dataset.noticeCampus;
        el.campusFilters.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === campusPill);
        });
        renderNotices();
        return;
      }

      const topicPill = e.target.closest("[data-notice-topic]");
      if (topicPill) {
        state.noticeTopic = topicPill.dataset.noticeTopic;
        el.topicFilters.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === topicPill);
        });
        renderNotices();
      }
    });

    el.menuBoard.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".menu-card");
      if (!card || e.target.closest(".fav-star-btn")) return;
      e.preventDefault();
      openMenuTarget(card.dataset.openMenu);
    });

    el.menuResetBtn.addEventListener("click", resetMenuFilters);
    el.menuEmptyReset.addEventListener("click", resetMenuFilters);
    el.brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      resetMenuFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.noticeModalClose.addEventListener("click", closeNoticeModal);
    el.noticeModal.addEventListener("click", (e) => {
      if (e.target === el.noticeModal) closeNoticeModal();
    });

    // 전역 키보드 단축키: '/' 또는 Ctrl+K 검색 포커스, Alt+1~8 빠른 실행
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.noticeModal.hidden) {
        closeNoticeModal();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        el.searchInput.focus();
        el.searchInput.select();
        return;
      }

      if (
        e.key === "/" &&
        document.activeElement !== el.searchInput &&
        !guideDrawer.isOpen() &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        el.searchInput.focus();
        return;
      }

      if (e.altKey && /^[1-8]$/.test(e.key)) {
        const match = MENUS.find((m) => m.shortcutKey === `Alt+${e.key}`);
        if (match) {
          e.preventDefault();
          openMenuTarget(match.id);
        }
      }
    });

    // 초기 렌더링
    applyFontSize(state.fontSize);
    applyMode(state.mode);
    renderRecentRow();
    renderSubmissions();
    renderCategoryTabs();
    renderNotices();
    renderCalendar();
  }

  document.addEventListener("DOMContentLoaded", boot);
})(window);
