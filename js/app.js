/**
 * 한양인(HY-in) 개선 포털 메인 SPA 컨트롤러
 * - 4개 대분류 2뎁스 네비게이션, 모바일 메뉴, 라우팅
 * - 즐겨찾기 6개 편집 모달, 공지 상세 모달, 키보드 단축키(?, /, Alt+1~6, Esc)
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});

  const STORAGE_FAVS = "hyin_minimal_favs_v1";
  const STORAGE_ABSENCES = "hyin_minimal_absences_v1";

  function init() {
    const { NAV_GROUPS, FEATURES, DEFAULT_FAVORITES, NOTICES, INITIAL_ABSENCES, OPEN_COURSES } = App.data;
    const { escapeHtml, loadStore, saveStore, icon } = App.utils;

    const state = {
      route: "home",
      routeParams: null,
      searchQuery: "",
      noticeCampus: "전체",
      noticeCategory: "전체",
      favorites: loadStore(STORAGE_FAVS, DEFAULT_FAVORITES.slice()),
      absences: loadStore(STORAGE_ABSENCES, INITIAL_ABSENCES.slice()),
      openCourses: OPEN_COURSES.map((c) => Object.assign({}, c))
    };

    const el = {
      navDesktop: document.getElementById("header-nav"),
      mobileNav: document.getElementById("mobile-nav-panel"),
      mobileMenuBtn: document.getElementById("mobile-menu-btn"),
      viewRoot: document.getElementById("app-view"),
      favModal: document.getElementById("fav-modal"),
      favModalList: document.getElementById("fav-modal-list"),
      favCounter: document.getElementById("fav-modal-counter"),
      favSaveBtn: document.getElementById("fav-modal-save"),
      favResetBtn: document.getElementById("fav-modal-reset"),
      noticeModal: document.getElementById("notice-modal"),
      noticeModalMeta: document.getElementById("notice-modal-meta"),
      noticeModalTitle: document.getElementById("notice-modal-title"),
      noticeModalBody: document.getElementById("notice-modal-body"),
      noticeModalFoot: document.getElementById("notice-modal-foot"),
      shortcutModal: document.getElementById("shortcut-modal"),
      shortcutList: document.getElementById("shortcut-modal-list"),
      shortcutTrigger: document.getElementById("shortcut-hint-btn"),
      toast: document.getElementById("toast")
    };

    let toastTimer = null;
    function showToast(msg) {
      el.toast.textContent = msg;
      el.toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.toast.hidden = true;
      }, 2400);
    }

    // 헤더 4대 메뉴 (최대 2뎁스) 렌더링
    function renderHeaderNav() {
      el.navDesktop.innerHTML = NAV_GROUPS.map(
        (group) => `
        <div class="nav-group" data-nav-group="${escapeHtml(group.id)}">
          <button type="button" class="nav-trigger" aria-expanded="false">
            <span>${escapeHtml(group.label)}</span>
            <span class="nav-chevron" aria-hidden="true">${icon("chevron")}</span>
          </button>
          <div class="nav-dropdown" role="menu">
            ${group.items
              .map(
                (item) => `
                <button
                  type="button"
                  role="menuitem"
                  class="nav-sub-item ${item.highlight ? "is-highlight" : ""}"
                  data-nav-route="${escapeHtml(item.id)}"
                >
                  <span class="nav-sub-top">
                    <strong>${escapeHtml(item.label)}</strong>
                    ${item.highlight ? `<span class="nav-sub-badge">주요</span>` : ""}
                  </span>
                  <small>${escapeHtml(item.desc)}</small>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `
      ).join("");

      el.mobileNav.innerHTML = NAV_GROUPS.map(
        (group) => `
        <div class="mobile-nav-group">
          <div class="mobile-nav-title">${escapeHtml(group.label)}</div>
          <div class="mobile-nav-links">
            ${group.items
              .map(
                (item) => `
                <button type="button" class="mobile-nav-item" data-nav-route="${escapeHtml(item.id)}">
                  ${escapeHtml(item.label)}
                  ${item.highlight ? `<span class="nav-sub-badge">주요</span>` : ""}
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `
      ).join("");
    }

    function closeAllDropdowns() {
      el.navDesktop.querySelectorAll(".nav-group.open").forEach((g) => {
        g.classList.remove("open");
        g.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
      });
      el.mobileNav.hidden = true;
      el.mobileMenuBtn.setAttribute("aria-expanded", "false");

      const searchDropdown = document.getElementById("search-dropdown");
      if (searchDropdown) searchDropdown.hidden = true;
      const searchInput = document.getElementById("global-search");
      if (searchInput) searchInput.setAttribute("aria-expanded", "false");
    }

    // SPA 화면 라우터
    function navigate(route, params) {
      closeAllDropdowns();

      if (route === "notices") {
        state.route = "home";
        state.routeParams = null;
        renderView();
        setTimeout(() => {
          document.getElementById("home-notices-anchor")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
        return;
      }

      if (route === "faq") {
        state.route = "manual";
        state.routeParams = { tab: "faq" };
      } else {
        state.route = route || "home";
        state.routeParams = params || null;
      }

      renderView();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const ctx = {
      state,
      navigate,
      showToast,
      openFavModal,
      openNoticeModal,
      addAbsence(item) {
        state.absences = [item, ...state.absences];
        saveStore(STORAGE_ABSENCES, state.absences);
      },
      advanceAbsence(id) {
        state.absences = state.absences.map((a) =>
          a.id === id && a.statusIndex < 2 ? Object.assign({}, a, { statusIndex: a.statusIndex + 1 }) : a
        );
        saveStore(STORAGE_ABSENCES, state.absences);
        showToast("공결 처리 상태가 다음 단계로 업데이트되었습니다.");
      },
      toggleCourseEnroll(code) {
        state.openCourses = state.openCourses.map((c) => {
          if (c.code !== code) return c;
          const next = !c.enrolled;
          showToast(next ? `'${c.name}' 수강신청이 완료되었습니다.` : `'${c.name}' 수강신청을 취소했습니다.`);
          return Object.assign({}, c, { enrolled: next });
        });
      }
    };

    function renderView() {
      // 활성 헤더 표시
      el.navDesktop.querySelectorAll(".nav-group").forEach((g) => {
        const gObj = NAV_GROUPS.find((x) => x.id === g.dataset.navGroup);
        const match =
          gObj &&
          gObj.items.some(
            (item) => item.id === state.route || (state.route === "manual" && item.id === "manual")
          );
        g.classList.toggle("is-current", Boolean(match));
      });

      const r = state.route;
      if (r === "home") {
        App.views.renderHome(el.viewRoot, ctx);
      } else if (r === "manual") {
        App.views.renderManual(el.viewRoot, ctx, state.routeParams && state.routeParams.tab);
      } else if (r === "excused-absence") {
        App.views.renderExcusedAbsence(el.viewRoot, ctx);
      } else if (r === "curriculum") {
        App.views.renderCurriculum(el.viewRoot, ctx, state.routeParams);
      } else if (r === "calendar") {
        App.views.renderCalendar(el.viewRoot, ctx);
      } else if (r === "course-register") {
        App.views.renderCourseRegister(el.viewRoot, ctx);
      } else if (r === "grades") {
        App.views.renderGrades(el.viewRoot, ctx);
      } else if (r === "certificates") {
        App.views.renderCertificates(el.viewRoot, ctx);
      } else if (["scholarship", "facility", "campus-info", "extracurricular"].includes(r)) {
        App.views.renderSimpleService(el.viewRoot, ctx, r);
      } else {
        state.route = "home";
        App.views.renderHome(el.viewRoot, ctx);
      }
    }

    // ── 즐겨찾기(자주 찾는 메뉴 6개) 편집 모달 ─────────────────────────
    let draftFavs = [];

    function renderFavModalList() {
      const pinnable = FEATURES.filter((f) => f.pinnable);
      el.favCounter.textContent = `${draftFavs.length} / 6 선택됨`;
      el.favModalList.innerHTML = pinnable
        .map((f) => {
          const checked = draftFavs.includes(f.id);
          const disabled = !checked && draftFavs.length >= 6;
          return `
            <label class="fav-edit-row ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}">
              <input type="checkbox" value="${escapeHtml(f.id)}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""} />
              <span class="fav-edit-icon" aria-hidden="true">${icon(f.icon)}</span>
              <span class="fav-edit-text">
                <strong>${escapeHtml(f.title)}</strong>
                <small>${escapeHtml(f.shortDesc)}</small>
              </span>
            </label>
          `;
        })
        .join("");
    }

    function openFavModal() {
      draftFavs = state.favorites.slice();
      renderFavModalList();
      el.favModal.hidden = false;
    }

    function closeModals() {
      el.favModal.hidden = true;
      el.noticeModal.hidden = true;
      el.shortcutModal.hidden = true;
    }

    el.favModalList.addEventListener("change", (e) => {
      const cb = e.target.closest("input[type='checkbox']");
      if (!cb) return;
      const id = cb.value;
      if (cb.checked) {
        if (draftFavs.length < 6 && !draftFavs.includes(id)) draftFavs.push(id);
      } else {
        draftFavs = draftFavs.filter((x) => x !== id);
      }
      renderFavModalList();
    });

    el.favResetBtn.addEventListener("click", () => {
      draftFavs = DEFAULT_FAVORITES.slice();
      renderFavModalList();
    });

    el.favSaveBtn.addEventListener("click", () => {
      if (draftFavs.length === 0) {
        showToast("최소 1개 이상의 메뉴를 선택해 주세요.");
        return;
      }
      state.favorites = draftFavs.slice(0, 6);
      saveStore(STORAGE_FAVS, state.favorites);
      el.favModal.hidden = true;
      if (state.route === "home") renderView();
      showToast("자주 찾는 메뉴 설정을 저장했습니다.");
    });

    // ── 공지사항 상세 모달 ─────────────────────────────────────────────
    function openNoticeModal(noticeId) {
      const n = NOTICES.find((x) => x.id === noticeId);
      if (!n) return;
      const shortCampus = n.campus === "서울캠퍼스" ? "서울" : "ERICA";
      el.noticeModalMeta.innerHTML = `
        <span class="campus-badge" data-campus="${escapeHtml(shortCampus)}">${escapeHtml(n.campus)}</span>
        <span class="cat-badge">${escapeHtml(n.category)}</span>
        <span class="muted">${escapeHtml(n.writer)} · ${escapeHtml(n.date)}</span>
      `;
      el.noticeModalTitle.textContent = n.title;
      el.noticeModalBody.innerHTML = `
        <p class="modal-lead">${escapeHtml(n.summary)}</p>
        <ul class="modal-bullets">
          ${n.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      `;
      el.noticeModalFoot.innerHTML = `
        <button type="button" class="btn-outline" data-close-modal>닫기</button>
        <button type="button" class="btn-primary" id="notice-cta-go">${escapeHtml(n.ctaLabel)} →</button>
      `;

      document.getElementById("notice-cta-go").addEventListener("click", () => {
        el.noticeModal.hidden = true;
        navigate(n.ctaRoute, n.ctaParam ? { deptId: n.ctaParam } : null);
      });

      el.noticeModal.hidden = false;
    }

    // ── 단축키 안내 모달 (?) ───────────────────────────────────────────
    function openShortcutModal() {
      const featureMap = new Map(FEATURES.map((f) => [f.id, f]));
      const rows = [
        { key: "/", desc: "통합 검색창으로 바로 포커스" },
        ...state.favorites.slice(0, 6).map((id, idx) => {
          const f = featureMap.get(id);
          return { key: `Alt + ${idx + 1}`, desc: f ? `${f.title} 바로 열기` : "바로가기" };
        }),
        { key: "Esc", desc: "열려 있는 메뉴 · 검색창 · 모달 닫기" }
      ];

      el.shortcutList.innerHTML = rows
        .map(
          (r) => `
          <div class="shortcut-help-row">
            <span>${escapeHtml(r.desc)}</span>
            <kbd>${escapeHtml(r.key)}</kbd>
          </div>
        `
        )
        .join("");

      el.shortcutModal.hidden = false;
    }

    el.shortcutTrigger.addEventListener("click", openShortcutModal);

    // ── 전역 이벤트 위임 ───────────────────────────────────────────────
    el.navDesktop.addEventListener("click", (e) => {
      const trigger = e.target.closest(".nav-trigger");
      if (trigger) {
        const group = trigger.closest(".nav-group");
        const wasOpen = group.classList.contains("open");
        closeAllDropdowns();
        if (!wasOpen) {
          group.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
        }
      }
    });

    el.mobileMenuBtn.addEventListener("click", () => {
      const next = el.mobileNav.hidden;
      el.mobileNav.hidden = !next;
      el.mobileMenuBtn.setAttribute("aria-expanded", String(next));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".site-header")) {
        closeAllDropdowns();
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModals();
        return;
      }

      if (e.target.classList.contains("modal-backdrop")) {
        closeModals();
        return;
      }

      const manualBtn = e.target.closest("[data-open-manual]");
      if (manualBtn) {
        navigate("manual", { tab: manualBtn.dataset.openManual });
        return;
      }

      const navBtn = e.target.closest("[data-nav-route]");
      if (navBtn) {
        e.preventDefault();
        navigate(navBtn.dataset.navRoute);
        return;
      }

      const noticeBtn = e.target.closest("[data-open-notice]");
      if (noticeBtn) {
        openNoticeModal(noticeBtn.dataset.openNotice);
      }
    });

    // ── 숙련 사용자용 전역 키보드 단축키 (/, Alt+1~6, Esc) ──────────────
    function isEscapeKey(e) {
      return e.key === "Escape" || e.key === "Esc" || e.code === "Escape" || e.keyCode === 27;
    }

    function handleEscape(e) {
      if (!isEscapeKey(e)) return;
      closeModals();
      closeAllDropdowns();
      const searchInput = document.getElementById("global-search");
      if (searchInput && document.activeElement === searchInput) {
        searchInput.blur();
      }
    }

    document.addEventListener("keydown", (e) => {
      if (isEscapeKey(e)) {
        e.preventDefault();
        handleEscape(e);
        return;
      }

      const inEditable = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);

      if (e.key === "/" && !inEditable) {
        e.preventDefault();
        e.stopPropagation();
        closeModals();
        if (state.route !== "home") {
          navigate("home");
        }
        setTimeout(() => {
          const input = document.getElementById("global-search");
          if (input) {
            input.focus();
            input.select();
          }
        }, 0);
        return;
      }

      if (e.altKey && /^[1-6]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const targetId = state.favorites[idx];
        const feature = FEATURES.find((f) => f.id === targetId);
        if (feature) {
          e.preventDefault();
          closeModals();
          navigate(feature.route);
          showToast(`단축키 Alt+${idx + 1} · ${feature.title}`);
        }
      }
    });

    document.addEventListener("keyup", handleEscape);

    renderHeaderNav();
    renderView();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
