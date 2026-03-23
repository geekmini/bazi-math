import { useState } from 'react';

export function DI({ value, onCommit, min, max, style: sx }) {
  const [d, setD] = useState(String(value));
  const [f, setF] = useState(false);
  const [prevValue, setPrevValue] = useState(value);
  if (prevValue !== value) {
    setPrevValue(value);
    if (!f) setD(String(value));
  }
  const c = () => {
    const n = parseInt(d, 10);
    if (isNaN(n) || d.trim() === '') setD(String(value));
    else {
      const v = Math.min(max, Math.max(min, n));
      onCommit(v);
      setD(String(v));
    }
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      value={d}
      style={{ ...sx, textAlign: 'center' }}
      onFocus={() => setF(true)}
      onChange={(e) => setD(e.target.value)}
      onBlur={() => {
        setF(false);
        c();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.target.blur();
      }}
    />
  );
}
