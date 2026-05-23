'use client'

import { useEffect, useState, useCallback } from 'react'
import type { CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import { concepts } from '@/data/concepts'

/* ── Animation helpers ──────────────────────────── */
const appear = (show: boolean, delay = 0): CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? 'translateY(0)' : 'translateY(10px)',
  transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
})

const popIn = (show: boolean, delay = 0): CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? 'scale(1)' : 'scale(0.82)',
  transition: `opacity 0.45s cubic-bezier(0.34,1.4,0.64,1) ${delay}ms, transform 0.45s cubic-bezier(0.34,1.4,0.64,1) ${delay}ms`,
})

interface StoryProps { step: number; color: string }

/* ═══════════════════════════════════════════════════════
   1 · FIAT CURRENCY — The Money Creation Loop
   ═══════════════════════════════════════════════════════ */
function FiatCurrencyStory({ step, color }: StoryProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (step < 2) { setCount(0); return }
    let raf: number
    const start = performance.now()
    const duration = 1600
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 300000))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step])

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2.5">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        The Money Creation Loop
      </p>

      {/* Flow: Bank → Approve → Ledger → Money */}
      <div className="flex items-center justify-between gap-1" style={appear(step >= 1, 80)}>
        {[
          { icon: '🏦', label: 'Bank' },
          { icon: '→', label: '' },
          { icon: '✅', label: 'Loan OK' },
          { icon: '→', label: '' },
          { icon: '⌨️', label: 'Keystroke' },
          { icon: '→', label: '' },
          { icon: '💰', label: 'New Money' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <span className={item.icon === '→' ? 'text-slate-600 text-sm' : 'text-lg'}>{item.icon}</span>
            {item.label && <span className="text-slate-500 text-xs font-mono leading-none">{item.label}</span>}
          </div>
        ))}
      </div>

      {/* Animated dollar counter */}
      <div className="text-center" style={appear(step >= 2)}>
        <div className="text-3xl font-mono font-bold tabular-nums" style={{ color }}>
          ${count.toLocaleString()}
        </div>
        <p className="text-slate-500 text-xs font-mono mt-0.5">
          created as a ledger entry — no vault, no press
        </p>
      </div>

      {/* 97% stat */}
      <div
        className="rounded-xl px-4 py-2.5 border flex items-center justify-center gap-3"
        style={{ ...appear(step >= 3), backgroundColor: `${color}12`, borderColor: `${color}35` }}
      >
        <span className="text-2xl font-bold font-mono" style={{ color }}>97%</span>
        <span className="text-slate-400 text-xs leading-snug">
          of money in circulation<br />was created by bank loans
        </span>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center mt-auto" style={appear(step >= 4)}>
        "Banks create money through lending." — Bank of England, 2014
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   2 · CANTILLON EFFECT — Money Flows Downhill
   ═══════════════════════════════════════════════════════ */
function CantillonStory({ step, color }: StoryProps) {
  const layers = [
    { label: 'Central Bank', pct: 100, emoji: '🏛️' },
    { label: 'Primary Dealers', pct: 84, emoji: '🏦' },
    { label: 'Asset Owners', pct: 63, emoji: '📈' },
    { label: 'Businesses', pct: 41, emoji: '🏢' },
    { label: 'Workers', pct: 23, emoji: '👷' },
  ]

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        Value Received per $1 of New Money
      </p>

      <div className="space-y-2 flex-1">
        {layers.map((layer, i) => (
          <div key={i} className="flex items-center gap-2" style={appear(step >= 1, i * 90)}>
            <span className="text-base leading-none">{layer.emoji}</span>
            <span className="text-xs text-slate-400 w-28 shrink-0 truncate">{layer.label}</span>
            <div className="flex-1 h-3 bg-slate-800/80 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: step >= 2 ? `${layer.pct}%` : '0%',
                  background: `linear-gradient(to right, ${color}, ${color}80)`,
                  opacity: 0.4 + (layer.pct / 100) * 0.6,
                  transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 160}ms`,
                }}
              />
            </div>
            <span
              className="text-xs font-mono w-10 text-right"
              style={{ color, opacity: step >= 3 ? 1 : 0, transition: `opacity 0.4s ease ${i * 80}ms` }}
            >
              {layer.pct}¢
            </span>
          </div>
        ))}
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Distance from money creation is itself a form of poverty.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   3 · CASH VS WEALTH — The 30-Year Race
   ═══════════════════════════════════════════════════════ */
function CashVsWealthStory({ step, color }: StoryProps) {
  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2.5">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        $100,000 Over 30 Years
      </p>

      <div className="flex gap-4 flex-1" style={appear(step >= 1, 100)}>
        {/* Cash column */}
        <div className="flex-1 flex flex-col items-center gap-1.5">
          <span className="text-slate-400 text-xs font-semibold">💵 Cash (savings)</span>
          <div className="flex-1 w-full flex items-end justify-center">
            <div
              className="w-14 rounded-t-md transition-all duration-[1500ms] ease-out"
              style={{
                background: 'linear-gradient(to top, #dc2626, #f87171)',
                height: step >= 2 ? '32%' : '88%',
              }}
            />
          </div>
          <div className="text-center">
            <div className="text-red-400 font-mono text-xl font-bold" style={appear(step >= 3)}>$48k</div>
            <div className="text-slate-600 text-xs font-mono">−52% real value</div>
          </div>
        </div>

        <div className="w-px bg-slate-800 self-stretch" />

        {/* Asset column */}
        <div className="flex-1 flex flex-col items-center gap-1.5">
          <span className="text-slate-400 text-xs font-semibold">🌳 Productive asset</span>
          <div className="flex-1 w-full flex items-end justify-center">
            <div
              className="w-14 rounded-t-md transition-all duration-[1500ms] ease-out delay-200"
              style={{
                background: `linear-gradient(to top, ${color}, ${color}cc)`,
                height: step >= 2 ? '90%' : '28%',
              }}
            />
          </div>
          <div className="text-center">
            <div className="font-mono text-xl font-bold" style={{ color, ...appear(step >= 3) }}>$432k</div>
            <div className="text-slate-600 text-xs font-mono">at 5% real return</div>
          </div>
        </div>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Cash is a melting ice cube. Ownership is a growing tree.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   4 · ASSET CLASSES — The Four Terrains
   ═══════════════════════════════════════════════════════ */
function AssetClassesStory({ step, color }: StoryProps) {
  const classes = [
    { name: 'Equities',     icon: '📈', ret: '+10.5%/yr', risk: 'HIGH',   rk: '#ef4444' },
    { name: 'Real Estate',  icon: '🏠', ret: '+7.2%/yr',  risk: 'MED',    rk: '#f59e0b' },
    { name: 'Bonds',        icon: '📋', ret: '+3.1%/yr',  risk: 'LOW',    rk: '#22c55e' },
    { name: 'Commodities',  icon: '🥇', ret: '+4.8%/yr',  risk: 'MED',    rk: '#f59e0b' },
  ]

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2.5">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        Four Terrains · Historical Avg Returns
      </p>

      <div className="grid grid-cols-2 gap-2 flex-1">
        {classes.map((c, i) => (
          <div
            key={i}
            className="rounded-xl border p-3 flex flex-col gap-1.5"
            style={{
              ...popIn(step >= 2, i * 110),
              borderColor: `${color}30`,
              backgroundColor: `${color}08`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl leading-none">{c.icon}</span>
              <span
                className="text-xs font-mono px-1.5 py-0.5 rounded font-semibold"
                style={{ color: c.rk, backgroundColor: `${c.rk}18` }}
              >
                {c.risk}
              </span>
            </div>
            <span className="text-slate-200 text-xs font-semibold">{c.name}</span>
            <span className="font-mono font-bold text-sm" style={{ color }}>{c.ret}</span>
          </div>
        ))}
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Diversification across all four is the only free lunch in investing.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   5 · LEVERAGE — The Amplifier
   ═══════════════════════════════════════════════════════ */
function LeverageStory({ step, color }: StoryProps) {
  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2.5">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        5× Leverage: The Amplifier
      </p>

      {/* Fulcrum diagram */}
      <div className="flex justify-center items-end gap-3" style={appear(step >= 1, 100)}>
        {/* Small weight — your equity */}
        <div className="flex flex-col items-center gap-1">
          <div
            className="rounded-md flex items-center justify-center"
            style={{ width: 52, height: 36, background: `${color}50`, border: `1.5px solid ${color}` }}
          >
            <span className="text-xs font-mono font-bold text-white">$20k</span>
          </div>
          <span className="text-slate-500 text-xs font-mono">your equity</span>
        </div>

        {/* Lever + fulcrum */}
        <div className="flex flex-col items-center">
          <div
            className="rounded-full"
            style={{ width: 80, height: 6, background: color, opacity: 0.75 }}
          />
          <div
            style={{
              width: 0, height: 0,
              borderLeft: '10px solid transparent',
              borderRight: '10px solid transparent',
              borderTop: `14px solid ${color}`,
              opacity: 0.65,
            }}
          />
        </div>

        {/* Large weight — controlled asset */}
        <div className="flex flex-col items-center gap-1">
          <div
            className="rounded-md flex items-center justify-center"
            style={{ width: 68, height: 52, background: `${color}20`, border: `1.5px solid ${color}50` }}
          >
            <span className="text-xs font-mono font-bold" style={{ color }}>$100k</span>
          </div>
          <span className="text-slate-500 text-xs font-mono">asset controlled</span>
        </div>
      </div>

      {/* Gain / Loss cards */}
      <div className="grid grid-cols-2 gap-2.5" style={appear(step >= 2)}>
        <div className="rounded-xl p-2.5 border text-center" style={{ background: '#16a34a18', borderColor: '#16a34a40' }}>
          <p className="text-slate-500 text-xs font-mono">Market +10%</p>
          <p className="text-green-400 font-mono font-bold text-2xl leading-tight">+50%</p>
          <p className="text-green-800 text-xs">on your $20k</p>
        </div>
        <div
          className="rounded-xl p-2.5 border text-center"
          style={{ ...appear(step >= 3), background: '#ef444418', borderColor: '#ef444440' }}
        >
          <p className="text-slate-500 text-xs font-mono">Market −10%</p>
          <p className="text-red-400 font-mono font-bold text-2xl leading-tight">−50%</p>
          <p className="text-red-900 text-xs">equity halved</p>
        </div>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Lehman Bros 2008: 31:1 leverage. A 3.3% price drop = total wipeout.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   6 · COMPOUND GROWTH — The Exponential Secret
   ═══════════════════════════════════════════════════════ */
function CompoundGrowthStory({ step, color }: StoryProps) {
  const pts = [
    { yr: 0,  val: 10  },
    { yr: 10, val: 26  },
    { yr: 20, val: 67  },
    { yr: 30, val: 174 },
    { yr: 40, val: 453 },
  ]
  const maxV = 453
  const W = 178, H = 68
  const toX = (yr: number) => (yr / 40) * W + 8
  const toY = (v: number)  => H - (v / maxV) * H + 4

  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.yr)} ${toY(p.val)}`).join(' ')
  const areaD = `${pathD} L ${toX(40)} ${H + 4} L ${toX(0)} ${H + 4} Z`

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        $10,000 at 10% Annual Return
      </p>

      {/* SVG Chart */}
      <div className="flex justify-center" style={appear(step >= 1, 80)}>
        <svg width="196" height="80" viewBox="0 0 196 80">
          {/* Grid lines */}
          {[0, 0.33, 0.66, 1].map((t) => (
            <line key={t} x1="8" y1={toY(maxV * t)} x2={W + 8} y2={toY(maxV * t)}
              stroke="#1e293b" strokeWidth="0.5" />
          ))}
          {/* Axes */}
          <line x1="8" y1="4" x2="8" y2={H + 4} stroke="#334155" strokeWidth="1" />
          <line x1="8" y1={H + 4} x2={W + 8} y2={H + 4} stroke="#334155" strokeWidth="1" />
          {/* Area fill */}
          <path d={areaD} fill={color} opacity={step >= 2 ? 0.07 : 0}
            style={{ transition: 'opacity 0.8s ease 0.8s' }} />
          {/* Curve */}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="700" strokeDashoffset={step >= 2 ? '0' : '700'}
            style={{ transition: 'stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1)' }} />
          {/* Data points */}
          {pts.map((p, i) => (
            <g key={i} style={{ opacity: step >= 3 ? 1 : 0, transition: `opacity 0.4s ease ${i * 120}ms` }}>
              <circle cx={toX(p.yr)} cy={toY(p.val)} r="3" fill={color} />
              <text x={toX(p.yr)} y={toY(p.val) - 6} fill={color} fontSize="7" textAnchor="middle">
                ${p.val}k
              </text>
              <text x={toX(p.yr)} y={H + 12} fill="#475569" fontSize="6" textAnchor="middle">
                Yr{p.yr}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Rule of 72 */}
      <div
        className="rounded-xl px-4 py-2 border flex items-center justify-center gap-2"
        style={{ ...appear(step >= 3), backgroundColor: `${color}10`, borderColor: `${color}28` }}
      >
        <span className="text-slate-400 text-xs">Rule of 72: at 10%  →  doubles every</span>
        <span className="font-mono font-bold text-sm" style={{ color }}>7.2 yrs</span>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Buffett made 99% of his wealth after age 52. Compounding, not genius.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   7 · TAX ARCHITECTURE — Three Rivers, Three Rates
   ═══════════════════════════════════════════════════════ */
function TaxArchitectureStory({ step, color }: StoryProps) {
  const flows = [
    { label: 'Labor Income',    icon: '💼', rate: 37, rateColor: '#ef4444' },
    { label: 'Capital Gains',   icon: '📊', rate: 20, rateColor: '#f59e0b' },
    { label: 'Borrowed Money',  icon: '🏦', rate: 0,  rateColor: '#22c55e' },
  ]

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2.5">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        The Same Dollar — Three Different Fates
      </p>

      <div className="space-y-3 flex-1">
        {flows.map((f, i) => (
          <div key={i} className="space-y-1" style={appear(step >= 1, i * 100)}>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1.5">
                <span>{f.icon}</span>{f.label}
              </span>
              <span
                className="text-xs font-mono font-bold"
                style={{ color: f.rateColor, opacity: step >= 3 ? 1 : 0, transition: `opacity 0.5s ease ${i * 80}ms` }}
              >
                {f.rate}% tax
              </span>
            </div>
            {/* Bar: red portion = tax taken, remainder = kept */}
            <div className="h-5 bg-slate-800/70 rounded-lg overflow-hidden flex">
              {f.rate > 0 && (
                <div
                  className="h-full flex items-center justify-center"
                  style={{
                    width: step >= 2 ? `${f.rate}%` : '0%',
                    background: `${f.rateColor}70`,
                    transition: `width 1s cubic-bezier(0.22,1,0.36,1) ${i * 180}ms`,
                    minWidth: step >= 2 ? 24 : 0,
                  }}
                >
                  <span className="text-xs font-mono text-white/80" style={{ opacity: step >= 3 ? 1 : 0 }}>
                    {f.rate > 0 ? 'TAX' : ''}
                  </span>
                </div>
              )}
              <div
                className="h-full flex-1 flex items-center px-2"
                style={{ background: `${f.rateColor}18` }}
              >
                <span className="text-xs font-mono" style={{ color: f.rateColor, opacity: step >= 3 ? 0.7 : 0 }}>
                  kept
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-xl px-4 py-2 border text-center"
        style={{ ...appear(step >= 3), backgroundColor: `${color}10`, borderColor: `${color}28` }}
      >
        <span className="text-slate-300 text-xs">Top 25 Americans paid an effective rate of </span>
        <span className="font-mono font-bold text-sm" style={{ color }}>3.4%</span>
        <span className="text-slate-500 text-xs"> — via borrowing, not earning</span>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        The rules were written by those who own assets, not those who earn wages.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   8 · LIMITS OF PREDICTION — The Expanding Cone
   ═══════════════════════════════════════════════════════ */
function LimitsPredictionStory({ step, color }: StoryProps) {
  const horizons = [
    { label: '1 week',   acc: 74, icon: '✅' },
    { label: '1 month',  acc: 63, icon: '🟡' },
    { label: '6 months', acc: 57, icon: '🟠' },
    { label: '1 year',   acc: 53, icon: '🔴' },
    { label: '5+ years', acc: 49, icon: '❌' },
  ]

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        Expert Forecast Accuracy vs. Time Horizon
      </p>

      <div className="space-y-1.5 flex-1">
        {horizons.map((h, i) => (
          <div key={i} className="flex items-center gap-2" style={appear(step >= 1, i * 80)}>
            <span className="text-sm leading-none">{h.icon}</span>
            <span className="text-xs text-slate-400 w-16 shrink-0">{h.label}</span>
            <div className="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: step >= 2 ? `${h.acc}%` : '0%',
                  background: `linear-gradient(to right, ${color}, ${color}70)`,
                  opacity: 0.3 + (h.acc / 100) * 0.7,
                  transition: `width 1s cubic-bezier(0.22,1,0.36,1) ${i * 140}ms`,
                }}
              />
            </div>
            <span
              className="text-xs font-mono w-9 text-right"
              style={{ color, opacity: step >= 3 ? 1 : 0, transition: `opacity 0.5s ease ${i * 80}ms` }}
            >
              {h.acc}%
            </span>
          </div>
        ))}
      </div>

      <div
        className="rounded-xl px-4 py-2 border text-center"
        style={{ ...appear(step >= 3), backgroundColor: `${color}10`, borderColor: `${color}28` }}
      >
        <span className="text-slate-400 text-xs">A coin flip = </span>
        <span className="font-mono font-bold text-sm" style={{ color }}>50%</span>
        <span className="text-slate-400 text-xs"> · barely worse than a 5-year forecast</span>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Tetlock: the most prominent forecasters are the least accurate.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   9 · BEHAVIORAL ECONOMICS — The Investor Cycle
   ═══════════════════════════════════════════════════════ */
function BehavioralEconomicsStory({ step, color }: StoryProps) {
  const W = 180, H = 62
  const raw = [[0,60],[10,50],[22,35],[38,18],[50,14],[60,26],[68,38],[76,50],[84,58],[92,62],[100,58]]
  const pts = raw.map(([x, y]) => ({ x: (x / 100) * W + 8, y: (y / 100) * H + 4 }))
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  // peak ~index 4, trough ~index 9
  const peak  = pts[4]
  const trough = pts[9]

  return (
    <div className="h-full px-5 py-3 flex flex-col gap-2">
      <p className="section-label text-center" style={{ color, ...appear(step >= 1) }}>
        The Investor Sentiment Cycle
      </p>

      {/* SVG market cycle */}
      <div className="flex justify-center" style={appear(step >= 1, 80)}>
        <svg width="196" height="80" viewBox="0 0 196 80">
          {/* Baseline */}
          <line x1="8" y1={H + 4} x2={W + 8} y2={H + 4} stroke="#1e293b" strokeWidth="1" />
          <text x="100" y={H + 13} fill="#334155" fontSize="6" textAnchor="middle">Time →</text>

          {/* Market curve */}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="800" strokeDashoffset={step >= 2 ? '0' : '800'}
            style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.22,1,0.36,1)' }} />

          {/* Phase labels */}
          <g style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 0.5s ease 1.2s' }}>
            <text x={pts[2].x} y={pts[2].y - 8} fill={color} fontSize="6.5" textAnchor="middle">Optimism</text>
            <text x={peak.x} y={peak.y - 8} fill="#fbbf24" fontSize="6.5" textAnchor="middle" fontWeight="bold">EUPHORIA</text>
            <text x={trough.x} y={trough.y + 12} fill="#94a3b8" fontSize="6.5" textAnchor="middle">Despair</text>
          </g>

          {/* "Most buy here" marker — peak */}
          <g style={{ opacity: step >= 3 ? 1 : 0, transition: 'opacity 0.5s ease' }}>
            <circle cx={peak.x} cy={peak.y} r="5" fill="#ef4444" opacity="0.85" />
            <text x={peak.x + 2} y={peak.y - 14} fill="#ef4444" fontSize="7" textAnchor="middle">Most buy ↑</text>
          </g>

          {/* "Most sell here" marker — trough */}
          <g style={{ opacity: step >= 3 ? 1 : 0, transition: 'opacity 0.5s ease 0.25s' }}>
            <circle cx={trough.x} cy={trough.y} r="5" fill="#ef4444" opacity="0.85" />
            <text x={trough.x - 2} y={trough.y + 22} fill="#ef4444" fontSize="7" textAnchor="middle">Most sell ↓</text>
          </g>
        </svg>
      </div>

      {/* DALBAR stat */}
      <div
        className="rounded-xl px-4 py-2 border text-center"
        style={{ ...appear(step >= 3), backgroundColor: `${color}10`, borderColor: `${color}28` }}
      >
        <span className="text-slate-300 text-xs">Avg investor earns </span>
        <span className="font-mono font-bold text-sm text-red-400">3–4%/yr less</span>
        <span className="text-slate-500 text-xs"> than their own funds — DALBAR 2023</span>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center" style={appear(step >= 4)}>
        Automate. Remove the emotional human from the loop. Be the sheepdog.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   STORY REGISTRY
   ═══════════════════════════════════════════════════════ */
const storyMap: Record<string, (props: StoryProps) => JSX.Element> = {
  'fiat-currency':         FiatCurrencyStory,
  'cantillon-effect':      CantillonStory,
  'cash-vs-wealth':        CashVsWealthStory,
  'asset-classes':         AssetClassesStory,
  'leverage':              LeverageStory,
  'compound-growth':       CompoundGrowthStory,
  'tax-architecture':      TaxArchitectureStory,
  'limits-of-prediction':  LimitsPredictionStory,
  'behavioral-economics':  BehavioralEconomicsStory,
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════ */
interface ConceptStoryProps { slug: string }

export default function ConceptStory({ slug }: ConceptStoryProps) {
  const [step, setStep] = useState(0)
  const [tick, setTick] = useState(0)
  const concept = concepts.find((c) => c.slug === slug)

  useEffect(() => {
    setStep(0)
    const timers: ReturnType<typeof setTimeout>[] = []
    ;[600, 1700, 3100, 4700].forEach((d, i) => {
      timers.push(setTimeout(() => setStep(i + 1), d))
    })
    return () => timers.forEach(clearTimeout)
  }, [slug, tick])

  const replay = useCallback(() => setTick((t) => t + 1), [])

  if (!concept) return null
  const StoryComponent = storyMap[slug]
  if (!StoryComponent) return null

  return (
    <div
      className="relative shrink-0 border-b border-slate-800/60 overflow-hidden"
      style={{
        height: '248px',
        background: 'linear-gradient(to bottom, #060a14 0%, #090d1a 100%)',
      }}
    >
      <StoryComponent step={step} color={concept.color} />

      <button
        onClick={replay}
        className="absolute bottom-2 right-3 flex items-center gap-1 text-slate-700 hover:text-slate-400 text-xs font-mono transition-colors"
        title="Replay animation"
      >
        <RotateCcw className="w-3 h-3" /> replay
      </button>
    </div>
  )
}
