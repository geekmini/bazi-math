import {
  天干,
  地支,
  五行,
  五行色,
  干五行,
  支五行,
  生肖,
  十神色,
  十神合盘,
} from '../constants';
import { 干合名 } from '../calc/compat';
import { DI } from './shared';

function PersonInput({ label, color, vals, sets, sm }) {
  const inp = {
    background: 'rgba(255,255,255,0.08)',
    border: `1px solid ${color}33`,
    borderRadius: 6,
    padding: '6px 8px',
    color: '#e8d5b7',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
    width: '100%',
    boxSizing: 'border-box',
  };
  return (
    <div style={{ flex: '1 1 0', minWidth: sm ? 0 : 200 }}>
      <div
        style={{
          fontSize: 12,
          color,
          fontWeight: 600,
          marginBottom: 8,
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
        {[
          ['年', vals[0], sets[0], 1900, 2100],
          ['月', vals[1], sets[1], 1, 12],
          ['日', vals[2], sets[2], 1, 31],
          ['时', vals[3], sets[3], 0, 23],
        ].map(([l, v, fn, mn, mx]) => (
          <div
            key={l}
            style={{ display: 'flex', flexDirection: 'column', gap: 1 }}
          >
            <label style={{ fontSize: 8, opacity: 0.3 }}>{l}</label>
            <DI value={v} onCommit={fn} min={mn} max={mx} style={inp} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ScoreRing({ score, sm }) {
  const size = sm ? 85 : 105,
    r = (size - 12) / 2,
    circ = 2 * Math.PI * r,
    pct = score / 100;
  const color = score >= 75 ? '#3da96e' : score >= 55 ? '#d4a017' : '#e74c3c';
  const label =
    score >= 80
      ? '上佳'
      : score >= 65
        ? '良好'
        : score >= 50
          ? '一般'
          : '需磨合';
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={6}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: sm ? 22 : 28, fontWeight: 700, color }}>
          {score}
        </span>
        <span style={{ fontSize: sm ? 9 : 10, opacity: 0.4 }}>{label}</span>
      </div>
    </div>
  );
}

function MiniRow({ bazi, label, color, analysis, sm }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: 11, color, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 10, opacity: 0.4 }}>
          {天干[bazi.day.stem]}({五行[analysis.dmWx]})·{analysis.strength}
        </span>
        <span style={{ fontSize: 10, opacity: 0.3 }}>
          {生肖[bazi.year.branch]}年
        </span>
      </div>
      <div
        style={{ display: 'flex', gap: sm ? 8 : 14, justifyContent: 'center' }}
      >
        {[bazi.year, bazi.month, bazi.day, bazi.hour].map((p, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <span
              style={{
                fontSize: sm ? 16 : 20,
                fontWeight: 700,
                color: 五行色[五行[干五行[p.stem]]],
                lineHeight: 1.2,
              }}
            >
              {天干[p.stem]}
            </span>
            <span
              style={{
                fontSize: sm ? 16 : 20,
                fontWeight: 700,
                color: 五行色[五行[支五行[p.branch]]],
                lineHeight: 1.2,
              }}
            >
              {地支[p.branch]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompatTab({ bA, bB, aA, aB, comp, valsA, setsA, valsB, setsB, sm }) {
  return (
    <>
      <div
        style={{
          display: 'flex',
          gap: sm ? 8 : 16,
          marginBottom: 18,
          flexDirection: sm ? 'column' : 'row',
        }}
      >
        <PersonInput
          label="甲方 (公历)"
          color="#e67e22"
          vals={valsA}
          sets={setsA}
          sm={sm}
        />
        <PersonInput
          label="乙方 (公历)"
          color="#9b59b6"
          vals={valsB}
          sets={setsB}
          sm={sm}
        />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: sm ? 12 : 20,
          marginBottom: 18,
          flexDirection: sm ? 'column' : 'row',
        }}
      >
        <ScoreRing score={comp.score} sm={sm} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <MiniRow
            bazi={bA}
            label="甲方"
            color="#e67e22"
            analysis={aA}
            sm={sm}
          />
          <MiniRow
            bazi={bB}
            label="乙方"
            color="#9b59b6"
            analysis={aB}
            sm={sm}
          />
        </div>
      </div>
      {/* 日主关系 */}
      <div
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 10,
          padding: sm ? 12 : 16,
          border: '1px solid rgba(255,255,255,0.05)',
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 11, opacity: 0.4, marginBottom: 8 }}>
          日主关系 — 你们眼中的彼此
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: sm ? 8 : 16,
          }}
        >
          {[
            [comp.godAB, bA.day.stem, bB.day.stem],
            [comp.godBA, bB.day.stem, bA.day.stem],
          ].map(([god, a, b], i) => (
            <div key={i}>
              <div style={{ fontSize: 10, opacity: 0.4, marginBottom: 3 }}>
                {天干[a]}看{天干[b]}
              </div>
              <div
                style={{
                  fontSize: sm ? 14 : 16,
                  fontWeight: 700,
                  color: 十神色[god.name],
                }}
              >
                {god.name}
              </div>
              <div
                style={{
                  fontSize: sm ? 9 : 10,
                  opacity: 0.5,
                  lineHeight: 1.5,
                  marginTop: 3,
                }}
              >
                {十神合盘[god.name]}
              </div>
            </div>
          ))}
        </div>
        {comp.dayHe && (
          <div
            style={{
              marginTop: 10,
              padding: '6px 10px',
              borderRadius: 6,
              background: 'rgba(61,169,110,0.1)',
              border: '1px solid rgba(61,169,110,0.2)',
              fontSize: sm ? 10 : 11,
            }}
          >
            <span style={{ color: '#3da96e', fontWeight: 600 }}>日干相合!</span>
            <span style={{ opacity: 0.6 }}>
              {' '}
              {干合名[`${bA.day.stem},${bB.day.stem}`]?.split('(')[0]} —
              最强吸引信号, 像天生有根线把两人牵在一起。
            </span>
          </div>
        )}
      </div>
      {/* 合冲 */}
      {comp.合s.length > 0 || comp.冲s.length > 0 || comp.干合s.length > 0 ? (
        <div
          style={{
            background: 'rgba(255,255,255,0.03)',
            borderRadius: 10,
            padding: sm ? 12 : 16,
            border: '1px solid rgba(255,255,255,0.05)',
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 11, opacity: 0.4, marginBottom: 8 }}>
            合冲分析 — 两人之间的「化学反应」
          </div>
          {comp.干合s.map((h, i) => (
            <div
              key={'g' + i}
              style={{
                fontSize: sm ? 10 : 11,
                color: '#3da96e',
                marginBottom: 3,
              }}
            >
              ✦ 甲{h.a}×乙{h.b}: <b>{h.name}</b> — 能量融合, 深层默契
            </div>
          ))}
          {comp.合s.map((h, i) => (
            <div
              key={'h' + i}
              style={{
                fontSize: sm ? 10 : 11,
                color: '#3da96e',
                marginBottom: 3,
              }}
            >
              ✦ 甲{h.a}×乙{h.b}: <b>{h.name}</b> — 天然亲和
            </div>
          ))}
          {comp.冲s.map((h, i) => (
            <div
              key={'c' + i}
              style={{
                fontSize: sm ? 10 : 11,
                color: '#e74c3c',
                marginBottom: 3,
              }}
            >
              ✧ 甲{h.a}×乙{h.b}: <b>{h.name}</b> — 对抗张力, 需要磨合
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            background: 'rgba(255,255,255,0.03)',
            borderRadius: 10,
            padding: sm ? 12 : 16,
            border: '1px solid rgba(255,255,255,0.05)',
            marginBottom: 12,
            fontSize: 11,
            opacity: 0.4,
          }}
        >
          无明显合冲, 关系比较平淡, 不易冲突但化学反应也少。
        </div>
      )}
      {/* 喜用互补 */}
      <div
        style={{
          background: 'rgba(52,152,219,0.06)',
          borderRadius: 10,
          padding: sm ? 12 : 16,
          border: '1px solid rgba(52,152,219,0.1)',
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 11, opacity: 0.4, marginBottom: 8 }}>
          喜用互补 — 能不能互相「补短板」
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: sm ? 8 : 16,
            fontSize: sm ? 10 : 11,
          }}
        >
          {[
            ['甲方', comp.xiA, comp.bHelpsA, '乙方'],
            ['乙方', comp.xiB, comp.aHelpsB, '甲方'],
          ].map(([who, xi, helps, other], i) => (
            <div key={i}>
              <div style={{ opacity: 0.4, marginBottom: 3 }}>{who}需要</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[...xi.用, ...xi.喜].map((wx) => (
                  <span
                    key={wx}
                    style={{ color: 五行色[五行[wx]], fontWeight: 600 }}
                  >
                    {五行[wx]}
                  </span>
                ))}
              </div>
              <div
                style={{ marginTop: 4, color: helps > 0 ? '#3da96e' : '#888' }}
              >
                {other}
                {helps > 0 ? `提供了${helps}个所需五行 ✓` : '未能提供所需五行'}
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 9, opacity: 0.4, marginTop: 8 }}>
          最好的关系是「你缺的我正好有」。双方都能补对方短板, 就是互补型佳配。
        </div>
      </div>
    </>
  );
}
