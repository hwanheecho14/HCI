/**
 * 한양대학교 공식 캐릭터 '하냥이' 절제된 컴포넌트
 * - 사용 영역을 3곳(메인 환영 안내, 이용 안내, 검색 결과 없음)으로 제한하여 행정 포털의 신뢰감 유지
 * - 추후 실제 PNG 이미지로 교체 시: assets/hanyangi.png 저장 후 HANYANGI_IMAGE_SRC만 변경
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.components = App.components || {};

  // 실제 공식 PNG 파일 경로 슬롯 (비워두면 깔끔한 SVG 플레이스홀더 사용)
  const HANYANGI_IMAGE_SRC = ""; // 예: "./assets/hanyangi.png"

  let uidSeq = 0;

  function renderSvgPlaceholder(size, mood) {
    const uid = ++uidSeq;
    const isEmpty = mood === "empty";
    const isGuide = mood === "guide";

    const eyes = isEmpty
      ? `
        <circle cx="44" cy="53" r="3.4" fill="#1F2937"/>
        <circle cx="66" cy="53" r="3.4" fill="#1F2937"/>
        <path d="M40 45 L47 47 M70 45 L63 47" stroke="#8C4F19" stroke-width="2" stroke-linecap="round"/>
      `
      : `
        <circle cx="44" cy="52" r="3.5" fill="#1F2937"/>
        <circle cx="45.2" cy="50.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="66" cy="52" r="3.5" fill="#1F2937"/>
        <circle cx="67.2" cy="50.8" r="1.1" fill="#FFFFFF"/>
      `;

    const mouth = isEmpty
      ? `<path d="M51 64.5 Q55 62.5 59 64.5" stroke="#3B2414" stroke-width="2" fill="none" stroke-linecap="round"/>`
      : `<path d="M55 61.5 L55 64 M55 64 Q51.5 66.5 49 64.2 M55 64 Q58.5 66.5 61 64.2" stroke="#3B2414" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;

    const badge = isGuide
      ? `<g transform="translate(78, 12)">
           <circle cx="10" cy="10" r="10" fill="#0E4A84" stroke="#FFFFFF" stroke-width="2"/>
           <text x="10" y="13.8" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700">i</text>
         </g>`
      : "";

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="한양대학교 캐릭터 하냥이">
        <defs>
          <radialGradient id="hy-mane-${uid}" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#C67A2C"/>
            <stop offset="100%" stop-color="#9A5618"/>
          </radialGradient>
          <radialGradient id="hy-face-${uid}" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FFE094"/>
            <stop offset="100%" stop-color="#F2BC52"/>
          </radialGradient>
        </defs>
        <g fill="url(#hy-mane-${uid})">
          <circle cx="55" cy="22" r="13.5"/>
          <circle cx="74" cy="27" r="13.5"/>
          <circle cx="86" cy="43" r="13.5"/>
          <circle cx="85" cy="62" r="13.5"/>
          <circle cx="72" cy="76" r="13.5"/>
          <circle cx="55" cy="80" r="13.5"/>
          <circle cx="38" cy="76" r="13.5"/>
          <circle cx="25" cy="62" r="13.5"/>
          <circle cx="24" cy="43" r="13.5"/>
          <circle cx="36" cy="27" r="13.5"/>
          <circle cx="55" cy="51" r="31"/>
        </g>
        <circle cx="32" cy="31" r="9" fill="#F2BC52" stroke="#9A5618" stroke-width="1.8"/>
        <circle cx="32" cy="31" r="4.5" fill="#FFECBE"/>
        <circle cx="78" cy="31" r="9" fill="#F2BC52" stroke="#9A5618" stroke-width="1.8"/>
        <circle cx="78" cy="31" r="4.5" fill="#FFECBE"/>

        <path d="M30 88 C34 75, 76 75, 80 88 L83 102 C71 106, 39 106, 27 102 Z" fill="#0E4A84"/>
        <path d="M36 79 C46 84, 64 84, 74 79 L76 87 C65 92, 45 92, 34 87 Z" fill="#092E54"/>
        <text x="55" y="99" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700" letter-spacing="0.4">HY</text>

        <circle cx="55" cy="53" r="26" fill="url(#hy-face-${uid})"/>
        <ellipse cx="36.5" cy="59" rx="4.6" ry="2.8" fill="#EF7D72" opacity="0.42"/>
        <ellipse cx="73.5" cy="59" rx="4.6" ry="2.8" fill="#EF7D72" opacity="0.42"/>
        ${eyes}
        <ellipse cx="55" cy="61" rx="9" ry="6.4" fill="#FFF7E4"/>
        <path d="M51.2 58 C51.2 56.6, 58.8 56.6, 58.8 58 C58.8 59.8, 55 61.6, 55 61.6 C55 61.6, 51.2 59.8, 51.2 58 Z" fill="#3B2414"/>
        ${mouth}
        ${badge}
      </svg>
    `;
  }

  function renderHanyangi(options) {
    const size = (options && options.size) || 64;
    const mood = (options && options.mood) || "welcome";
    const svg = renderSvgPlaceholder(size, mood);

    if (!HANYANGI_IMAGE_SRC) {
      return `<div class="hanyangi-slot" style="width:${size}px;height:${size}px" data-placeholder="hanyangi.png">${svg}</div>`;
    }

    return `
      <div class="hanyangi-slot" style="width:${size}px;height:${size}px">
        <img
          src="${HANYANGI_IMAGE_SRC}"
          alt="한양대학교 캐릭터 하냥이"
          width="${size}"
          height="${size}"
          class="hanyangi-img"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
        />
        <span style="display:none">${svg}</span>
      </div>
    `;
  }

  App.components.hanyangi = {
    IMAGE_SRC: HANYANGI_IMAGE_SRC,
    render: renderHanyangi
  };
})(window);
