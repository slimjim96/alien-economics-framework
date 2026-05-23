'use client'

import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import { pillars } from '@/data/pillars'
import type { PillarSlug } from '@/data/pillars'

/* ── Shared animation helpers ────────────────────────── */
const appear = (show: boolean, delay = 0): CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? 'translateY(0)' : 'translateY(10px)',
  transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
})

const popIn = (show: boolean, delay = 0): CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? 'scale(1)' : 'scale(0.8)',
  transition: `opacity 0.45s cubic-bezier(0.34,1.4,0.64,1) ${delay}ms, transform 0.45s cubic-bezier(0.34,1.4,0.64,1) ${delay}ms`,
})

const growBar = (show: boolean, pct: number, delay = 0): CSSProperties => ({
  width: show ? `${pct}%` : '0%',
  transition: `width 0.8s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
})

const growBarV = (show: boolean, pct: number, delay = 0): CSSProperties => ({
  height: show ? `${pct}%` : '0%',
  transition: `height 0.7s cubic-bezier(0.34,1.1,0.64,1) ${delay}ms`,
})

interface StoryProps { step: number; color: string }

/* ══════════════════════════════════════════════════════════
   1 · REVENUE GROWTH — Animated 5-Year Bar Chart
   ══════════════════════════════════════════════════════════ */
function RevenueGrowthStory({ step, color }: StoryProps) {
  const [count, setCount] = useState(0)
  const bars = [
    { year: 'Y1', value: 38, rev: '$38M' },
    { year: 'Y2', value: 52, rev: '$52M' },
    { year: 'Y3', value: 68, rev: '$68M' },
    { year: 'Y4', value: 88, rev: '$88M' },
    { year: 'Y5', value: 115, rev: '$115M' },
  ]

  useEffect(() => {
    if (step < 3) { setCount(0); return }
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 30.1))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step])

  return (
    <div className="h-full flex flex-col gap-3 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        5-Year Revenue Trajectory
      </p>

      {/* Bar chart */}
      <div className="flex-1 flex items-end gap-3 pb-2">
        {bars.map((b, i) => (
          <div key={b.year} className="flex-1 flex flex-col items-center gap-1">
            <span className="font-mono text-[10px] font-bold" style={{ color, ...appear(step >= 1, i * 100) }}>
              {b.rev}
            </span>
            <div className="w-full flex items-end" style={{ height: '120px' }}>
              <div
                className="w-full rounded-t-md"
                style={{
                  background: `linear-gradient(to top, ${color}33, ${color})`,
                  border: `1px solid ${color}66`,
                  ...growBarV(step >= 1, b.value, i * 130),
                }}
              />
            </div>
            <span className="font-mono text-[10px] text-slate-500">{b.year}</span>
          </div>
        ))}
      </div>

      {/* Trend line SVG overlay */}
      <svg className="absolute pointer-events-none" style={{ top: '70px', left: '20px', width: 'calc(100% - 40px)', height: '120px', ...appear(step >= 2, 400) }}>
        <polyline
          points="36,96 108,76 180,54 252,28 324,4"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="400"
          strokeDashoffset={step >= 2 ? '0' : '400'}
          style={{ transition: 'stroke-dashoffset 1.2s ease 600ms' }}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[36, 108, 180, 252, 324].map((x, i) => (
          <circle key={i} cx={x} cy={[96, 76, 54, 28, 4][i]} r="4" fill={color}
            style={{ opacity: step >= 2 ? 1 : 0, transition: `opacity 0.3s ease ${800 + i * 120}ms` }} />
        ))}
      </svg>

      {/* CAGR callout */}
      <div className="rounded-lg px-4 py-2 text-center" style={{
        background: `${color}15`, border: `1px solid ${color}44`, ...appear(step >= 3, 200),
      }}>
        <span className="font-mono text-xs" style={{ color }}>
          CAGR: <strong className="text-base">{count.toFixed(1)}%</strong>
          {step >= 3 && <span className="text-slate-400"> · Revenue grew <strong style={{ color }}>3×</strong> in 5 years</span>}
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   2 · PROFITABILITY — Profit Waterfall
   ══════════════════════════════════════════════════════════ */
function ProfitabilityStory({ step, color }: StoryProps) {
  const steps = [
    { label: 'Revenue',      value: 100, type: 'start',  pct: 100 },
    { label: 'COGS',         value: -45, type: 'loss',   pct: 45 },
    { label: 'Gross Profit', value: 55,  type: 'result', pct: 55 },
    { label: 'OpEx',         value: -28, type: 'loss',   pct: 28 },
    { label: 'EBIT',         value: 27,  type: 'result', pct: 27 },
    { label: 'Tax',          value: -7,  type: 'loss',   pct: 7  },
    { label: 'Net Profit',   value: 20,  type: 'final',  pct: 20 },
  ]

  return (
    <div className="h-full flex flex-col gap-3 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        Profit Waterfall — per $100 of Revenue
      </p>

      <div className="flex-1 flex items-end gap-2 pb-1">
        {steps.map((s, i) => {
          const isLoss = s.type === 'loss'
          const isFinal = s.type === 'final'
          const barColor = isLoss ? '#ef4444' : isFinal ? '#10b981' : color
          return (
            <div key={s.label} className="flex-1 flex flex-col items-center gap-1">
              <span className="font-mono text-[9px] font-bold" style={{ color: barColor, ...appear(step >= 1, i * 80) }}>
                {s.value > 0 ? '+' : ''}{s.value}
              </span>
              <div className="w-full flex items-end" style={{ height: '100px' }}>
                <div className="w-full rounded-t" style={{
                  background: isLoss
                    ? `linear-gradient(to top, #7f1d1d, #ef444488)`
                    : `linear-gradient(to top, ${barColor}33, ${barColor})`,
                  border: `1px solid ${barColor}55`,
                  ...growBarV(step >= 1, s.pct, i * 100),
                }} />
              </div>
              <span className="font-mono text-[8px] text-slate-500 text-center leading-tight">{s.label}</span>
            </div>
          )
        })}
      </div>

      <div className="rounded-lg px-4 py-2 text-center" style={{
        background: '#10b98115', border: '1px solid #10b98144', ...appear(step >= 3, 200),
      }}>
        <span className="font-mono text-xs text-emerald-400">
          Net Margin: <strong className="text-base">20%</strong>
          <span className="text-slate-400"> — every $100 yields </span>
          <strong className="text-emerald-400">$20</strong> in real profit
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   3 · CASH FLOW — Three-Column Flow
   ══════════════════════════════════════════════════════════ */
function CashFlowStory({ step, color }: StoryProps) {
  const [fcf, setFcf] = useState(0)
  useEffect(() => {
    if (step < 3) { setFcf(0); return }
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1)
      setFcf(Math.round((1 - Math.pow(1 - p, 3)) * 48))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step])

  const flows = [
    { label: 'Operating CF', value: '+$72M', pct: 72, color: color, desc: 'Cash from core ops' },
    { label: 'CapEx', value: '−$24M', pct: 24, color: '#ef4444', desc: 'Invested in assets' },
    { label: 'Free Cash Flow', value: `+$${fcf}M`, pct: 48, color: '#10b981', desc: 'FCF = Yours to deploy' },
  ]

  return (
    <div className="h-full flex flex-col gap-4 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        Cash Flow Breakdown
      </p>

      <div className="flex-1 flex flex-col justify-center gap-4">
        {flows.map((f, i) => (
          <div key={f.label} style={appear(step >= i + 1, i * 150)}>
            <div className="flex justify-between items-center mb-1">
              <span className="font-mono text-xs text-slate-400">{f.label}</span>
              <span className="font-mono text-sm font-bold" style={{ color: f.color }}>{f.value}</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="h-full rounded-full" style={{
                background: `linear-gradient(to right, ${f.color}66, ${f.color})`,
                ...growBar(step >= i + 1, f.pct, i * 150 + 100),
              }} />
            </div>
            <p className="text-slate-600 font-mono text-[10px] mt-1">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* FCF = OCF − CapEx equation */}
      <div className="rounded-lg px-4 py-2.5 text-center" style={{
        background: '#10b98115', border: '1px solid #10b98144', ...appear(step >= 3, 300),
      }}>
        <span className="font-mono text-xs text-slate-300">
          <span style={{ color }}>$72M</span> OCF &nbsp;−&nbsp;
          <span className="text-red-400">$24M</span> CapEx &nbsp;=&nbsp;
          <strong className="text-emerald-400 text-base">$48M FCF</strong>
          <span className="text-slate-500"> · FCF Margin: <strong className="text-emerald-400">~13%</strong></span>
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   4 · BALANCE SHEET — Assets vs Liabilities Scale
   ══════════════════════════════════════════════════════════ */
function BalanceSheetStory({ step, color }: StoryProps) {
  const assets = [
    { label: 'Cash & Equivalents', value: '$45M', pct: 30 },
    { label: 'Receivables',        value: '$28M', pct: 18 },
    { label: 'Property & Plant',   value: '$62M', pct: 41 },
    { label: 'Intangibles',        value: '$17M', pct: 11 },
  ]
  const liabilities = [
    { label: 'Short-term Debt',  value: '$12M', pct: 8 },
    { label: 'Accounts Payable', value: '$18M', pct: 12 },
    { label: 'Long-term Debt',   value: '$35M', pct: 23 },
    { label: 'Equity',           value: '$87M', pct: 57, isEquity: true },
  ]

  return (
    <div className="h-full flex flex-col gap-3 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        Balance Sheet — Assets = Liabilities + Equity
      </p>

      <div className="flex-1 flex gap-4">
        {/* Assets */}
        <div className="flex-1 flex flex-col gap-1.5" style={appear(step >= 1, 100)}>
          <p className="font-mono text-[10px] text-center font-bold" style={{ color }}>ASSETS · $152M</p>
          {assets.map((a, i) => (
            <div key={a.label} style={popIn(step >= 1, 100 + i * 100)}>
              <div className="flex justify-between mb-0.5">
                <span className="font-mono text-[9px] text-slate-400 truncate pr-1">{a.label}</span>
                <span className="font-mono text-[9px] font-bold" style={{ color }}>{a.value}</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="h-full rounded-full" style={{ background: color, ...growBar(step >= 1, a.pct, 200 + i * 100) }} />
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: '1px', background: 'rgba(255,255,255,0.08)', ...appear(step >= 1) }} />

        {/* Liabilities + Equity */}
        <div className="flex-1 flex flex-col gap-1.5" style={appear(step >= 2, 200)}>
          <p className="font-mono text-[10px] text-center font-bold text-slate-400">LIABILITIES + EQUITY · $152M</p>
          {liabilities.map((l, i) => (
            <div key={l.label} style={popIn(step >= 2, 200 + i * 100)}>
              <div className="flex justify-between mb-0.5">
                <span className="font-mono text-[9px] text-slate-400 truncate pr-1">{l.label}</span>
                <span className="font-mono text-[9px] font-bold" style={{ color: l.isEquity ? '#8b5cf6' : '#ef4444' }}>
                  {l.value}
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="h-full rounded-full" style={{
                  background: l.isEquity ? '#8b5cf6' : '#ef4444',
                  ...growBar(step >= 2, l.pct, 300 + i * 100),
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg px-4 py-2 text-center" style={{
        background: `${color}15`, border: `1px solid ${color}44`, ...appear(step >= 3, 200),
      }}>
        <span className="font-mono text-xs" style={{ color }}>
          D/E Ratio: <strong>0.54×</strong>
          <span className="text-slate-400"> · Net Cash: </span>
          <strong className="text-emerald-400">$10M positive</strong>
          <span className="text-slate-400"> · Interest Coverage: </span>
          <strong style={{ color }}>8×</strong>
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   5 · LIQUIDITY — Animated Tank + Ratio Gauges
   ══════════════════════════════════════════════════════════ */
function LiquidityStory({ step, color }: StoryProps) {
  const [level, setLevel] = useState(0)
  useEffect(() => {
    if (step < 2) { setLevel(0); return }
    const timer = setTimeout(() => setLevel(72), 200)
    return () => clearTimeout(timer)
  }, [step])

  const ratios = [
    { label: 'Current Ratio', value: '2.3×', pct: 77, safe: true },
    { label: 'Quick Ratio',   value: '1.6×', pct: 53, safe: true },
    { label: 'Cash Runway',   value: '18 mo', pct: 75, safe: true },
  ]

  return (
    <div className="h-full flex gap-4 px-5 py-4">
      {/* Tank visual */}
      <div className="flex flex-col items-center gap-2" style={appear(step >= 1, 100)}>
        <p className="font-mono text-[10px] text-slate-500 tracking-wide">LIQUID ASSETS</p>
        <div className="relative" style={{
          width: '72px', height: '130px',
          border: `2px solid ${color}55`, borderRadius: '4px',
          background: 'rgba(0,0,0,0.3)', overflow: 'hidden',
        }}>
          {/* Water */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: `${level}%`,
            background: `linear-gradient(to top, ${color}88, ${color}44)`,
            transition: 'height 1.2s cubic-bezier(0.4,0,0.2,1) 200ms',
          }} />
          {/* Ripple */}
          <div style={{
            position: 'absolute',
            bottom: `${level}%`,
            left: 0, right: 0,
            height: '3px',
            background: color,
            opacity: step >= 2 ? 0.8 : 0,
            transition: 'opacity 0.5s 1.4s',
            boxShadow: `0 0 8px ${color}`,
          }} />
          {/* Level markers */}
          {[25, 50, 75].map(pct => (
            <div key={pct} style={{
              position: 'absolute', left: 0, right: 0,
              bottom: `${pct}%`, height: '1px',
              background: 'rgba(255,255,255,0.1)',
            }}>
              <span style={{
                position: 'absolute', right: '4px', top: '-8px',
                color: 'rgba(255,255,255,0.2)', fontSize: '8px', fontFamily: 'monospace',
              }}>{pct}%</span>
            </div>
          ))}
        </div>
        <span className="font-mono text-xs font-bold" style={{ color }}>
          {step >= 2 ? '72%' : '—'}
        </span>
      </div>

      {/* Ratio bars */}
      <div className="flex-1 flex flex-col justify-center gap-4">
        <p className="font-mono text-[10px] tracking-widest uppercase text-slate-500" style={appear(step >= 1)}>
          Solvency Ratios
        </p>
        {ratios.map((r, i) => (
          <div key={r.label} style={appear(step >= 2, i * 150)}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-slate-400">{r.label}</span>
              <span className="font-mono text-sm font-bold" style={{ color }}>{r.value}</span>
            </div>
            <div className="h-3 rounded-full relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="h-full rounded-full" style={{
                background: `linear-gradient(to right, ${color}66, ${color})`,
                ...growBar(step >= 2, r.pct, i * 150 + 100),
              }} />
              {/* Safe zone marker at 50% */}
              <div style={{
                position: 'absolute', top: 0, bottom: 0, left: '50%',
                width: '1px', background: 'rgba(255,255,255,0.3)',
              }} />
            </div>
            <p className="font-mono text-[9px] text-emerald-500 mt-0.5" style={appear(step >= 3, i * 100)}>✓ Above minimum threshold</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   6 · RETURN ON CAPITAL — ROIC vs WACC
   ══════════════════════════════════════════════════════════ */
function ReturnOnCapitalStory({ step, color }: StoryProps) {
  const [roic, setRoic] = useState(0)
  const [wacc, setWacc] = useState(0)
  useEffect(() => {
    if (step < 2) { setRoic(0); setWacc(0); return }
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1600, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setRoic(Math.round(e * 23))
      setWacc(Math.round(e * 9))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step])

  const spread = roic - wacc

  return (
    <div className="h-full flex flex-col gap-3 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        Capital Returns vs. Cost of Capital
      </p>

      {/* Capital cycle diagram */}
      <div className="flex items-center justify-center gap-3" style={appear(step >= 1, 150)}>
        {[
          { icon: '💼', label: 'Capital In', sub: '$100M invested' },
          { icon: '→', label: '', sub: '' },
          { icon: '🏭', label: 'Business Engine', sub: 'Operations + IP + People' },
          { icon: '→', label: '', sub: '' },
          { icon: '📊', label: 'Returns Out', sub: `+$${roic}M / yr` },
        ].map((item, i) => (
          item.icon === '→'
            ? <span key={i} className="text-slate-600 text-lg">→</span>
            : (
              <div key={i} className="flex flex-col items-center gap-1 text-center" style={popIn(step >= 1, 100 + i * 80)}>
                <span className="text-xl">{item.icon}</span>
                <span className="font-mono text-[9px] text-slate-400">{item.label}</span>
                <span className="font-mono text-[8px] text-slate-600">{item.sub}</span>
              </div>
            )
        ))}
      </div>

      {/* ROIC vs WACC bars */}
      <div className="flex-1 flex flex-col justify-center gap-3">
        {[
          { label: 'ROIC (earned)', value: roic, pct: roic * 4, barColor: color },
          { label: 'WACC (cost)',   value: wacc, pct: wacc * 4, barColor: '#ef4444' },
        ].map((r, i) => (
          <div key={r.label} style={appear(step >= 2, i * 200)}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-slate-400">{r.label}</span>
              <span className="font-mono text-lg font-bold" style={{ color: r.barColor }}>{r.value}%</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="h-full rounded-full" style={{
                background: `linear-gradient(to right, ${r.barColor}55, ${r.barColor})`,
                ...growBar(step >= 2, r.pct, i * 200 + 100),
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Spread callout */}
      <div className="rounded-lg px-4 py-2 text-center" style={{
        background: spread > 0 ? '#10b98115' : '#ef444415',
        border: `1px solid ${spread > 0 ? '#10b98144' : '#ef444444'}`,
        ...appear(step >= 3, 200),
      }}>
        <span className="font-mono text-xs">
          <span className="text-slate-400">Value Created = ROIC − WACC = </span>
          <strong style={{ color, fontSize: '16px' }}>{spread > 0 ? '+' : ''}{spread}%</strong>
          <span className="text-emerald-400"> per dollar invested</span>
        </span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   7 · OPERATIONAL EFFICIENCY — Efficiency Funnel
   ══════════════════════════════════════════════════════════ */
function OperationalEfficiencyStory({ step, color }: StoryProps) {
  const [eff, setEff] = useState(0)
  useEffect(() => {
    if (step < 2) { setEff(0); return }
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1)
      setEff(Math.round((1 - Math.pow(1 - p, 3)) * 73))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step])

  const metrics = [
    { label: 'Asset Turnover', value: '1.8×', desc: '$1 of assets → $1.80 revenue', pct: 72, color },
    { label: 'Inventory Days',  value: '28 days', desc: 'Leans vs 60-day industry avg',  pct: 47, color: '#06b6d4' },
    { label: 'SG&A / Revenue', value: '14%', desc: 'Overhead tightly managed', pct: 56, color: '#a78bfa' },
  ]

  return (
    <div className="h-full flex flex-col gap-3 px-5 py-4">
      <p className="text-center font-mono text-xs tracking-widest uppercase" style={{ color, ...appear(step >= 1) }}>
        Operational Efficiency Score
      </p>

      {/* Big efficiency meter */}
      <div className="flex justify-center items-center gap-4" style={appear(step >= 1, 100)}>
        <div className="relative flex items-center justify-center" style={{ width: '90px', height: '90px' }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="36" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
            <circle
              cx="45" cy="45" r="36"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="226"
              strokeDashoffset={step >= 2 ? String(226 - (226 * eff) / 100) : '226'}
              style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1) 200ms', transformOrigin: '45px 45px', transform: 'rotate(-90deg)' }}
            />
          </svg>
          <div className="absolute text-center">
            <span className="font-mono font-bold text-xl" style={{ color }}>{eff}%</span>
            <p className="font-mono text-[8px] text-slate-500">Score</p>
          </div>
        </div>
        <div style={appear(step >= 2, 400)}>
          <p className="font-mono text-xs text-slate-400">Vs. Industry Avg</p>
          <p className="font-mono text-xs text-slate-600 mt-1">Industry: <span className="text-slate-400">51%</span></p>
          <p className="font-mono text-xs text-emerald-400 mt-1">This co: <strong style={{ color }}>{eff}%</strong></p>
          <p className="font-mono text-[10px] text-emerald-500 mt-1">
            {eff > 51 ? `+${eff - 51}pp ahead ↑` : ''}
          </p>
        </div>
      </div>

      {/* Metric bars */}
      <div className="flex-1 flex flex-col justify-center gap-3">
        {metrics.map((m, i) => (
          <div key={m.label} style={appear(step >= 2, i * 150)}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-slate-400">{m.label}</span>
              <span className="font-mono text-sm font-bold" style={{ color: m.color }}>{m.value}</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="h-full rounded-full" style={{
                background: `linear-gradient(to right, ${m.color}55, ${m.color})`,
                ...growBar(step >= 2, m.pct, i * 150 + 100),
              }} />
            </div>
            <p className="font-mono text-[9px] text-slate-600 mt-0.5">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   Story registry & timing shell
   ══════════════════════════════════════════════════════════ */
const STEP_TIMES = [600, 1700, 3200, 4800]

const storyMap: Record<PillarSlug, (props: StoryProps) => JSX.Element> = {
  'revenue-growth':        (p) => <RevenueGrowthStory {...p} />,
  'profitability':         (p) => <ProfitabilityStory {...p} />,
  'cash-flow':             (p) => <CashFlowStory {...p} />,
  'balance-sheet':         (p) => <BalanceSheetStory {...p} />,
  'liquidity':             (p) => <LiquidityStory {...p} />,
  'return-on-capital':     (p) => <ReturnOnCapitalStory {...p} />,
  'operational-efficiency':(p) => <OperationalEfficiencyStory {...p} />,
}

interface PillarStoryProps { slug: PillarSlug }

export default function PillarStory({ slug }: PillarStoryProps) {
  const [step, setStep] = useState(0)
  const [tick, setTick] = useState(0)

  const pillar = pillars.find((p) => p.slug === slug)!

  useEffect(() => {
    setStep(0)
    const timers = STEP_TIMES.map((delay, i) =>
      setTimeout(() => setStep(i + 1), delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [slug, tick])

  const StoryFn = storyMap[slug]

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/[0.07]"
      style={{
        background: 'linear-gradient(135deg, rgba(15,20,40,0.95), rgba(8,12,28,0.98))',
        minHeight: '280px',
      }}>
      {/* Color glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 0%, ${pillar.color}18 0%, transparent 70%)`,
      }} />

      <div className="relative" style={{ minHeight: '280px' }}>
        <StoryFn step={step} color={pillar.color} />
      </div>

      {/* Replay button */}
      <button
        onClick={() => setTick((t) => t + 1)}
        className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-200 transition-colors"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <RotateCcw className="w-3 h-3" />
        <span className="font-mono text-[10px]">Replay</span>
      </button>
    </div>
  )
}
