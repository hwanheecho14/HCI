/**
 * 메인 대시보드 뷰 (미니멀 · 여백 중심 · 최대 2단 구성)
 * - 상단 통합 검색바(자동완성 + 추천 태그 + 검색 결과 없음 시 하냥이 안내)
 * - 절제된 하냥이 환영/사용설명서 배너
 * - 좌측: 자주 찾는 메뉴 6개 (편집 모달, Alt+1~6) + 다가오는 학사 일정 요약
 * - 우측: 캠퍼스 탭(전체/서울/ERICA) & 카테고리 칩 필터 공지사항
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.views = App.views || {};

  function renderHome(container, ctx) {
    const { escapeHtml, highlight, icon, searchAll } = App.utils;
    const { FEATURES, RECOMMENDED_TAGS, NOTICES, ACADEMIC_CALENDAR } = App.data;
    const hanyangi = App.components.hanyangi;
    const featureMap = new Map(FEATURES.map((f) => [f.id, f]));

    const favoriteItems = ctx.state.favorites
      .slice(0, 6)
      .map((id) => featureMap.get(id))
      .filter(Boolean);

    const upcomingCal = ACADEMIC_CALENDAR.slice(0, 3);

    container.innerHTML = `
      <!-- 상단 통합 검색 & 하냥이 안내 영역 -->
      <section class="home-top-section" aria-label="통합 검색 및 이용 안내">
        <div class="search-panel">
          <div class="search-heading">
            <h1>무엇을 찾고 계신가요?</h1>
            <p>복잡한 메뉴 위치를 외우지 않아도 원하는 기능·학과 커리큘럼·공지를 바로 찾을 수 있습니다.</p>
          </div>

          <div class="search-wrap" id="home-search-wrap">
            <div class="search-field" role="search">
              <span class="search-field-icon" aria-hidden="true">${icon("search")}</span>
              <label for="global-search" class="sr-only">한양인 통합 검색</label>
              <input
                type="text"
                id="global-search"
                class="search-input"
                value="${escapeHtml(ctx.state.searchQuery)}"
                placeholder="메뉴, 커리큘럼, 공지를 검색하세요"
                autocomplete="off"
                aria-autocomplete="list"
                aria-controls="search-dropdown"
                aria-expanded="false"
              />
              <button type="button" id="search-clear-btn" class="search-clear-btn" aria-label="검색어 지우기" ${ctx.state.searchQuery ? "" : "hidden"}>✕</button>
              <kbd class="search-key-hint" title="'/' 키로 어디서나 검색창 포커스">/</kbd>
            </div>

            <div class="search-dropdown" id="search-dropdown" role="listbox" aria-label="실시간 검색 결과" hidden></div>
          </div>

          <div class="recommend-tags" aria-label="추천 검색어">
            <span class="recommend-label">추천 검색</span>
            ${RECOMMENDED_TAGS.map(
              (t) => `<button type="button" class="tag-btn" data-recommend-query="${escapeHtml(t.query)}">${escapeHtml(t.label)}</button>`
            ).join("")}
          </div>
        </div>

        <!-- 절제된 하냥이 환영/사용설명서 안내 스트립 (배치 구역 ①/3) -->
        <div class="welcome-strip">
          <div class="welcome-left">
            ${hanyangi.render({ size: 58, mood: "welcome" })}
            <div class="welcome-copy">
              <strong>한양인 포털이 처음이신가요?</strong>
              <p>공결 신청, 수강신청, 학과 커리큘럼 확인 방법을 신입생 눈높이로 정리해 두었습니다.</p>
            </div>
          </div>
          <button type="button" class="btn-primary" data-nav-route="manual">
            홈페이지 사용설명서 보기 →
          </button>
        </div>
      </section>

      <!-- 메인 2단 대시보드 그리드 (최대 2단 유지) -->
      <section class="dashboard-two-col" aria-label="주요 포털 대시보드">
        <!-- 좌측 컬럼: 자주 찾는 메뉴 6개 + 다가오는 학사 일정 요약 -->
        <div class="dash-col">
          <div class="card">
            <div class="card-head">
              <div>
                <h2>자주 찾는 메뉴</h2>
                <p class="card-sub">핵심 기능 6개를 빠르게 실행합니다 (단축키 Alt + 1~6)</p>
              </div>
              <button type="button" class="btn-ghost-sm" id="open-fav-modal-btn">
                편집
              </button>
            </div>

            <div class="shortcut-grid" id="home-shortcut-grid">
              ${favoriteItems
                .map(
                  (f, idx) => `
                  <button type="button" class="shortcut-card" data-nav-route="${escapeHtml(f.route)}">
                    <div class="shortcut-card-top">
                      <span class="shortcut-icon" aria-hidden="true">${icon(f.icon)}</span>
                      <span class="shortcut-key">Alt+${idx + 1}</span>
                    </div>
                    <strong class="shortcut-title">${escapeHtml(f.title)}</strong>
                    <span class="shortcut-desc">${escapeHtml(f.shortDesc)}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <h2>다가오는 학사 일정</h2>
              <button type="button" class="btn-link-sm" data-nav-route="calendar">전체 보기 →</button>
            </div>
            <ul class="cal-preview-list">
              ${upcomingCal
                .map(
                  (item) => `
                  <li>
                    <button type="button" class="cal-preview-row" data-nav-route="${escapeHtml(item.route)}">
                      <div class="cal-preview-main">
                        <span class="cal-preview-date">${escapeHtml(item.period)}</span>
                        <strong>${escapeHtml(item.title)}</strong>
                      </div>
                      <span class="pill-soft">${escapeHtml(item.status)}</span>
                    </button>
                  </li>
                `
                )
                .join("")}
            </ul>
          </div>
        </div>

        <!-- 우측 컬럼: 캠퍼스 · 카테고리 필터 공지사항 -->
        <div class="dash-col" id="home-notices-anchor">
          <div class="card notices-card">
            <div class="card-head">
              <div>
                <h2>공지사항</h2>
                <p class="card-sub">캠퍼스와 카테고리를 선택해 필요한 공지만 깔끔하게 확인하세요.</p>
              </div>
              <span class="count-text" id="notice-total-text"></span>
            </div>

            <!-- 캠퍼스 탭 -->
            <div class="campus-tabs" id="notice-campus-tabs" role="tablist" aria-label="캠퍼스 선택">
              ${["전체", "서울캠퍼스", "ERICA캠퍼스"]
                .map(
                  (c) => `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${ctx.state.noticeCampus === c}"
                    class="tab-btn ${ctx.state.noticeCampus === c ? "active" : ""}"
                    data-campus-tab="${escapeHtml(c)}"
                  >
                    ${escapeHtml(c)}
                  </button>
                `
                )
                .join("")}
            </div>

            <!-- 카테고리 칩 -->
            <div class="chip-bar" id="notice-cat-chips" role="group" aria-label="공지 카테고리">
              ${["전체", "학사", "장학", "취업/비교과", "일반"]
                .map(
                  (cat) => `
                  <button
                    type="button"
                    class="chip-btn ${ctx.state.noticeCategory === cat ? "active" : ""}"
                    data-notice-cat="${escapeHtml(cat)}"
                  >
                    ${escapeHtml(cat)}
                  </button>
                `
                )
                .join("")}
            </div>

            <!-- 공지 목록 (기본 6건, 전체 펼치기 지원) -->
            <div class="notice-list" id="home-notice-list"></div>
            <div class="notice-more-wrap" id="home-notice-more" hidden></div>
          </div>
        </div>
      </section>
    `;

    let showAllNotices = false;

    // 공지 목록 렌더링 함수
    function renderNoticeList() {
      const listEl = container.querySelector("#home-notice-list");
      const countEl = container.querySelector("#notice-total-text");
      const moreEl = container.querySelector("#home-notice-more");
      const filtered = NOTICES.filter((n) => {
        if (ctx.state.noticeCampus !== "전체" && n.campus !== ctx.state.noticeCampus) return false;
        if (ctx.state.noticeCategory !== "전체" && n.category !== ctx.state.noticeCategory) return false;
        return true;
      });

      const shown = showAllNotices ? filtered : filtered.slice(0, 6);
      countEl.textContent = `총 ${filtered.length}건`;

      if (!shown.length) {
        listEl.innerHTML = `<div class="notice-empty">선택한 조건에 해당하는 공지사항이 없습니다.</div>`;
        moreEl.hidden = true;
        return;
      }

      listEl.innerHTML = shown
        .map((n) => {
          const shortCampus = n.campus === "서울캠퍼스" ? "서울" : "ERICA";
          return `
            <button type="button" class="notice-item" data-open-notice="${escapeHtml(n.id)}">
              <div class="notice-item-left">
                <span class="campus-badge" data-campus="${escapeHtml(shortCampus)}">${escapeHtml(shortCampus)}</span>
                <span class="cat-badge">${escapeHtml(n.category)}</span>
                <span class="notice-title">${escapeHtml(n.title)}</span>
              </div>
              <time class="notice-date">${escapeHtml(n.date)}</time>
            </button>
          `;
        })
        .join("");

      if (filtered.length > 6) {
        moreEl.hidden = false;
        moreEl.innerHTML = `
          <button type="button" class="btn-ghost-sm" id="toggle-more-notices">
            ${showAllNotices ? "간략히 보기 (6건)" : `전체 공지 더 보기 (+${filtered.length - 6}건)`}
          </button>
        `;
        moreEl.querySelector("#toggle-more-notices").addEventListener("click", () => {
          showAllNotices = !showAllNotices;
          renderNoticeList();
        });
      } else {
        moreEl.hidden = true;
      }
    }

    // 실시간 검색 드롭다운 제어
    const searchInput = container.querySelector("#global-search");
    const searchClear = container.querySelector("#search-clear-btn");
    const dropdown = container.querySelector("#search-dropdown");
    const searchWrap = container.querySelector("#home-search-wrap");
    let activeIdx = -1;

    function closeDropdown() {
      dropdown.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      activeIdx = -1;
    }

    function updateActiveItem() {
      const items = dropdown.querySelectorAll(".dd-row");
      items.forEach((btn, i) => btn.classList.toggle("is-active", i === activeIdx));
      if (items[activeIdx]) items[activeIdx].scrollIntoView({ block: "nearest" });
    }

    function renderDropdown(forceOpen) {
      const q = searchInput.value.trim();
      ctx.state.searchQuery = searchInput.value;
      searchClear.hidden = !searchInput.value;

      if (!forceOpen && dropdown.hidden) return;

      if (!q) {
        const popular = FEATURES.slice(0, 5);
        dropdown.innerHTML = `
          <div class="dd-group">
            <div class="dd-label">자주 검색하는 기능</div>
            ${popular
              .map(
                (f) => `
                <button type="button" class="dd-row" data-dd-route="${escapeHtml(f.route)}">
                  <span class="dd-icon" aria-hidden="true">${icon(f.icon)}</span>
                  <span class="dd-text">
                    <strong>${escapeHtml(f.title)}</strong>
                    <small>${escapeHtml(f.group)} · ${escapeHtml(f.shortDesc)}</small>
                  </span>
                  <span class="dd-arrow" aria-hidden="true">→</span>
                </button>
              `
              )
              .join("")}
          </div>
        `;
      } else {
        const res = searchAll(q);
        const total = res.features.length + res.departments.length + res.notices.length;

        if (total === 0) {
          // 검색 결과 없음 화면 — 하냥이 절제 배치 구역 ③/3
          dropdown.innerHTML = `
            <div class="dd-empty-state">
              ${hanyangi.render({ size: 60, mood: "empty" })}
              <div>
                <strong>"${escapeHtml(q)}"에 일치하는 메뉴가 없습니다.</strong>
                <p>추천 키워드(#공결신청, #학과커리큘럼)를 눌러보거나 사용설명서를 확인해 보세요.</p>
                <button type="button" class="btn-outline-sm" data-dd-route="manual">홈페이지 사용설명서 열기</button>
              </div>
            </div>
          `;
        } else {
          const blocks = [];
          if (res.features.length) {
            blocks.push(`
              <div class="dd-group">
                <div class="dd-label">포털 메뉴 (${res.features.length})</div>
                ${res.features
                  .map(
                    (f) => `
                    <button type="button" class="dd-row" data-dd-route="${escapeHtml(f.route)}">
                      <span class="dd-icon" aria-hidden="true">${icon(f.icon)}</span>
                      <span class="dd-text">
                        <strong>${highlight(f.title, q)}</strong>
                        <small>${escapeHtml(f.group)} · ${escapeHtml(f.shortDesc)}</small>
                      </span>
                      <span class="dd-arrow" aria-hidden="true">이동 →</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `);
          }
          if (res.departments.length) {
            blocks.push(`
              <div class="dd-group">
                <div class="dd-label">학과 커리큘럼 (${res.departments.length})</div>
                ${res.departments
                  .map(
                    (entry) => `
                    <button type="button" class="dd-row" data-dd-curr="${escapeHtml(entry.dept.id)}:${escapeHtml(entry.course ? entry.course.code : "")}">
                      <span class="dd-icon" aria-hidden="true">${icon("layers")}</span>
                      <span class="dd-text">
                        <strong>${highlight(entry.course ? `${entry.course.name} (${entry.course.code})` : `${entry.dept.name} 이수체계도`, q)}</strong>
                        <small>${escapeHtml(entry.dept.campus)} · ${escapeHtml(entry.dept.name)}</small>
                      </span>
                      <span class="dd-arrow" aria-hidden="true">커리큘럼 →</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `);
          }
          if (res.notices.length) {
            blocks.push(`
              <div class="dd-group">
                <div class="dd-label">관련 공지사항 (${res.notices.length})</div>
                ${res.notices
                  .map(
                    (n) => `
                    <button type="button" class="dd-row" data-dd-notice="${escapeHtml(n.id)}">
                      <span class="dd-icon" aria-hidden="true">${icon("file")}</span>
                      <span class="dd-text">
                        <strong>${highlight(n.title, q)}</strong>
                        <small>${escapeHtml(n.campus)} · ${escapeHtml(n.category)} · ${escapeHtml(n.date)}</small>
                      </span>
                      <span class="dd-arrow" aria-hidden="true">보기</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `);
          }
          dropdown.innerHTML = blocks.join("");
        }
      }

      activeIdx = -1;
      dropdown.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
    }

    searchInput.addEventListener("focus", () => renderDropdown(true));
    searchInput.addEventListener("input", () => renderDropdown(true));
    searchInput.addEventListener("keydown", (e) => {
      const items = dropdown.querySelectorAll(".dd-row");
      if (e.key === "ArrowDown" && !dropdown.hidden && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActiveItem();
      } else if (e.key === "ArrowUp" && !dropdown.hidden && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActiveItem();
      } else if (e.key === "Enter" && !dropdown.hidden && items.length) {
        e.preventDefault();
        (items[activeIdx] || items[0]).click();
      } else if (e.key === "Escape" || e.key === "Esc" || e.code === "Escape" || e.keyCode === 27) {
        e.preventDefault();
        closeDropdown();
        searchInput.blur();
      }
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      ctx.state.searchQuery = "";
      searchClear.hidden = true;
      closeDropdown();
      searchInput.focus();
    });

    container.querySelectorAll("[data-recommend-query]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchInput.value = btn.dataset.recommendQuery;
        renderDropdown(true);
        searchInput.focus();
      });
    });

    dropdown.addEventListener("click", (e) => {
      const routeBtn = e.target.closest("[data-dd-route]");
      if (routeBtn) {
        closeDropdown();
        ctx.navigate(routeBtn.dataset.ddRoute);
        return;
      }
      const currBtn = e.target.closest("[data-dd-curr]");
      if (currBtn) {
        const [deptId, code] = currBtn.dataset.ddCurr.split(":");
        closeDropdown();
        ctx.navigate("curriculum", { deptId, courseCode: code || null });
        return;
      }
      const noticeBtn = e.target.closest("[data-dd-notice]");
      if (noticeBtn) {
        closeDropdown();
        ctx.openNoticeModal(noticeBtn.dataset.ddNotice);
      }
    });

    const outsideClick = (e) => {
      if (!document.body.contains(searchWrap)) {
        document.removeEventListener("click", outsideClick);
        return;
      }
      if (!searchWrap.contains(e.target)) closeDropdown();
    };
    document.addEventListener("click", outsideClick);

    container.querySelector("#open-fav-modal-btn").addEventListener("click", () => {
      ctx.openFavModal();
    });

    container.querySelector("#notice-campus-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-campus-tab]");
      if (!btn) return;
      showAllNotices = false;
      ctx.state.noticeCampus = btn.dataset.campusTab;
      container.querySelectorAll("[data-campus-tab]").forEach((t) => {
        const on = t === btn;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderNoticeList();
    });

    container.querySelector("#notice-cat-chips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-notice-cat]");
      if (!btn) return;
      showAllNotices = false;
      ctx.state.noticeCategory = btn.dataset.noticeCat;
      container.querySelectorAll("[data-notice-cat]").forEach((c) => {
        c.classList.toggle("active", c === btn);
      });
      renderNoticeList();
    });

    renderNoticeList();
  }

  App.views.renderHome = renderHome;
})(window);
