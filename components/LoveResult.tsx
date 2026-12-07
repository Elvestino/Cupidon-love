"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { loveMessage, type LoveComputation } from "../lib/love";
import HeartMeter from "./HeartMeter";

const LETTER_DELAY = 800; 
const ROW_DELAY = 1200; 

export default function LoveResult({ data }: { data: LoveComputation }) {
  const { tiles, letterSteps, rows } = data;
  const L = letterSteps.length;
  const R = rows.length;
  const total = L + R;

  const [n, setN] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const owner = useMemo(() => {
    const o: number[] = new Array(tiles.length).fill(0);
    letterSteps.forEach((s, si) => s.indices.forEach((i) => (o[i] = si)));
    return o;
  }, [tiles, letterSteps]);

  useEffect(() => {
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (n >= total) return;
    const t = setTimeout(() => setN((v) => v + 1), n < L ? LETTER_DELAY : ROW_DELAY);
    return () => clearTimeout(t);
  }, [n, total, L]);

  useEffect(() => {
    if (n >= L) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [n, L]);

  const shownRows = n < L ? 0 : Math.min(n - L + 1, R);
  const done = n >= total;

  return (
    <section className="stage" ref={rootRef} aria-live="polite">
      <div className="card">
        <h2 className="stage-title">
          {data.display.name1} <span className="op">{data.choice}</span> {data.display.name2}
        </h2>

        <p className="line-label">Ligne 1 · les lettres</p>
        <div className="tiles">
          {tiles.map((t, i) => {
            const s = owner[i];
            const struck = s < n;
            const active = s === n;
            const showCount = s <= Math.min(n, L - 1) && i === letterSteps[s].indices[0];
            return (
              <div className="col" key={i}>
                <div
                  className={`tile o${t.origin}${active ? " active" : ""}${struck ? " struck" : ""}`}
                >
                  {t.char}
                </div>
                <div className="count">
                  {showCount && <span className="count-badge">{letterSteps[s].count}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {rows.slice(0, shownRows).map((row, k) => (
          <div key={k}>
            <p className="line-label">
              Ligne {k + 2}
              {k === 0 ? " · le compte de chaque lettre" : k === R - 1 ? " · le pourcentage" : ""}
            </p>
            <div className="digit-row">
              {row.groups.map((g, gi) => (
                <div className="group" key={gi}>
                  <div className="chips">
                    {g.digits.map((d, di) => (
                      <span
                        key={di}
                        className={`chip${k === R - 1 ? " last" : ""}`}
                        style={{ "--i": gi + di } as CSSProperties}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <small>{g.label}</small>
                </div>
              ))}
            </div>
          </div>
        ))}

        {!done && (
          <button type="button" className="skip" onClick={() => setN(total)}>
            Passer l’animation
          </button>
        )}
      </div>

      {done && (
        <div className="final">
          <p className="final-names">
            {data.display.name1} <span className="op">{data.choice}</span> {data.display.name2}
          </p>
          <HeartMeter percent={data.percent} />
          <p className="message">{loveMessage(data.percent)}</p>
        </div>
      )}
      <div ref={endRef} />
    </section>
  );
}
