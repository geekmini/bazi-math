import { useState } from 'react';
import {
  天干,
  地支,
  五行,
  五行色,
  干五行,
  支五行,
  生肖,
  阴阳,
  十神色,
  十神释义,
  藏干,
} from '../constants';
import { getTenGod } from '../calc/analysis';
import { hZ, JIE_N } from '../calc/bazi';

function PillarCol({ label, stem, branch, dmWx, dmYy, hl, sm, showGod }) {
  const g = 干五行[stem],
    z = 支五行[branch],
    cs = sm ? 22 : 28;
  const god = showGod ? getTenGod(dmWx, dmYy, 干五行[stem], stem % 2) : null;
  const [tip, setTip] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: sm ? 3 : 5,
        padding: sm ? '10px 6px' : '16px 14px',
        borderRadius: 10,
        flex: '1 1 0',
        minWidth: 0,
        background: hl ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
        border: hl
          ? '1.5px solid rgba(255,255,255,0.22)'
          : '1.5px solid rgba(255,255,255,0.07)',
        position: 'relative',
      }}
    >
      <span style={{ fontSize: sm ? 8 : 10, opacity: 0.4 }}>{label}</span>
      {hl && (
        <span style={{ fontSize: sm ? 7 : 8, opacity: 0.5, color: '#e8d5b7' }}>
          我
        </span>
      )}
      {god && (
        <span
          onClick={() => setTip(!tip)}
          style={{
            fontSize: sm ? 8 : 9,
            color: 十神色[god.name],
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: '1px dashed rgba(255,255,255,0.2)',
          }}
        >
          {god.name}
        </span>
      )}
      {god && tip && (
        <div
          style={{
            position: 'absolute',
            top: sm ? 58 : 68,
            left: '50%',
            transform: 'translateX(-50)',
            background: 'rgba(20,20,30,0.95)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 8,
            padding: '8px 10px',
            fontSize: sm ? 9 : 10,
            lineHeight: 1.6,
            color: '#c8d6e5',
            zIndex: 10,
            width: sm ? 130 : 170,
            textAlign: 'left',
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          }}
          onClick={() => setTip(false)}
        >
          <div
            style={{
              fontWeight: 600,
              color: 十神色[god.name],
              marginBottom: 3,
            }}
          >
            {god.name}
          </div>
          <div style={{ opacity: 0.8 }}>{十神释义[god.name]}</div>
        </div>
      )}
      <span
        style={{
          fontSize: cs,
          fontWeight: 700,
          color: 五行色[五行[g]],
          textShadow: `0 0 16px ${五行色[五行[g]]}44`,
          lineHeight: 1.2,
        }}
      >
        {天干[stem]}
      </span>
      <span style={{ fontSize: sm ? 7 : 9, opacity: 0.3 }}>
        {五行[g]}·{阴阳[stem % 2]}
      </span>
      <div
        style={{ width: 16, height: 1, background: 'rgba(255,255,255,0.1)' }}
      />
      <span
        style={{
          fontSize: cs,
          fontWeight: 700,
          color: 五行色[五行[z]],
          textShadow: `0 0 16px ${五行色[五行[z]]}44`,
          lineHeight: 1.2,
        }}
      >
        {地支[branch]}
      </span>
      <span style={{ fontSize: sm ? 7 : 9, opacity: 0.3 }}>
        {生肖[branch]}·{五行[z]}
      </span>
      <div style={{ display: 'flex', gap: 3, marginTop: 2 }}>
        {藏干[branch].map((h, i) => {
          const hG = getTenGod(dmWx, dmYy, 干五行[h.g], h.g % 2);
          return (
            <span
              key={i}
              style={{
                fontSize: sm ? 7 : 8,
                color: 十神色[hG.name],
                opacity: 0.7,
              }}
              title={十神释义[hG.name]}
            >
              {天干[h.g]}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function WxBar({ counts, xiYong, sm }) {
  const mx = Math.max(...Object.values(counts), 1);
  return (
    <div
      style={{
        display: 'flex',
        gap: sm ? 6 : 10,
        alignItems: 'flex-end',
        height: 90,
        justifyContent: 'center',
      }}
    >
      {五行.map((w) => {
        const v = counts[w] || 0,
          isY = xiYong?.用?.map((i) => 五行[i]).includes(w),
          isX = xiYong?.喜?.map((i) => 五行[i]).includes(w),
          isJ = xiYong?.忌?.map((i) => 五行[i]).includes(w);
        let tag = '';
        if (isY) tag = '用';
        else if (isX) tag = '喜';
        else if (isJ) tag = '忌';
        return (
          <div
            key={w}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
            }}
          >
            {tag && (
              <span
                style={{
                  fontSize: 8,
                  padding: '1px 4px',
                  borderRadius: 3,
                  background: isY
                    ? 'rgba(52,152,219,0.25)'
                    : isX
                      ? 'rgba(61,169,110,0.25)'
                      : 'rgba(231,76,60,0.2)',
                  color: isY ? '#3498db' : isX ? '#3da96e' : '#e74c3c',
                  fontWeight: 700,
                }}
              >
                {tag}
              </span>
            )}
            <span style={{ fontSize: 10, opacity: 0.5 }}>{v}</span>
            <div
              style={{
                width: sm ? 22 : 28,
                height: Math.max(6, (v / mx) * 52),
                borderRadius: 4,
                background: `linear-gradient(180deg,${五行色[w]}cc,${五行色[w]}55)`,
                transition: 'height 0.4s',
                border:
                  isY || isX
                    ? `1.5px solid ${五行色[w]}`
                    : '1.5px solid transparent',
              }}
            />
            <span style={{ fontSize: 11, color: 五行色[w], fontWeight: 600 }}>
              {w}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function StrengthBar({ a, sm }) {
  const pct = (a.ratio * 100).toFixed(1),
    barW = `${Math.min(100, Math.max(0, a.ratio * 100))}%`;
  const desc =
    a.strength === '身弱'
      ? '帮你的力量不足, 需要外部支持'
      : a.strength === '身强'
        ? '能量过旺, 需要释放和消耗'
        : '基本平衡';
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 10,
        padding: sm ? 12 : 18,
        border: '1px solid rgba(255,255,255,0.05)',
        marginBottom: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: 11, opacity: 0.4 }}>
          日主强弱{' '}
          <span style={{ fontSize: 9, opacity: 0.6 }}>
            — 你的五行能量够不够
          </span>
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color:
              a.strength === '身强'
                ? '#3da96e'
                : a.strength === '身弱'
                  ? '#e74c3c'
                  : '#d4a017',
          }}
        >
          {a.strength} ({pct}%)
        </span>
      </div>
      <div style={{ fontSize: sm ? 9 : 10, opacity: 0.5, marginBottom: 8 }}>
        {desc}
      </div>
      <div
        style={{
          height: 8,
          borderRadius: 4,
          background: 'rgba(255,255,255,0.06)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '40%',
            width: 1,
            height: '100%',
            background: 'rgba(255,255,255,0.15)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            width: 1,
            height: '100%',
            background: 'rgba(255,255,255,0.25)',
          }}
        />
        <div
          style={{
            height: '100%',
            width: barW,
            borderRadius: 4,
            background:
              a.strength === '身强'
                ? 'linear-gradient(90deg,#2d8a4e,#3da96e)'
                : a.strength === '身弱'
                  ? 'linear-gradient(90deg,#c0392b,#e74c3c)'
                  : 'linear-gradient(90deg,#b8860b,#d4a017)',
            transition: 'width 0.4s',
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 9,
          opacity: 0.3,
          marginTop: 4,
        }}
      >
        <span>身弱 &lt;40%</span>
        <span>中和</span>
        <span>&gt;50% 身强</span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginTop: 10,
          fontSize: sm ? 10 : 11,
        }}
      >
        <div>
          <span style={{ opacity: 0.4 }}>帮身(后援团) </span>
          <span style={{ color: '#3da96e', fontWeight: 600 }}>
            {a.help.toFixed(2)}
          </span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ opacity: 0.4 }}>克泄耗(消耗你的) </span>
          <span style={{ color: '#e74c3c', fontWeight: 600 }}>
            {a.hurt.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

function XiYongSec({ label, items, desc, sm }) {
  if (items.length === 0) return null;
  return (
    <div
      style={{
        paddingBottom: 6,
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 2,
        }}
      >
        <span style={{ fontSize: 10, opacity: 0.4, minWidth: 28 }}>
          {label}
        </span>
        {items.map((wx) => (
          <span
            key={wx}
            style={{
              fontSize: sm ? 15 : 18,
              fontWeight: 700,
              color: 五行色[五行[wx]],
              textShadow: `0 0 12px ${五行色[五行[wx]]}44`,
            }}
          >
            {五行[wx]}
          </span>
        ))}
      </div>
      <div style={{ fontSize: sm ? 9 : 10, opacity: 0.4, paddingLeft: 36 }}>
        {desc}
      </div>
    </div>
  );
}

function XiYongCard({ xi, a, sm }) {
  const word =
    a.strength === '身弱'
      ? '偏弱, 需要支持和生扶'
      : a.strength === '身强'
        ? '偏强, 需要释放多余精力'
        : '基本平衡, 做微调即可';
  return (
    <div
      style={{
        background: 'rgba(52,152,219,0.06)',
        borderRadius: 10,
        padding: sm ? 12 : 18,
        border: '1px solid rgba(52,152,219,0.1)',
        marginBottom: 14,
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.4, marginBottom: 4 }}>
        喜用神{' '}
        <span style={{ fontSize: 9, opacity: 0.7 }}>— 你的命局「药方」</span>
      </div>
      <div
        style={{
          fontSize: sm ? 9.5 : 10.5,
          opacity: 0.5,
          lineHeight: 1.6,
          marginBottom: 10,
        }}
      >
        日主{五行[a.dmWx]}
        {word}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <XiYongSec label="用神" items={xi.用} desc="你最需要的五行, 命局的核心药方" sm={sm} />
        <XiYongSec label="喜神" items={xi.喜} desc="辅助用神, 配合使用效果更好" sm={sm} />
        <XiYongSec label="忌神" items={xi.忌} desc="对你不利的五行, 日常应回避" sm={sm} />
        {xi.仇.length > 0 && (
          <XiYongSec label="仇神" items={xi.仇} desc="帮助忌神的五行, 间接不利" sm={sm} />
        )}
      </div>
    </div>
  );
}

export default function PersonalTab({
  bazi,
  analysis,
  xiYong,
  wxc,
  hour,
  sm,
}) {
  const mi = bazi.monthIdx;
  return (
    <>
      <div style={{ display: 'flex', gap: sm ? 4 : 8, marginBottom: 16 }}>
        <PillarCol
          label="年柱"
          {...bazi.year}
          dmWx={analysis.dmWx}
          dmYy={analysis.dmYy}
          sm={sm}
          showGod
        />
        <PillarCol
          label="月柱"
          {...bazi.month}
          dmWx={analysis.dmWx}
          dmYy={analysis.dmYy}
          sm={sm}
          showGod
        />
        <PillarCol
          label="日柱"
          {...bazi.day}
          dmWx={analysis.dmWx}
          dmYy={analysis.dmYy}
          hl
          sm={sm}
          showGod={false}
        />
        <PillarCol
          label="时柱"
          {...bazi.hour}
          dmWx={analysis.dmWx}
          dmYy={analysis.dmYy}
          sm={sm}
          showGod
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: sm ? 10 : 16,
          marginBottom: 6,
          fontSize: sm ? 10 : 11,
          opacity: 0.5,
          flexWrap: 'wrap',
          textAlign: 'center',
        }}
      >
        <span>{生肖[bazi.year.branch]}年</span>
        <span>
          日主:{天干[bazi.day.stem]}({五行[analysis.dmWx]}·{阴阳[analysis.dmYy]}
          )
        </span>
        <span>{地支[hZ(hour)]}时</span>
        <span>
          {JIE_N[mi]}→{JIE_N[(mi + 1) % 12]}
        </span>
      </div>
      <div
        style={{
          textAlign: 'center',
          fontSize: sm ? 8 : 9,
          opacity: 0.3,
          marginBottom: 14,
        }}
      >
        点击十神名称查看通俗释义
      </div>
      <StrengthBar a={analysis} sm={sm} />
      <XiYongCard xi={xiYong} a={analysis} sm={sm} />
      <div
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 10,
          padding: sm ? 12 : 18,
          border: '1px solid rgba(255,255,255,0.05)',
          marginBottom: 14,
        }}
      >
        <div style={{ fontSize: 11, opacity: 0.35, marginBottom: 10 }}>
          五行分布 + 喜用标注
        </div>
        <WxBar counts={wxc} xiYong={xiYong} sm={sm} />
      </div>
      {/* Trace */}
      <div
        style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: 8,
          padding: sm ? '10px' : '12px 16px',
          fontSize: sm ? 9 : 10.5,
          fontFamily: "'Fira Code',monospace",
          lineHeight: 1.8,
          border: '1px solid rgba(255,255,255,0.04)',
          color: '#7a8b9e',
          overflowX: 'auto',
          wordBreak: 'break-word',
        }}
      >
        <div style={{ opacity: 0.3, marginBottom: 4 }}>
          // 推导链: 四柱 → 十神 → 强弱 → 喜用神
        </div>
        <div>
          <span style={{ color: '#f39c12' }}>四柱</span>: {天干[bazi.year.stem]}
          {地支[bazi.year.branch]} {天干[bazi.month.stem]}
          {地支[bazi.month.branch]} {天干[bazi.day.stem]}
          {地支[bazi.day.branch]} {天干[bazi.hour.stem]}
          {地支[bazi.hour.branch]}
        </div>
        <div>
          <span style={{ color: '#3da96e' }}>帮</span>=
          {analysis.help.toFixed(2)}{' '}
          <span style={{ color: '#e74c3c' }}>耗</span>=
          {analysis.hurt.toFixed(2)} →{' '}
          <b style={{ color: '#e8d5b7' }}>{analysis.strength}</b>
        </div>
        <div>
          <span style={{ color: '#3498db' }}>药方</span>: 用=
          {xiYong.用.map((i) => 五行[i]).join(',')} 喜=
          {xiYong.喜.map((i) => 五行[i]).join(',')} 忌=
          {xiYong.忌.map((i) => 五行[i]).join(',')}
        </div>
      </div>
    </>
  );
}
