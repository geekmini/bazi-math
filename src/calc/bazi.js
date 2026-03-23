function gregorianToJDN(y, m, d) {
  const a = Math.floor((14 - m) / 12),
    y1 = y + 4800 - a,
    m1 = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * m1 + 2) / 5) +
    365 * y1 +
    Math.floor(y1 / 4) -
    Math.floor(y1 / 100) +
    Math.floor(y1 / 400) -
    32045
  );
}

function dateToJDE(y, m, d, h = 12) {
  return gregorianToJDN(y, m, d) - 0.5 + h / 24;
}

function solarLon(jde) {
  const T = (jde - 2451545) / 36525,
    M = ((357.5291092 + 35999.0502909 * T) * Math.PI) / 180,
    L0 = (280.46646 + 36000.76983 * T) % 360,
    C =
      (1.9146 - 0.004817 * T) * Math.sin(M) +
      0.019993 * Math.sin(2 * M) +
      0.00029 * Math.sin(3 * M);
  let l = (L0 + C) % 360;
  return l < 0 ? l + 360 : l;
}

function findJDE(year, tgt) {
  const bm = Math.floor(tgt / 30),
    em = ((bm + 3) % 12) + 1;
  let lo = dateToJDE(year, em, 1) - 35,
    hi = lo + 70;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    let df = solarLon(mid) - tgt;
    if (df > 180) df -= 360;
    if (df < -180) df += 360;
    if (Math.abs(df) < 5e-5) return mid;
    df > 0 ? (hi = mid) : (lo = mid);
  }
  return (lo + hi) / 2;
}

export const JIE_L = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285];
export const JIE_N = [
  '立春',
  '惊蛰',
  '清明',
  '立夏',
  '芒种',
  '小暑',
  '立秋',
  '白露',
  '寒露',
  '立冬',
  '大雪',
  '小寒',
];

function getMonth(y, m, d, h) {
  const j = dateToJDE(y, m, d, h),
    ts = [];
  for (const yr of [y - 1, y, y + 1])
    JIE_L.forEach((l, i) => {
      try {
        ts.push({ jde: findJDE(yr, l), idx: i });
      } catch { /* intentionally ignored */ }
    });
  ts.sort((a, b) => a.jde - b.jde);
  let mi = 11;
  for (let i = ts.length - 1; i >= 0; i--)
    if (j >= ts[i].jde) {
      mi = ts[i].idx;
      break;
    }
  return mi;
}

function s2sb(idx) {
  const i = ((idx % 60) + 60) % 60;
  return { stem: i % 10, branch: i % 12 };
}

function yP(y) {
  return {
    stem: (((y - 4) % 10) + 10) % 10,
    branch: (((y - 4) % 12) + 12) % 12,
  };
}

function mP(ys, mi) {
  return { stem: (ys * 2 + 2 + mi) % 10, branch: (mi + 2) % 12 };
}

function dP(y, m, d) {
  return s2sb((((gregorianToJDN(y, m, d) - 2451551) % 60) + 60) % 60);
}

export function hZ(h) {
  return Math.floor(((h + 1) % 24) / 2);
}

function hP(ds, h) {
  const b = hZ(h);
  return { stem: (ds * 2 + b) % 10, branch: b };
}

export function computeBazi(y, m, d, h) {
  const mi = (() => {
      try {
        return getMonth(y, m, d, h);
      } catch {
        return (m - 2 + 12) % 12;
      }
    })(),
    eY = (() => {
      try {
        return dateToJDE(y, m, d, h) < findJDE(y, 315) ? y - 1 : y;
      } catch {
        return y;
      }
    })(),
    yp = yP(eY),
    mp = mP(yp.stem, mi),
    dp = dP(y, m, d),
    hp = hP(dp.stem, h);
  return { year: yp, month: mp, day: dp, hour: hp, monthIdx: mi };
}
