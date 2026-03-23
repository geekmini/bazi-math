import { useState, useMemo } from 'react';
import { useWidth } from './components/useWidth';
import { DI } from './components/shared';
import { computeBazi } from './calc/bazi';
import { analyzeStrength, deriveXiYong, countWx } from './calc/analysis';
import { analyzeCompat } from './calc/compat';
import PersonalTab from './components/PersonalTab';
import CompatTab from './components/CompatTab';
import MathTab from './components/MathTab';

export default function App() {
  const w = useWidth(),
    sm = w < 520;
  const [mode, setMode] = useState(0); // 0=个人, 1=合盘
  // 个人
  const [pY, spY] = useState(1992),
    [pM, spM] = useState(5),
    [pD, spD] = useState(11),
    [pH, spH] = useState(15);
  // 合盘
  const [aY, saY] = useState(1992),
    [aM, saM] = useState(5),
    [aD, saD] = useState(11),
    [aH, saH] = useState(15);
  const [bY, sbY] = useState(1995),
    [bM, sbM] = useState(3),
    [bD, sbD] = useState(20),
    [bH, sbH] = useState(10);

  // 个人计算
  const pBazi = useMemo(() => computeBazi(pY, pM, pD, pH), [pY, pM, pD, pH]);
  const pAna = useMemo(() => analyzeStrength(pBazi), [pBazi]);
  const pXi = useMemo(() => deriveXiYong(pAna), [pAna]);
  const pWx = useMemo(() => countWx(pBazi), [pBazi]);

  // 合盘计算 — 复用 computeBazi, analyzeStrength, deriveXiYong
  const cBaziA = useMemo(() => computeBazi(aY, aM, aD, aH), [aY, aM, aD, aH]);
  const cBaziB = useMemo(() => computeBazi(bY, bM, bD, bH), [bY, bM, bD, bH]);
  const cAnaA = useMemo(() => analyzeStrength(cBaziA), [cBaziA]);
  const cAnaB = useMemo(() => analyzeStrength(cBaziB), [cBaziB]);
  const comp = useMemo(
    () => analyzeCompat(cBaziA, cBaziB, cAnaA, cAnaB),
    [cBaziA, cBaziB, cAnaA, cAnaB],
  );

  const inp = {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 6,
    padding: '7px 8px',
    color: '#e8d5b7',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
    width: '100%',
    boxSizing: 'border-box',
  };
  const modes = ['个人排盘', '合盘', '数学原理'];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0c0c10',
        color: '#d4c5a9',
        fontFamily: "'Noto Serif SC','Source Han Serif SC',Georgia,serif",
        padding: sm ? '16px 10px' : '32px 24px',
      }}
    >
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: sm ? 16 : 24 }}>
          <h1
            style={{
              fontSize: sm ? 18 : 26,
              fontWeight: 300,
              letterSpacing: sm ? 2 : 5,
              color: '#e8d5b7',
              textShadow: '0 0 40px rgba(232,213,183,0.12)',
              margin: 0,
            }}
          >
            八字命理
          </h1>
          <p
            style={{
              fontSize: sm ? 9 : 11,
              opacity: 0.35,
              marginTop: 4,
              letterSpacing: 2,
            }}
          >
            BAZI · 排盘 · 喜用神 · 合盘
          </p>
        </div>

        {/* Mode switch */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 4,
            marginBottom: sm ? 14 : 22,
          }}
        >
          {modes.map((m, i) => (
            <button
              key={m}
              onClick={() => setMode(i)}
              style={{
                background:
                  mode === i ? 'rgba(232,213,183,0.12)' : 'transparent',
                border:
                  mode === i
                    ? '1px solid rgba(232,213,183,0.2)'
                    : '1px solid transparent',
                color: mode === i ? '#e8d5b7' : 'rgba(232,213,183,0.35)',
                padding: sm ? '6px 12px' : '8px 22px',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: sm ? 11 : 14,
                fontFamily: 'inherit',
                letterSpacing: sm ? 1 : 2,
                transition: 'all 0.2s',
                fontWeight: mode === i ? 600 : 400,
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {mode === 0 && (
          <>
            {/* 个人输入 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: sm ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
                gap: 6,
                marginBottom: 16,
              }}
            >
              {[
                ['年(公历)', pY, spY, 1900, 2100],
                ['月', pM, spM, 1, 12],
                ['日', pD, spD, 1, 31],
                ['时(0-23)', pH, spH, 0, 23],
              ].map(([l, v, fn, mn, mx]) => (
                <div
                  key={l}
                  style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                  <label style={{ fontSize: 8, opacity: 0.3 }}>{l}</label>
                  <DI value={v} onCommit={fn} min={mn} max={mx} style={inp} />
                </div>
              ))}
            </div>
            <PersonalTab
              bazi={pBazi}
              analysis={pAna}
              xiYong={pXi}
              wxc={pWx}
              hour={pH}
              sm={sm}
            />
          </>
        )}

        {mode === 1 && (
          <CompatTab
            bA={cBaziA}
            bB={cBaziB}
            aA={cAnaA}
            aB={cAnaB}
            comp={comp}
            valsA={[aY, aM, aD, aH]}
            setsA={[saY, saM, saD, saH]}
            valsB={[bY, bM, bD, bH]}
            setsB={[sbY, sbM, sbD, sbH]}
            sm={sm}
          />
        )}

        {mode === 2 && <MathTab sm={sm} />}

        <p
          style={{
            textAlign: 'center',
            fontSize: 8,
            opacity: 0.15,
            marginTop: 24,
            letterSpacing: 2,
          }}
        >
          四柱 · 十神 · 喜用神 · 合盘 · 循环群 Z₆₀
        </p>
      </div>
    </div>
  );
}
