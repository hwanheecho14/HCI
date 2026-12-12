/**
 * 공통 유틸리티: 안전한 HTML 이스케이프, 일관된 미니멀 SVG 아이콘, 한글 초성·통합 검색, localStorage
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});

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

  function highlight(text, rawQuery) {
    const safe = escapeHtml(text);
    const q = (rawQuery || "").trim().replace(/^#/, "");
    if (!q || isChosungOnly(q)) return safe;
    const tokens = q.split(/\s+/).filter(Boolean);
    if (!tokens.length) return safe;
    const re = new RegExp("(" + tokens.map(escapeRegExp).join("|") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function loadStore(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStore(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 스토리지 비활성화 환경 무시
    }
  }

  function scoreMatch(fields, rawQuery) {
    const clean = (rawQuery || "").trim().replace(/^#/, "").toLowerCase();
    if (!clean) return 0;
    const tokens = clean.split(/\s+/).filter(Boolean);
    let sum = 0;

    for (const token of tokens) {
      let best = 0;
      const cho = isChosungOnly(token);
      const compact = token.replace(/\s+/g, "");

      for (const f of fields) {
        if (!f || !f.text) continue;
        const val = String(f.text).toLowerCase();
        const w = f.weight || 20;

        if (cho) {
          if (getChosung(val).replace(/\s+/g, "").includes(compact)) {
            best = Math.max(best, w * 0.85);
          }
        } else {
          if (val === token) best = Math.max(best, w * 1.4);
          else if (val.includes(token)) best = Math.max(best, w);
        }
      }
      if (best === 0) return 0;
      sum += best;
    }
    return sum;
  }

  function searchAll(rawQuery) {
    const q = (rawQuery || "").trim().replace(/^#/, "");
    if (!q) return { features: [], departments: [], notices: [] };

    const features = [];
    for (const f of App.data.FEATURES) {
      const s = scoreMatch(
        [
          { text: f.title, weight: 100 },
          { text: f.keywords.join(" "), weight: 80 },
          { text: f.shortDesc, weight: 40 },
          { text: f.group, weight: 30 }
        ],
        q
      );
      if (s > 0) features.push({ item: f, score: s });
    }
    features.sort((a, b) => b.score - a.score);

    const departments = [];
    for (const d of App.data.DEPARTMENTS) {
      const ds = scoreMatch(
        [
          { text: d.name, weight: 95 },
          { text: d.aliases.join(" "), weight: 85 },
          { text: d.college + " " + d.campus, weight: 45 },
          { text: "학과커리큘럼 커리큘럼 교육과정 이수체계도", weight: 65 }
        ],
        q
      );
      if (ds > 0) {
        departments.push({ dept: d, course: null, score: ds });
      }
      for (const c of d.courses) {
        const cs = scoreMatch(
          [
            { text: c.name, weight: 92 },
            { text: c.code, weight: 80 },
            { text: c.desc, weight: 30 }
          ],
          q
        );
        if (cs > 0) departments.push({ dept: d, course: c, score: cs });
      }
    }
    departments.sort((a, b) => b.score - a.score);

    const notices = [];
    for (const n of App.data.NOTICES) {
      const ns = scoreMatch(
        [
          { text: n.title, weight: 85 },
          { text: n.campus + " " + n.category, weight: 40 },
          { text: n.summary, weight: 30 }
        ],
        q
      );
      if (ns > 0) notices.push({ item: n, score: ns });
    }
    notices.sort((a, b) => b.score - a.score);

    return {
      features: features.slice(0, 5).map((x) => x.item),
      departments: departments.slice(0, 3),
      notices: notices.slice(0, 3).map((x) => x.item)
    };
  }

  const ICONS = {
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7"/><circle cx="17" cy="14" r="1"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/></svg>`,
    bus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6M16 6v6M2 12h20"/><rect x="3" y="4" width="18" height="14" rx="3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    help: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`
  };

  function icon(name) {
    return ICONS[name] || ICONS.file;
  }

  App.utils = {
    escapeHtml,
    highlight,
    loadStore,
    saveStore,
    searchAll,
    icon
  };
})(window);
