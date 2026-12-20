"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

const colors = ["#67e8f9", "#a78bfa", "#34d399", "#5eead4", "#c4b5fd", "#60a5fa", "#fbbf24", "#f0abfc", "#93c5fd"];

export function EffectCard({ children, index, className = "" }: { children: ReactNode; index: number; className?: string }) {
  const accent = colors[index % colors.length];
  function track(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", (x * 100) + "%");
    el.style.setProperty("--my", (y * 100) + "%");
    el.style.setProperty("--rx", ((0.5 - y) * 5) + "deg");
    el.style.setProperty("--ry", ((x - 0.5) * 5) + "deg");
  }
  function reset(event: PointerEvent<HTMLElement>) {
    const style = event.currentTarget.style;
    style.removeProperty("--mx");
    style.removeProperty("--my");
    style.removeProperty("--rx");
    style.removeProperty("--ry");
  }
  return (
    <article className={"portfolio-effect-card " + className} style={{ "--accent": accent } as CSSProperties} onPointerMove={track} onPointerLeave={reset}>
      <div className="portfolio-effect-surface">
        <div className="portfolio-spotlight" aria-hidden="true" />
        {children}
      </div>
    </article>
  );
}

export function ProjectVisual({ index }: { index: number }) {
  const color = colors[index % colors.length];
  const illustration = [
    <g key="vision"><rect x="17" y="18" width="92" height="55" rx="7"/><path d="M17 60 40 40 56 55 72 34 109 62"/><circle cx="84" cy="32" r="5"/><path d="M126 23h45m-45 12h27m-27 13h38m-38 13h21"/><path d="M12 31V12h19m65 0h19v19M12 60v19h19m65 0h19V60" opacity=".45"/></g>,
    <g key="developer"><rect x="13" y="18" width="76" height="55" rx="7"/><path d="m36 34-12 11 12 11m27-22 12 11-12 11m-6-25-12 29M89 45h26m0-19v39m0-39h16m-16 19h16m-16 20h16"/><rect x="132" y="17" width="37" height="18" rx="4"/><rect x="132" y="36" width="37" height="18" rx="4"/><rect x="132" y="55" width="37" height="18" rx="4"/></g>,
    <g key="workflow"><rect x="12" y="32" width="42" height="26" rx="5"/><path d="M54 45h15m0 0V19h26m-26 26h26m-26 0v26h26M129 19h16v26m-16 0h16m-16 26h16V45h13"/><rect x="96" y="9" width="33" height="20" rx="4"/><rect x="96" y="35" width="33" height="20" rx="4"/><rect x="96" y="61" width="33" height="20" rx="4"/><circle cx="167" cy="45" r="10"/><path d="m162 45 4 4 6-8"/></g>,
    <g key="vault"><path d="m31 29 39 17 39-21 35 24-35 23-39-26-39 19M70 46l9-29m30 8 0 47m35-23 23-26" opacity=".8"/>{[[31,29],[70,46],[109,25],[144,49],[109,72],[31,65],[79,17],[167,23]].map(([x,y], i)=><circle key={i} cx={x} cy={y} r={i===1?9:5} fill="currentColor" fillOpacity={i===1?.38:.14}/>)}</g>,
    <g key="memory"><ellipse cx="53" cy="23" rx="36" ry="12"/><path d="M17 23v40c0 7 16 12 36 12s36-5 36-12V23M17 43c0 7 16 12 36 12s36-5 36-12"/><path d="M89 45h16m0 0 11-11m-11 11 11 11"/><rect x="117" y="15" width="54" height="25" rx="5"/><rect x="117" y="49" width="54" height="25" rx="5"/><path d="M126 24h35m-35 7h24m-24 27h35m-35 7h24"/></g>,
    <g key="control"><rect x="13" y="13" width="156" height="64" rx="7"/><path d="M13 24h156M67 24v53M117 24v53"/><path d="m23 58 10-11 9 6 11-16M80 37h24m-24 10h16m-16 10h25m-25 10h14M130 63v-14m10 14V39m10 24V32m10 31V45" strokeWidth="2"/><circle cx="21" cy="19" r="1.5" fill="currentColor"/><circle cx="27" cy="19" r="1.5" fill="currentColor"/></g>,
    <g key="retrieval"><path d="M16 12v65h88M116 12v65h58" opacity=".5"/>{[[30,26],[35,34],[49,25],[42,41],[77,56],[82,62],[70,65],[89,52],[61,37],[95,27]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="currentColor" fillOpacity=".55"/>)}<circle cx="45" cy="33" r="15" strokeDasharray="3 4"/><path d="M104 40h18m-6-5 6 5-6 5M132 25h32m-32 12h24m-24 12h17m-17 12h10" strokeWidth="3"/></g>,
    <g key="forge"><path d="M90 45 32 21m58 24 0-30m0 30 58-24M90 45 32 69m58-24 0 30m0-30 58 24" opacity=".7"/><ellipse cx="90" cy="45" rx="65" ry="35" strokeDasharray="3 5" opacity=".4"/>{[[32,21],[90,15],[148,21],[32,69],[90,75],[148,69]].map(([x,y],i)=><rect key={i} x={x-6} y={y-6} width="12" height="12" rx="3" fill="currentColor" fillOpacity=".2"/>)}<path d="m90 30 15 15-15 15-15-15Z" fill="currentColor" fillOpacity=".25"/><circle cx="90" cy="45" r="4" fill="currentColor"/></g>,
    <g key="wearable"><path d="M30 22V10h26v12m-26 46v12h26V68"/><rect x="20" y="21" width="46" height="48" rx="15"/><circle cx="43" cy="45" r="15"/><path d="M32 45h4l3-8 5 16 4-8h6M67 45h29m-7-5 7 5-7 5"/><rect x="102" y="17" width="65" height="54" rx="6"/><path d="M102 35h65m-65 18h65M112 26h1m-1 18h1m-1 18h1M124 26h32m-32 18h32m-32 18h32" strokeWidth="1.7"/><circle cx="112" cy="26" r="2" fill="currentColor"/><circle cx="112" cy="44" r="2" fill="currentColor"/><circle cx="112" cy="62" r="2" fill="currentColor"/></g>,
  ][index % 9];
  return (
    <div className="portfolio-project-visual" aria-hidden="true" style={{ color }}>
      <span className="portfolio-project-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
      <svg className="portfolio-project-art" viewBox="0 0 182 90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {illustration}
      </svg>
      <span className="portfolio-corner">+</span>
    </div>
  );
}

export function SystemVisual() {
  return (
    <div className="portfolio-system-visual" aria-hidden="true">
      <svg viewBox="0 0 360 160" fill="none" className="w-full">
        <g stroke="#64748b" strokeWidth="1.2" opacity=".6">
          <path d="M45 37 180 80 315 37M45 123 180 80 315 123M45 37V123M315 37V123M180 80V18M180 80v62"/>
        </g>
        <g strokeWidth="2" strokeLinecap="round" strokeDasharray="5 13" className="portfolio-signal">
          <path d="M45 37 180 80 315 37" stroke="#67e8f9"/>
          <path d="M45 123 180 80 315 123" stroke="#c4b5fd"/>
          <path d="M180 18v124" stroke="#34d399"/>
        </g>
        <circle cx="180" cy="80" r="31" stroke="#a78bfa" opacity=".45" className="portfolio-orbit"/>
        <circle cx="180" cy="80" r="21" fill="#2e1065" stroke="#c4b5fd" strokeWidth="2"/>
        <path d="m180 66 12 14-12 14-12-14Z" fill="#c4b5fd" fillOpacity=".25" stroke="#e9d5ff" strokeWidth="1.5"/>
        {[[45,37,"#67e8f9"],[45,123,"#34d399"],[315,37,"#a78bfa"],[315,123,"#fbbf24"],[180,18,"#60a5fa"],[180,142,"#f0abfc"]].map(([x,y,color],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="11" stroke={String(color)} opacity=".5"/>
            <circle cx={x} cy={y} r="5" fill={String(color)} className="portfolio-node" style={{animationDelay: i * .35 + "s"}}/>
          </g>
        ))}
      </svg>
      <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-slate-400"><span>Input · context</span><span>Reason · act</span><span>Evaluate</span></div>
    </div>
  );
}
