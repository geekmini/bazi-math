import {
  天干,
  地支,
  五行,
  干五行,
  支五行,
  十神名,
  藏干,
  旺衰表,
  POS_W,
} from '../constants';

export function getTenGod(dmWx, dmYy, otherWx, otherYy) {
  const d = (((otherWx - dmWx) % 5) + 5) % 5,
    s = dmYy === otherYy ? 0 : 1;
  return { name: 十神名[d][s], distance: d };
}

export function analyzeStrength(bazi) {
  const dm = bazi.day.stem,
    dmWx = 干五行[dm],
    dmYy = dm % 2,
    mB = bazi.month.branch,
    sF = 旺衰表[支五行[mB]][dmWx];
  const els = [
    { t: 's', s: bazi.year.stem, p: 'yearStem' },
    { t: 'b', b: bazi.year.branch, p: 'yearBranch' },
    { t: 's', s: bazi.month.stem, p: 'monthStem' },
    { t: 'b', b: bazi.month.branch, p: 'monthBranch' },
    { t: 'b', b: bazi.day.branch, p: 'dayBranch' },
    { t: 's', s: bazi.hour.stem, p: 'hourStem' },
    { t: 'b', b: bazi.hour.branch, p: 'hourBranch' },
  ];
  let help = 0,
    hurt = 0;
  const details = [];
  for (const el of els) {
    const pw = POS_W[el.p];
    if (el.t === 's') {
      const wx = 干五行[el.s],
        yy = el.s % 2,
        sf = 旺衰表[支五行[mB]][wx],
        god = getTenGod(dmWx, dmYy, wx, yy),
        sc = 1 * pw * sf,
        isH = god.distance === 0 || god.distance === 4;
      isH ? (help += sc) : (hurt += sc);
      details.push({
        char: 天干[el.s],
        wx: 五行[wx],
        god: god.name,
        score: sc.toFixed(2),
        isHelp: isH,
        formula: `1×${pw}×${sf.toFixed(1)}`,
      });
    } else {
      for (const h of 藏干[el.b]) {
        const wx = 干五行[h.g],
          yy = h.g % 2,
          sf = 旺衰表[支五行[mB]][wx],
          god = getTenGod(dmWx, dmYy, wx, yy),
          sc = h.w * pw * sf,
          isH = god.distance === 0 || god.distance === 4;
        isH ? (help += sc) : (hurt += sc);
        details.push({
          char: `${地支[el.b]}藏${天干[h.g]}`,
          wx: 五行[wx],
          god: god.name,
          score: sc.toFixed(2),
          isHelp: isH,
          formula: `${h.w}×${pw}×${sf.toFixed(1)}`,
        });
      }
    }
  }
  const total = help + hurt,
    ratio = total > 0 ? help / total : 0.5;
  let strength = '中和';
  if (ratio > 0.5) strength = '身强';
  else if (ratio < 0.4) strength = '身弱';
  return { dmWx, dmYy, help, hurt, ratio, strength, sF, details };
}

export function deriveXiYong(a) {
  const { dmWx, strength, ratio } = a,
    生我 = (dmWx + 4) % 5,
    同我 = dmWx,
    我生 = (dmWx + 1) % 5,
    我克 = (dmWx + 2) % 5,
    克我 = (dmWx + 3) % 5;
  if (strength === '身弱')
    return {
      用: [生我],
      喜: [同我],
      忌: [克我, 我克],
      仇: [我生],
      rel: { 生我, 同我, 我生, 我克, 克我 },
    };
  if (strength === '身强')
    return {
      用: [我克],
      喜: [我生, 克我],
      忌: [同我, 生我],
      仇: [],
      rel: { 生我, 同我, 我生, 我克, 克我 },
    };
  return ratio > 0.5
    ? {
        用: [我生],
        喜: [克我],
        忌: [同我],
        仇: [生我],
        rel: { 生我, 同我, 我生, 我克, 克我 },
      }
    : {
        用: [生我],
        喜: [同我],
        忌: [克我],
        仇: [我生],
        rel: { 生我, 同我, 我生, 我克, 克我 },
      };
}

export function countWx(bazi) {
  const c = {};
  五行.forEach((w) => (c[w] = 0));
  [bazi.year, bazi.month, bazi.day, bazi.hour].forEach((p) => {
    c[五行[干五行[p.stem]]]++;
    c[五行[支五行[p.branch]]]++;
  });
  return c;
}
