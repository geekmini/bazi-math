import { 五行 } from '../constants';
import { getTenGod, deriveXiYong, countWx } from './analysis';

export const 六合名 = {
  '0,1': '子丑合(土)',
  '1,0': '子丑合(土)',
  '2,11': '寅亥合(木)',
  '11,2': '寅亥合(木)',
  '3,10': '卯戌合(火)',
  '10,3': '卯戌合(火)',
  '4,9': '辰酉合(金)',
  '9,4': '辰酉合(金)',
  '5,8': '巳申合(水)',
  '8,5': '巳申合(水)',
  '6,7': '午未合(火)',
  '7,6': '午未合(火)',
};
export const 六冲名 = {
  '0,6': '子午冲',
  '6,0': '子午冲',
  '1,7': '丑未冲',
  '7,1': '丑未冲',
  '2,8': '寅申冲',
  '8,2': '寅申冲',
  '3,9': '卯酉冲',
  '9,3': '卯酉冲',
  '4,10': '辰戌冲',
  '10,4': '辰戌冲',
  '5,11': '巳亥冲',
  '11,5': '巳亥冲',
};
export const 干合名 = {
  '0,5': '甲己合(土)',
  '5,0': '甲己合(土)',
  '1,6': '乙庚合(金)',
  '6,1': '乙庚合(金)',
  '2,7': '丙辛合(水)',
  '7,2': '丙辛合(水)',
  '3,8': '丁壬合(木)',
  '8,3': '丁壬合(木)',
  '4,9': '戊癸合(火)',
  '9,4': '戊癸合(火)',
};

export function analyzeCompat(bA, bB, aA, aB) {
  const godAB = getTenGod(aA.dmWx, aA.dmYy, aB.dmWx, aB.dmYy),
    godBA = getTenGod(aB.dmWx, aB.dmYy, aA.dmWx, aA.dmYy);
  const dayHe = Math.abs(bA.day.stem - bB.day.stem) === 5;
  const xiA = deriveXiYong(aA),
    xiB = deriveXiYong(aB);
  const wcA = countWx(bA),
    wcB = countWx(bB);
  const bHelpsA = [...xiA.用, ...xiA.喜].filter(
    (wx) => wcB[五行[wx]] >= 2,
  ).length;
  const aHelpsB = [...xiB.用, ...xiB.喜].filter(
    (wx) => wcA[五行[wx]] >= 2,
  ).length;
  const brA = [bA.year.branch, bA.month.branch, bA.day.branch, bA.hour.branch];
  const brB = [bB.year.branch, bB.month.branch, bB.day.branch, bB.hour.branch];
  const pn = ['年支', '月支', '日支', '时支'];
  const 合s = [],
    冲s = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const k = `${brA[i]},${brB[j]}`;
      if (六合名[k]) 合s.push({ a: pn[i], b: pn[j], name: 六合名[k] });
      if (六冲名[k]) 冲s.push({ a: pn[i], b: pn[j], name: 六冲名[k] });
    }
  const stA = [bA.year.stem, bA.month.stem, bA.day.stem, bA.hour.stem],
    stB = [bB.year.stem, bB.month.stem, bB.day.stem, bB.hour.stem];
  const spn = ['年干', '月干', '日干', '时干'],
    干合s = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const k = `${stA[i]},${stB[j]}`;
      if (干合名[k]) 干合s.push({ a: spn[i], b: spn[j], name: 干合名[k] });
    }
  let score = 50;
  if (godAB.distance === 2 || godAB.distance === 3) score += 8;
  else if (godAB.distance === 4) score += 5;
  else if (godAB.distance === 0) score += 3;
  else score += 2;
  if (dayHe) score += 15;
  score += 合s.length * 6;
  score -= 冲s.length * 5;
  score += 干合s.length * 5;
  score += (bHelpsA + aHelpsB) * 5;
  if (aA.dmYy !== aB.dmYy) score += 4;
  score = Math.min(100, Math.max(0, score));
  return {
    godAB,
    godBA,
    dayHe,
    xiA,
    xiB,
    wcA,
    wcB,
    bHelpsA,
    aHelpsB,
    合s,
    冲s,
    干合s,
    score,
  };
}
