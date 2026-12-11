/**
 * 공통 유틸리티: 안전한 HTML 이스케이프, 일관된 SVG 아이콘, 한글 초성 · 멀티도메인 통합 검색
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.utils = HYPortal.utils || {};

  const CHOSUNG = [
    "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ",
    "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
  ];

  function getChosung(text) {
    let out = "";
    const str = String(text || "");
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code >= 0xac00 && code <= 0xd7a3) {
        out += CHOSUNG[Math.floor((code - 0xac00) / 588)];
      } else {
        out += str[i];
      }
    }
    return out;
  }

  function isChosungOnly(text) {
    return /^[ㄱ-ㅎ\s]+$/.test(text);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, rawQuery) {
    const safe = escapeHtml(text);
    const query = (rawQuery || "").trim();
    if (!query || isChosungOnly(query)) return safe;
    const tokens = query.split(/\s+/).filter(Boolean);
    if (!tokens.length) return safe;
    const regex = new RegExp("(" + tokens.map(escapeRegExp).join("|") + ")", "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  function loadStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 스토리지 비활성화 환경 무시
    }
  }

  // 토큰 기반 한국어·초성 매칭 점수
  function scoreFields(fields, rawQuery) {
    const query = (rawQuery || "").trim().toLowerCase();
    if (!query) return 1;
    const tokens = query.split(/\s+/).filter(Boolean);
    let total = 0;

    for (const token of tokens) {
      let best = 0;
      const chosungMode = isChosungOnly(token);
      const compactToken = token.replace(/\s+/g, "");

      for (const field of fields) {
        if (!field || !field.value) continue;
        const val = String(field.value).toLowerCase();
        const weight = field.weight || 20;

        if (chosungMode) {
          const valCho = getChosung(val).replace(/\s+/g, "");
          if (valCho.includes(compactToken)) {
            best = Math.max(best, weight * 0.85);
          }
        } else {
          if (val === token) {
            best = Math.max(best, weight * 1.4);
          } else if (val.includes(token)) {
            best = Math.max(best, weight);
          }
        }
      }

      if (best === 0) return 0;
      total += best;
    }

    return total;
  }

  function searchMenus(rawQuery) {
    const menus = HYPortal.data.MENUS;
    const catMap = new Map(HYPortal.data.CATEGORIES.map((c) => [c.id, c.name]));
    const results = [];

    for (const menu of menus) {
      const s = scoreFields(
        [
          { value: menu.title, weight: 100 },
          { value: menu.shortLabel, weight: 95 },
          { value: (menu.keywords || []).join(" "), weight: 72 },
          { value: menu.description, weight: 38 },
          { value: catMap.get(menu.category) || "", weight: 34 },
          { value: menu.legacyPath, weight: 22 },
          { value: menu.action, weight: 18 }
        ],
        rawQuery
      );
      if (s > 0) {
        results.push({ menu, score: s + (menu.hasGuide ? 8 : 0) + (menu.featured ? 4 : 0) });
      }
    }

    if ((rawQuery || "").trim()) {
      results.sort((a, b) => b.score - a.score);
    }
    return results.map((r) => r.menu);
  }

  function searchUnified(rawQuery) {
    const query = (rawQuery || "").trim();
    if (!query) {
      return { menus: [], guides: [], curriculum: [], notices: [] };
    }

    const matchedMenus = searchMenus(query);
    const guides = matchedMenus.filter((m) => m.hasGuide).slice(0, 3);
    const menus = matchedMenus.slice(0, 5);

    const curriculum = [];
    for (const dept of HYPortal.data.CURRICULUM_DEPARTMENTS) {
      const deptScore = scoreFields(
        [
          { value: dept.name, weight: 95 },
          { value: dept.college, weight: 55 },
          { value: dept.campus, weight: 35 },
          { value: dept.aliases.join(" "), weight: 80 },
          { value: "커리큘럼 이수체계도 교육과정 로드맵", weight: 65 }
        ],
        query
      );
      if (deptScore > 0) {
        curriculum.push({
          kind: "dept",
          dept,
          score: deptScore,
          title: `${dept.name} 이수체계도`,
          meta: `${dept.campus} · ${dept.college} · ${dept.courses.length}개 주요 교과`
        });
      }

      for (const course of dept.courses) {
        const cScore = scoreFields(
          [
            { value: course.name, weight: 98 },
            { value: course.code, weight: 85 },
            { value: course.track, weight: 55 },
            { value: course.desc, weight: 32 },
            { value: dept.name + " 커리큘럼 이수체계", weight: 25 }
          ],
          query
        );
        if (cScore > 0) {
          curriculum.push({
            kind: "course",
            dept,
            course,
            score: cScore,
            title: `${course.name} (${course.code})`,
            meta: `${dept.name} · ${course.year}학년 ${course.semester} · ${course.type}`
          });
        }
      }
    }
    curriculum.sort((a, b) => b.score - a.score);

    const notices = [];
    for (const notice of HYPortal.data.NOTICES) {
      const nScore = scoreFields(
        [
          { value: notice.title, weight: 90 },
          { value: notice.topic + " " + notice.campus, weight: 45 },
          { value: notice.summary, weight: 35 }
        ],
        query
      );
      if (nScore > 0) notices.push({ notice, score: nScore });
    }
    notices.sort((a, b) => b.score - a.score);

    return {
      menus,
      guides,
      curriculum: curriculum.slice(0, 4),
      notices: notices.slice(0, 3).map((n) => n.notice)
    };
  }

  // 시각적 일관성을 위한 미니멀 스트로크 SVG 아이콘 세트
  const ICONS = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7"/><circle cx="17" cy="14" r="1"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    megaphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    guide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
  };

  function icon(name) {
    return ICONS[name] || ICONS.grid;
  }

  HYPortal.utils = {
    getChosung,
    isChosungOnly,
    escapeHtml,
    highlightText,
    loadStorage,
    saveStorage,
    searchMenus,
    searchUnified,
    icon
  };
})(window);
