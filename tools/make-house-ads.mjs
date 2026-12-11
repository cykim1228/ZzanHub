/*
 * 짠짠 서비스끼리 서로 알리는 배너 이미지를 만든다. 결과는 ads/house/<서비스>-728x90.png, -320x100.png.
 * 화면 선명도를 위해 두 배 크기(1456×180, 640×200)로 그린다.
 * 실행: MoyeoRock 처럼 sharp 가 깔린 곳에서
 *   node tools/make-house-ads.mjs        (ZzanHub 폴더에서. sharp 는 NODE_PATH 로 찾는다)
 * 글꼴은 이 컴퓨터에 깔린 Pretendard 를 쓴다.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const FONT = "Pretendard Variable, Pretendard, Noto Sans KR";

const dataUri = file => {
  const buf = readFileSync(path.join(root, "icons", file));
  return `data:${file.endsWith(".svg") ? "image/svg+xml" : "image/png"};base64,${buf.toString("base64")}`;
};

// 미픽은 알리지 않는다.
// ---------- 서비스마다 오른쪽 장식 (728×90 좌표, x 440~720) ----------
const deco = {
  // 모여락: 가능한 시간을 칠한 히트맵 칸. 가장 많이 겹친 칸 하나만 노랗게.
  moyeorock(w, h, small) {
    const cols = small ? 5 : 9, rows = 3, size = small ? 13 : 17, gap = small ? 4 : 5;
    const x0 = w - (small ? 14 : 56) - cols * (size + gap), y0 = (h - rows * (size + gap) + gap) / 2 + (small ? 20 : 6);
    const level = [[.15, .35, .55, .3, .15, .5, .25, .4, .2], [.3, .6, .9, 1, .7, .45, .8, .55, .3], [.2, .4, .65, .5, .3, .2, .5, .35, .15]];
    let out = "";
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const v = level[r][c + (small ? 2 : 0)];
      const best = r === 1 && c === (small ? 1 : 3);
      out += `<rect x="${x0 + c * (size + gap)}" y="${y0 + r * (size + gap)}" width="${size}" height="${size}" rx="${size * .28}"
        fill="${best ? "#FFC83D" : "#ffffff"}" fill-opacity="${best ? 1 : v * .85}"/>`;
    }
    return out;
  },
  // 짠내항공: 점선 항로와 비행기, 도시 칩
  "zzannae-air"(w, h, small) {
    if (small) return `<path d="M${w - 104} ${h - 12} Q ${w - 74} ${h - 58} ${w - 34} ${h - 40}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
      ${plane(w - 34, h - 41, .5, 15)}`;
    const chip = (x, y, t) => `<g><rect x="${x}" y="${y}" width="${t.length * 13 + 20}" height="24" rx="12" fill="#fff" fill-opacity=".16"/>
      <text x="${x + 10}" y="${y + 16.5}" font-family="${FONT}" font-size="12.5" font-weight="600" fill="#fff">${t}</text></g>`;
    return `<path d="M${w - 300} ${h - 14} C ${w - 240} ${h - 90} ${w - 170} ${h - 70} ${w - 100} ${h - 44}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/>
      ${plane(w - 96, h - 43, .7, 20)}
      ${chip(w - 290, 18, "후쿠오카")}${chip(w - 200, 56, "다낭")}${chip(w - 84, 58, "타이베이")}`;
  },
  // 짠딜: 기울어진 가격표 두 장
  zzandeal(w, h, small) {
    const tag = (x, y, s, rot, op) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op}">
      <path d="M-30 -20h34a8 8 0 0 1 6.2 2.9l14 17a8 8 0 0 1 0 10.2l-14 17A8 8 0 0 1 4 30h-34a8 8 0 0 1-8-8v-34a8 8 0 0 1 8-8z" fill="#fff" transform="translate(0 -5)"/>
      <circle cx="7" cy="0" r="5" fill="#1e8f5c"/>
      <path d="M-19 -13v20M-27 0l8 8 8-8" fill="none" stroke="#1e8f5c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if (small) return tag(w - 40, h - 30, .55, -18, .95);
    const bar = (x, y, wd, op) => `<rect x="${x}" y="${y}" width="${wd}" height="8" rx="4" fill="#fff" fill-opacity="${op}"/>`;
    return `<g>${bar(w - 330, 26, 120, .5)}${bar(w - 330, 42, 84, .28)}<text x="${w - 330}" y="72" font-family="${FONT}" font-size="15" font-weight="800" fill="#fff" fill-opacity=".9">₩9,900</text>
      <text x="${w - 268}" y="72" font-family="${FONT}" font-size="12" font-weight="500" fill="#fff" fill-opacity=".55" text-decoration="line-through">₩15,900</text></g>
      ${tag(w - 166, 52, .78, -18, .55)}${tag(w - 86, 50, 1, 14, 1)}`;
  },
};

function plane(x, y, s, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${45 + rot}) scale(${s})" fill="#fff">
    <path d="M0-33c4.2 0 6 7 6 13v36c0 5-3.5 9-6 11-2.5-2-6-6-6-11v-36c0-6 1.8-13 6-13z"/>
    <path d="M5-9l28 19v7L5 8zM-5-9l-28 19v7L-5 8z"/><path d="M4 15l11 8v5L4 25zM-4 15l-11 8v5L-4 25z"/></g>`;
}

const SERVICES = [
  { key: "moyeorock", name: "모여락", line: "친구들 시간 맞추기, 링크 하나면 끝", short: ["친구들 시간 맞추기,", "링크 하나면 끝"], icon: "moyeorock.png", from: "#ff8d75", to: "#f2604c" },
  { key: "zzannae-air", name: "짠내항공", line: "가까운 해외 왕복, 가장 싼 날부터", short: ["가까운 해외 왕복,", "가장 싼 날부터"], icon: "zzannae-air.svg", from: "#3a86f5", to: "#1458c9" },
  { key: "zzandeal", name: "짠딜", line: "흩어진 핫딜, 한곳에서 모아 보기", short: ["흩어진 핫딜,", "한곳에서 모아 보기"], icon: "zzandeal.svg", from: "#2aa56c", to: "#16764b" },
];

function banner(svc, w, h) {
  const small = w < 400;
  const icon = small ? 48 : 52, ix = small ? 16 : 22, iy = (h - icon) / 2;
  const tx = ix + icon + (small ? 12 : 16);
  const text = small
    ? `<text font-family="${FONT}" fill="#fff">
         <tspan x="${tx}" y="31" font-size="12" font-weight="600" fill-opacity=".8">${svc.name}</tspan>
         <tspan x="${tx}" y="55" font-size="17" font-weight="800">${svc.short[0]}</tspan>
         <tspan x="${tx}" y="77" font-size="17" font-weight="800">${svc.short[1]}</tspan></text>`
    : `<text font-family="${FONT}" fill="#fff">
         <tspan x="${tx}" y="38" font-size="13" font-weight="600" fill-opacity=".8">${svc.name}</tspan>
         <tspan x="${tx}" y="64" font-size="22" font-weight="800" letter-spacing="-.3">${svc.line}</tspan></text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${svc.from}"/><stop offset="1" stop-color="${svc.to}"/></linearGradient>
      <radialGradient id="glow" cx="1" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".22"/></filter>
      <clipPath id="iconClip"><rect x="${ix}" y="${iy}" width="${icon}" height="${icon}" rx="${icon * .27}"/></clipPath>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <circle cx="${w - (small ? 30 : 120)}" cy="${h + (small ? 10 : 30)}" r="${small ? 60 : 110}" fill="#fff" fill-opacity=".07"/>
    ${deco[svc.key](w, h, small)}
    <g filter="url(#shadow)"><rect x="${ix - 2}" y="${iy - 2}" width="${icon + 4}" height="${icon + 4}" rx="${icon * .3}" fill="#fff" fill-opacity=".9"/></g>
    <image href="${dataUri(svc.icon)}" x="${ix}" y="${iy}" width="${icon}" height="${icon}" clip-path="url(#iconClip)" preserveAspectRatio="xMidYMid slice"/>
    ${text}
  </svg>`;
}

for (const svc of SERVICES) {
  for (const [w, h] of [[728, 90], [320, 100]]) {
    const out = path.join(root, "ads", "house", `${svc.key}-${w}x${h}.png`);
    await sharp(Buffer.from(banner(svc, w, h)), { density: 144 }).resize(w * 2, h * 2).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(out);
    console.log(path.relative(root, out));
  }
}
