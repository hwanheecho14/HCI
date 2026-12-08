/**
 * 한양인(HY-in) 개선 포털 인터랙션 & 검색 엔진
 * - 실시간 통합 검색 (제목, 설명, 키워드, 기존 경로, 한글 초성 검색 지원)
 * - 주제별 카테고리 탭 & 업무 유형(조회/신청/발급/바로가기/설정) 필터
 * - 즐겨찾기 고정, 최근 검색어 저장, 글자 크기 3단계 조절 (localStorage 유지)
 * - 메뉴 클릭 시 직관적인 상세 안내 모달 표시
 */

(() => {
  const STORAGE_KEYS = {
    favorites: "hyin_redesign_favorites_v1",
    recent: "hyin_redesign_recent_v1",
    fontSize: "hyin_redesign_fontsize_v1"
  };

  // 한글 초성 추출 유틸리티
  const CHOSUNG_LIST = [
    "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ",
    "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
  ];

  function getChosung(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code >= 0xac00 && code <= 0xd7a3) {
        const index = Math.floor((code - 0xac00) / 588);
        result += CHOSUNG_LIST[index];
      } else {
        result += text[i];
      }
    }
    return result;
  }

  function isChosungOnly(text) {
    return /^[ㄱ-ㅎ\s]+$/.test(text);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, rawQuery) {
    const safeText = escapeHtml(text);
    const query = rawQuery.trim();
    if (!query || isChosungOnly(query)) return safeText;

    const tokens = query.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return safeText;

    const pattern = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "gi");
    return safeText.replace(pattern, "<mark>$1</mark>");
  }

  // 상태 관리
  const state = {
    query: "",
    category: "all",
    action: "all",
    favorites: loadJson(STORAGE_KEYS.favorites, ["course-register", "grade-semester", "tuition-bill", "cert-paid"]),
    recent: loadJson(STORAGE_KEYS.recent, []),
    activeModalId: null
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 스토리지 접근 불가 환경 무시
    }
  }

  // DOM 참조
  const el = {
    searchInput: document.getElementById("menu-search"),
    searchClear: document.getElementById("search-clear"),
    recentWrap: document.getElementById("recent-searches"),
    recentList: document.getElementById("recent-list"),
    recentClearBtn: document.getElementById("recent-clear-btn"),
    favoritesGrid: document.getElementById("favorites-grid"),
    favCount: document.getElementById("fav-count"),
    categoryTabs: document.getElementById("category-tabs"),
    actionFilters: document.getElementById("action-filters"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    resultSummary: document.getElementById("result-summary"),
    menuBoard: document.getElementById("menu-board"),
    emptyState: document.getElementById("empty-state"),
    emptyMessage: document.getElementById("empty-message"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    brandReset: document.getElementById("brand-reset"),
    // 모달
    modal: document.getElementById("menu-modal"),
    modalClose: document.getElementById("modal-close"),
    modalBadges: document.getElementById("modal-badges"),
    modalTitle: document.getElementById("modal-title"),
    modalDesc: document.getElementById("modal-desc"),
    modalLegacyPath: document.getElementById("modal-legacy-path"),
    modalTasks: document.getElementById("modal-tasks"),
    modalKeywords: document.getElementById("modal-keywords"),
    modalRelatedWrap: document.getElementById("modal-related-wrap"),
    modalRelatedList: document.getElementById("modal-related-list"),
    modalFavBtn: document.getElementById("modal-fav-btn")
  };

  const categoryMap = new Map(HYIN_CATEGORIES.map((c) => [c.id, c]));
  const menuMap = new Map(HYIN_MENUS.map((m) => [m.id, m]));

  // 검색 매칭 & 관련도 점수 계산
  function scoreMenu(menu, rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return 1;

    const tokens = query.split(/\s+/).filter(Boolean);
    const titleLower = menu.title.toLowerCase();
    const descLower = menu.description.toLowerCase();
    const legacyLower = menu.legacyPath.toLowerCase();
    const catNameLower = (categoryMap.get(menu.category)?.name || "").toLowerCase();
    const keywordsLower = menu.keywords.map((k) => k.toLowerCase());

    const titleChosung = getChosung(titleLower);
    const keywordChosung = keywordsLower.map(getChosung);

    let totalScore = 0;

    for (const token of tokens) {
      let tokenScore = 0;

      if (isChosungOnly(token)) {
        const cleanToken = token.replace(/\s+/g, "");
        if (titleChosung.includes(cleanToken)) tokenScore += 90;
        if (keywordChosung.some((kc) => kc.includes(cleanToken))) tokenScore += 60;
      } else {
        if (titleLower === token) tokenScore += 120;
        else if (titleLower.includes(token)) tokenScore += 80;

        if (keywordsLower.some((k) => k === token)) tokenScore += 75;
        else if (keywordsLower.some((k) => k.includes(token))) tokenScore += 50;

        if (descLower.includes(token)) tokenScore += 30;
        if (catNameLower.includes(token)) tokenScore += 25;
        if (legacyLower.includes(token)) tokenScore += 20;
        if (menu.action.includes(token)) tokenScore += 15;
      }

      if (tokenScore === 0) return 0; // 모든 검색어 토큰이 일치해야 함
      totalScore += tokenScore;
    }

    if (menu.popular) totalScore += 5;
    return totalScore;
  }

  function getFilteredMenus() {
    const scored = [];
    for (const menu of HYIN_MENUS) {
      if (state.category !== "all" && menu.category !== state.category) continue;
      if (state.action !== "all" && menu.action !== state.action) continue;

      const score = scoreMenu(menu, state.query);
      if (score > 0) {
        scored.push({ menu, score });
      }
    }

    if (state.query.trim()) {
      scored.sort((a, b) => b.score - a.score);
    }

    return scored.map((item) => item.menu);
  }

  // 렌더링: 즐겨찾기
  function renderFavorites() {
    const favMenus = state.favorites
      .map((id) => menuMap.get(id))
      .filter(Boolean);

    el.favCount.textContent = String(favMenus.length);

    if (favMenus.length === 0) {
      el.favoritesGrid.innerHTML = `<p class="fav-empty">아직 즐겨찾기한 메뉴가 없습니다. 자주 사용하는 메뉴 카드의 ☆ 버튼을 눌러 고정해 보세요.</p>`;
      return;
    }

    el.favoritesGrid.innerHTML = favMenus
      .map((menu) => {
        const cat = categoryMap.get(menu.category);
        return `
          <button type="button" class="fav-item-btn" data-open-menu="${menu.id}">
            <span aria-hidden="true">${cat ? cat.icon : "★"}</span>
            <span>${escapeHtml(menu.title)}</span>
          </button>
        `;
      })
      .join("");
  }

  // 렌더링: 최근 검색어
  function renderRecentSearches() {
    if (state.recent.length === 0) {
      el.recentWrap.hidden = true;
      return;
    }

    el.recentWrap.hidden = false;
    el.recentList.innerHTML = state.recent
      .map(
        (term) =>
          `<button type="button" class="recent-chip" data-recent-query="${escapeHtml(term)}">${escapeHtml(term)}</button>`
      )
      .join("");
  }

  function addRecentSearch(term) {
    const clean = term.trim();
    if (!clean || clean.length < 2) return;
    state.recent = [clean, ...state.recent.filter((t) => t !== clean)].slice(0, 6);
    saveJson(STORAGE_KEYS.recent, state.recent);
    renderRecentSearches();
  }

  // 렌더링: 카테고리 탭
  function renderCategoryTabs() {
    // 현재 검색어·업무 유형 기준으로 카테고리별 건수 계산
    const countByCat = new Map();
    let totalCount = 0;

    for (const menu of HYIN_MENUS) {
      if (state.action !== "all" && menu.action !== state.action) continue;
      if (scoreMenu(menu, state.query) > 0) {
        totalCount++;
        countByCat.set(menu.category, (countByCat.get(menu.category) || 0) + 1);
      }
    }

    const tabsHtml = [
      `
        <button
          type="button"
          role="tab"
          aria-selected="${state.category === "all"}"
          class="category-tab ${state.category === "all" ? "active" : ""}"
          data-category="all"
        >
          <span class="tab-icon" aria-hidden="true">🗂️</span>
          <span class="tab-meta">
            <span class="tab-name">전체 보기</span>
            <span class="tab-count">${totalCount}개 메뉴</span>
          </span>
        </button>
      `,
      ...HYIN_CATEGORIES.map((cat) => {
        const count = countByCat.get(cat.id) || 0;
        const isActive = state.category === cat.id;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="category-tab ${isActive ? "active" : ""}"
            data-category="${cat.id}"
          >
            <span class="tab-icon" aria-hidden="true">${cat.icon}</span>
            <span class="tab-meta">
              <span class="tab-name">${escapeHtml(cat.name)}</span>
              <span class="tab-count">${count}개 메뉴</span>
            </span>
          </button>
        `;
      })
    ].join("");

    el.categoryTabs.innerHTML = tabsHtml;
  }

  // 렌더링: 메뉴 카드 HTML
  function renderMenuCard(menu) {
    const isFav = state.favorites.includes(menu.id);
    const titleHtml = highlightText(menu.title, state.query);
    const descHtml = highlightText(menu.description, state.query);

    return `
      <article class="menu-card" tabindex="0" role="button" data-open-menu="${menu.id}" aria-label="${escapeHtml(menu.title)} 상세 보기">
        <div>
          <div class="menu-card-top">
            <div class="badge-row">
              <span class="action-badge" data-type="${escapeHtml(menu.action)}">${escapeHtml(menu.action)}</span>
              ${menu.popular ? `<span class="popular-badge">자주 찾음</span>` : ""}
            </div>
            <button
              type="button"
              class="fav-toggle-btn ${isFav ? "active" : ""}"
              data-fav-toggle="${menu.id}"
              aria-label="${isFav ? "즐겨찾기 해제" : "즐겨찾기 추가"}"
              aria-pressed="${isFav}"
              title="${isFav ? "즐겨찾기 해제" : "즐겨찾기 추가"}"
            >
              ${isFav ? "★" : "☆"}
            </button>
          </div>
          <h3 class="menu-card-title">${titleHtml}</h3>
          <p class="menu-card-desc">${descHtml}</p>
        </div>
        <div class="menu-card-footer">
          <span class="legacy-path" title="기존 한양인 위치: ${escapeHtml(menu.legacyPath)}">기존: ${escapeHtml(menu.legacyPath)}</span>
          <span class="card-arrow" aria-hidden="true">자세히 →</span>
        </div>
      </article>
    `;
  }

  // 렌더링: 메인 메뉴 보드
  function renderMenuBoard() {
    const filtered = getFilteredMenus();
    const hasFilters = Boolean(state.query.trim() || state.category !== "all" || state.action !== "all");

    el.searchClear.hidden = !state.query;
    el.resetFiltersBtn.hidden = !hasFilters;

    if (state.query.trim()) {
      el.resultSummary.textContent = `"${state.query.trim()}" 검색 결과 총 ${filtered.length}개`;
    } else if (state.category !== "all") {
      const cat = categoryMap.get(state.category);
      el.resultSummary.textContent = `${cat ? cat.name : ""} 영역 ${filtered.length}개 메뉴`;
    } else {
      el.resultSummary.textContent = `총 ${HYIN_CATEGORIES.length}개 주제 · ${filtered.length}개 메뉴`;
    }

    if (filtered.length === 0) {
      el.menuBoard.innerHTML = "";
      el.emptyState.hidden = false;
      el.emptyMessage.textContent = state.query.trim()
        ? `"${state.query.trim()}"에 해당하는 메뉴를 찾지 못했습니다. 다른 단어나 초성으로 검색해 보세요.`
        : "선택한 조건에 해당하는 메뉴가 없습니다. 필터를 초기화해 보세요.";
      return;
    }

    el.emptyState.hidden = true;

    // 검색어가 있을 때는 관련도 순으로 한 번에 모아 보여주고,
    // 검색어가 없을 때는 주제별 섹션으로 깔끔하게 묶어서 표시
    if (state.query.trim()) {
      el.menuBoard.innerHTML = `
        <section class="category-group">
          <div class="category-group-header">
            <div class="category-group-title-wrap">
              <span class="category-icon-box" aria-hidden="true">🔎</span>
              <div>
                <h3 class="category-group-title">검색 결과 (${filtered.length})</h3>
                <p class="category-group-desc">입력하신 키워드와 가장 관련도가 높은 순서대로 정렬되었습니다.</p>
              </div>
            </div>
          </div>
          <div class="menu-grid">
            ${filtered.map(renderMenuCard).join("")}
          </div>
        </section>
      `;
      return;
    }

    const categoriesToShow =
      state.category === "all"
        ? HYIN_CATEGORIES
        : HYIN_CATEGORIES.filter((c) => c.id === state.category);

    const html = categoriesToShow
      .map((cat) => {
        const items = filtered.filter((m) => m.category === cat.id);
        if (items.length === 0) return "";
        return `
          <section class="category-group" id="group-${cat.id}">
            <div class="category-group-header">
              <div class="category-group-title-wrap">
                <span class="category-icon-box" aria-hidden="true">${cat.icon}</span>
                <div>
                  <h3 class="category-group-title">${escapeHtml(cat.name)}</h3>
                  <p class="category-group-desc">${escapeHtml(cat.description)}</p>
                </div>
              </div>
              <span class="count-pill">${items.length}개</span>
            </div>
            <div class="menu-grid">
              ${items.map(renderMenuCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    el.menuBoard.innerHTML = html;
  }

  function renderAll() {
    renderFavorites();
    renderCategoryTabs();
    renderMenuBoard();
  }

  // 즐겨찾기 토글
  function toggleFavorite(menuId) {
    if (state.favorites.includes(menuId)) {
      state.favorites = state.favorites.filter((id) => id !== menuId);
    } else {
      state.favorites = [menuId, ...state.favorites];
    }
    saveJson(STORAGE_KEYS.favorites, state.favorites);
    renderAll();
    if (state.activeModalId === menuId) {
      updateModalFavButton(menuId);
    }
  }

  function updateModalFavButton(menuId) {
    const isFav = state.favorites.includes(menuId);
    el.modalFavBtn.textContent = isFav ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기 추가";
  }

  // 모달 열기 / 닫기
  function openModal(menuId) {
    const menu = menuMap.get(menuId);
    if (!menu) return;

    state.activeModalId = menuId;
    const cat = categoryMap.get(menu.category);

    el.modalBadges.innerHTML = `
      <span class="modal-category-pill">${cat ? `${cat.icon} ${escapeHtml(cat.name)}` : ""}</span>
      <span class="action-badge" data-type="${escapeHtml(menu.action)}">${escapeHtml(menu.action)}</span>
      ${menu.popular ? `<span class="popular-badge">자주 찾음</span>` : ""}
    `;

    el.modalTitle.textContent = menu.title;
    el.modalDesc.textContent = menu.description;
    el.modalLegacyPath.textContent = menu.legacyPath;

    el.modalTasks.innerHTML = menu.tasks
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("");

    el.modalKeywords.innerHTML = menu.keywords
      .map((k) => `<span class="keyword-pill">#${escapeHtml(k)}</span>`)
      .join("");

    const relatedMenus = (menu.related || [])
      .map((id) => menuMap.get(id))
      .filter(Boolean);

    if (relatedMenus.length > 0) {
      el.modalRelatedWrap.hidden = false;
      el.modalRelatedList.innerHTML = relatedMenus
        .map(
          (rm) =>
            `<button type="button" class="related-btn" data-open-menu="${rm.id}">${escapeHtml(rm.title)} →</button>`
        )
        .join("");
    } else {
      el.modalRelatedWrap.hidden = true;
    }

    updateModalFavButton(menuId);
    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalClose.focus();
  }

  function closeModal() {
    el.modal.hidden = true;
    state.activeModalId = null;
    document.body.style.overflow = "";
  }

  // 필터 전체 초기화
  function resetAllFilters() {
    state.query = "";
    state.category = "all";
    state.action = "all";
    el.searchInput.value = "";
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.action === "all");
    });
    renderAll();
  }

  // 글자 크기 설정
  function applyFontSize(size) {
    const valid = ["normal", "large", "xlarge"].includes(size) ? size : "large";
    document.documentElement.setAttribute("data-font-size", valid);
    saveJson(STORAGE_KEYS.fontSize, valid);
    document.querySelectorAll(".font-btn").forEach((btn) => {
      const active = btn.dataset.size === valid;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  // 이벤트 바인딩
  function bindEvents() {
    // 검색 입력
    let recentTimer = null;
    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderAll();

      clearTimeout(recentTimer);
      if (state.query.trim().length >= 2) {
        recentTimer = setTimeout(() => {
          addRecentSearch(state.query);
        }, 1200);
      }
    });

    el.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && state.query.trim()) {
        addRecentSearch(state.query);
      }
    });

    el.searchClear.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      renderAll();
    });

    // 인기 검색 칩
    document.querySelectorAll(".tag-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.query || "";
        state.query = q;
        state.category = "all";
        el.searchInput.value = q;
        addRecentSearch(q);
        renderAll();
        el.menuBoard.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // 최근 검색어 클릭 / 삭제
    el.recentList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-recent-query]");
      if (!btn) return;
      const q = btn.dataset.recentQuery;
      state.query = q;
      el.searchInput.value = q;
      renderAll();
    });

    el.recentClearBtn.addEventListener("click", () => {
      state.recent = [];
      saveJson(STORAGE_KEYS.recent, []);
      renderRecentSearches();
    });

    // 카테고리 탭 클릭
    el.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".category-tab");
      if (!tab) return;
      state.category = tab.dataset.category;
      renderAll();
    });

    // 업무 유형 필터 클릭
    el.actionFilters.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      state.action = pill.dataset.action;
      el.actionFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b === pill);
      });
      renderAll();
    });

    // 필터 초기화
    el.resetFiltersBtn.addEventListener("click", resetAllFilters);
    el.emptyResetBtn.addEventListener("click", resetAllFilters);
    el.brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 카드 클릭 및 즐겨찾기 클릭 (이벤트 위임)
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-toggle]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.favToggle);
        return;
      }

      const openTarget = e.target.closest("[data-open-menu]");
      if (openTarget) {
        openModal(openTarget.dataset.openMenu);
      }
    });

    // 키보드 엔터/스페이스로 카드 열기
    el.menuBoard.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".menu-card");
      if (!card || e.target.closest(".fav-toggle-btn")) return;
      e.preventDefault();
      openModal(card.dataset.openMenu);
    });

    // 모달 제어
    el.modalClose.addEventListener("click", closeModal);
    el.modal.addEventListener("click", (e) => {
      if (e.target === el.modal) closeModal();
    });
    el.modalFavBtn.addEventListener("click", () => {
      if (state.activeModalId) toggleFavorite(state.activeModalId);
    });

    // 글자 크기 조절 버튼
    document.querySelectorAll(".font-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyFontSize(btn.dataset.size));
    });

    // 전역 단축키: '/' 로 검색창 포커스, 'Esc' 로 모달 닫기
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.modal.hidden) {
        closeModal();
        return;
      }

      if (
        e.key === "/" &&
        document.activeElement !== el.searchInput &&
        el.modal.hidden &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  // 초기화
  function init() {
    const savedFont = loadJson(STORAGE_KEYS.fontSize, "large");
    applyFontSize(savedFont);
    renderRecentSearches();
    renderAll();
    bindEvents();
  }

  init();
})();
