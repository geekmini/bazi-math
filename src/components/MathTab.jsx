export default function MathTab({ sm }) {
  const pre = {
    background: 'rgba(0,0,0,0.4)',
    padding: sm ? '10px' : '14px 18px',
    borderRadius: 8,
    fontSize: sm ? 9.5 : 12,
    lineHeight: 1.7,
    overflowX: 'auto',
    fontFamily: "'Fira Code','SF Mono',monospace",
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
    border: '1px solid rgba(255,255,255,0.06)',
    color: '#c8d6e5',
  };
  const h3 = {
    fontSize: sm ? 13 : 15,
    fontWeight: 600,
    marginBottom: 8,
    color: '#e8d5b7',
  };
  const p = { fontSize: 12, lineHeight: 1.8, opacity: 0.8, marginBottom: 8 };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h3 style={h3}>1. 四柱 — Z₁₀ × Z₁₂ → Z₆₀</h3>
        <p style={p}>
          天干=Z₁₀, 地支=Z₁₂。只有同奇偶才配对, 共 lcm(10,12)=60 组, 即六十甲子,
          同构于 Z₆₀。
        </p>
        <pre style={pre}>{`// 编解码
idx = (stem×6 + branch×5) mod 60
stem = idx mod 10,  branch = idx mod 12

// 年柱 (立春为界)
stem = (Y-4) mod 10,  branch = (Y-4) mod 12

// 月柱 (节气定月, 五虎遁月推干)
month_branch = (monthIdx + 2) mod 12  // 正月=寅
month_stem   = (year_stem×2 + 2 + monthIdx) mod 10

// 日柱 (儒略日数)
JDN = meeus_algorithm(Y, M, D)
day_idx = (JDN - 2451551) mod 60  // 锚点: 2000-01-07=甲子

// 时柱 (五鼠遁时)
hour_branch = floor(((h+1) mod 24) / 2)
hour_stem   = (day_stem×2 + hour_branch) mod 10`}</pre>
      </div>

      <div>
        <h3 style={h3}>2. 节气 — 太阳黄经二分法</h3>
        <p style={p}>
          月柱以节气为界(非农历初一)。12个"节"对应太阳黄经每30°。用 VSOP87
          简化公式算太阳黄经, 二分法求精确时刻(±1min)。
        </p>
        <pre style={pre}>{`// 太阳黄经
L(jde) = L0(T) + C(M)   // 平黄经 + 中心方程

// 12个节的黄经度
立春=315° 惊蛰=345° 清明=15° 立夏=45°
芒种=75°  小暑=105° 立秋=135° 白露=165°
寒露=195° 立冬=225° 大雪=255° 小寒=285°

// 二分法: solve L(jde) = target_degree`}</pre>
      </div>

      <div>
        <h3 style={h3}>3. 十神 — Z₅ 距离 × Z₂ 阴阳</h3>
        <p style={p}>
          十神 = 日主和其他字的五行关系。核心是 Z₅ 上的有向距离 d,
          再叠加阴阳同异, 共 5×2=10 种。
        </p>
        <pre style={pre}>{`d = (other_wx - dm_wx + 5) % 5

d=0 比肩/劫财  同类(兄弟朋友 / 竞争对手)
d=1 食神/伤官  我的产出(温和创意 / 锋利叛逆)
d=2 偏财/正财  我能获取的(意外财 / 稳定收入)
d=3 七杀/正官  管束我的(激烈压力 / 温和规则)
d=4 偏印/正印  生养我的(偏门学问 / 母亲贵人)

// 同阴阳→偏(比肩/食神/偏财/七杀/偏印)
// 异阴阳→正(劫财/伤官/正财/正官/正印)`}</pre>
      </div>

      <div>
        <h3 style={h3}>4. 藏干 — 地支的隐藏力量</h3>
        <p style={p}>
          每个地支内"藏"1-3个天干。主气(最强)≥0.6, 中气≈0.3,
          余气≈0.1。就像一个人表面一种性格, 内心还有隐藏面。
        </p>
        <pre style={pre}>{`子:[癸1.0]        卯:[乙1.0]       酉:[辛1.0]
寅:[甲.6 丙.3 戊.1]  巳:[丙.6 戊.3 庚.1]
午:[丁.7 己.3]       亥:[壬.6 甲.3 戊.1]
丑:[己.6 癸.3 辛.1]  辰:[戊.6 乙.3 癸.1]
未:[己.6 丁.3 乙.1]  戌:[戊.6 辛.3 丁.1]
申:[庚.6 戊.3 壬.1]`}</pre>
      </div>

      <div>
        <h3 style={h3}>5. 日主强弱 — 加权评分模型</h3>
        <p style={p}>
          把八字每个字按"帮你的"和"消耗你的"分两队,
          加权求和后看比例。月令(出生月份)权重最大。
        </p>
        <pre style={pre}>{`力量 = 基础分 × 位置权重 × 月令旺衰系数

// 位置权重 (命理经验值):
月支=1.5  日支=1.2  月干=1.0
年干=0.8  时干=0.8  时支=0.8  年支=0.7

// 月令旺衰 (5×5矩阵):
旺=1.2  相=1.0  休=0.6  囚=0.4  死=0.2

// 分队:
帮身 = Σ(印星 + 比劫)    // d=0 或 d=4
消耗 = Σ(官杀 + 食伤 + 财) // d=1,2,3
ratio = 帮身 / (帮身+消耗)

ratio > 0.5 → 身强
ratio < 0.4 → 身弱
0.4~0.5    → 中和`}</pre>
      </div>

      <div>
        <h3 style={h3}>6. 喜用神 — 开「药方」</h3>
        <p style={p}>
          身弱就补(找靠山), 身强就泄(多产出多花费)。在 Z₅
          五行环上往相反方向取药。
        </p>
        <pre style={pre}>{`// 五行环上的五种关系:
生我 = (dm-1+5)%5   同我 = dm
我生 = (dm+1)%5     我克 = (dm+2)%5
克我 = (dm+3)%5

// 身弱 → 需要生扶
用神=生我(印星)  喜神=同我(比劫)
忌神=克我+我克   仇神=我生

// 身强 → 需要克泄耗
用神=我克(财星)  喜神=我生+克我
忌神=同我+生我`}</pre>
      </div>

      <div>
        <h3 style={h3}>7. 合盘 — 双向十神 + 合冲 + 互补</h3>
        <p style={p}>
          合盘把两人的四柱做交叉分析。关系是不对称的: A看B是正财,
          B看A可能是正官。
        </p>
        <pre style={pre}>{`// ① 日主十神 (双向, 不对称!)
godAB = tenGod(A.dm, B.dm)  // A眼中的B
godBA = tenGod(B.dm, A.dm)  // B眼中的A

// ② 天干五合: |stemA - stemB| === 5
// 甲己, 乙庚, 丙辛, 丁壬, 戊癸
// 日干相合 = 最强吸引信号

// ③ 地支六合: 特定配对
// 子丑, 寅亥, 卯戌, 辰酉, 巳申, 午未
// 天然亲和, 合化产生新五行

// ④ 地支六冲: |a - b| ≡ 6 (mod 12)
// 子午, 丑未, 寅申, 卯酉, 辰戌, 巳亥
// 180°对冲, 有张力但不一定坏

// ⑤ 喜用互补:
// A需要的五行 ∩ B八字旺的五行 = 互补度
// 最佳: "你缺的我正好有"`}</pre>
      </div>
    </div>
  );
}
