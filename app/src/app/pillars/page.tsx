'use client'

import Link from 'next/link'
import { useState } from 'react'
import { pillars } from '@/data/pillars'
import { ArrowRight, TrendingUp, Map } from 'lucide-react'

export default function PillarsPage() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <main className="min-h-screen atlas-bg flex flex-col">
      {/* Grid pattern overlay */}
      <div className="pointer-events-none fixed inset-0 grid-pattern opacity-50 z-0" />

      {/* Nav bar */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-3 bg-atlas-900/80 backdrop-blur-md border-b border-white/[0.04]">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <Map className="w-5 h-5 text-amber-500" />
          <span className="font-serif font-bold text-slate-100 text-base">The Wealth Atlas</span>
        </Link>
        <div className="flex items-center gap-2 text-slate-500 font-mono text-xs">
          <span>·</span>
          <TrendingUp className="w-4 h-4" />
          <span>Pillars of Financial Strength</span>
        </div>
      </nav>

      <div className="relative z-10 flex-1 px-6 py-12 max-w-6xl mx-auto w-full">
        {/* Hero */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 mb-5">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono text-xs text-amber-400 tracking-widest uppercase">Financial Intelligence</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-100 leading-tight mb-4">
            The <span className="gradient-text">7 Pillars</span> of a<br />
            Financially Strong Company
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Every durable business rests on seven measurable foundations. Master these metrics
            and you can read the financial health of any company — before Wall Street does.
          </p>
        </div>

        {/* Pillar cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => {
            const isHovered = hovered === pillar.slug
            return (
              <Link
                key={pillar.slug}
                href={`/pillars/${pillar.slug}`}
                onMouseEnter={() => setHovered(pillar.slug)}
                onMouseLeave={() => setHovered(null)}
                className="group block rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  background: isHovered
                    ? `linear-gradient(135deg, ${pillar.color}18, rgba(8,12,28,0.98))`
                    : 'rgba(15,20,40,0.7)',
                  borderColor: isHovered ? `${pillar.color}55` : 'rgba(255,255,255,0.07)',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  boxShadow: isHovered ? `0 12px 40px ${pillar.color}22` : 'none',
                  animationDelay: `${i * 80}ms`,
                }}
              >
                {/* Color accent bar */}
                <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${pillar.color}88, ${pillar.color})` }} />

                <div className="p-5">
                  {/* Pillar number + emoji */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{pillar.emoji}</span>
                    <span className="font-mono text-[10px] text-slate-600 mt-1">
                      {String(pillar.id).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-serif text-lg text-slate-100 leading-tight mb-1">
                    {pillar.title}
                  </h2>
                  <p className="font-mono text-xs mb-3" style={{ color: pillar.color }}>
                    {pillar.subtitle}
                  </p>

                  {/* First metric pill */}
                  <div className="rounded-lg px-3 py-2 mb-4" style={{
                    background: `${pillar.color}12`, border: `1px solid ${pillar.color}33`,
                  }}>
                    <p className="font-mono text-[10px] text-slate-500">{pillar.metrics[0].label}</p>
                    <p className="font-mono text-sm font-bold mt-0.5" style={{ color: pillar.color }}>
                      {pillar.metrics[0].value}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-1 font-mono text-xs"
                    style={{ color: isHovered ? pillar.color : '#475569' }}>
                    <span>Explore pillar</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            )
          })}

          {/* Summary card */}
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 rounded-2xl p-6 border border-white/[0.06]"
            style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(8,12,28,0.95))' }}>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-serif text-xl text-slate-100 mb-2">The Compound Effect</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  No single pillar defines financial strength. The magic happens when all seven reinforce each other:
                  revenue growth funds reinvestment, profitability funds balance sheet strength, strong cash flow enables
                  opportunistic capital allocation, and high ROIC compounds into lasting competitive advantage.
                </p>
              </div>
              <div className="flex gap-3">
                {pillars.slice(0, 4).map((p) => (
                  <div key={p.slug} className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{p.emoji}</span>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                  </div>
                ))}
                <span className="text-slate-600 font-mono text-xs self-center">+ 3 more</span>
              </div>
            </div>
          </div>
        </div>

        {/* Back to atlas */}
        <div className="mt-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-slate-300 transition-colors">
            ← Back to The Wealth Atlas
          </Link>
        </div>
      </div>
    </main>
  )
}
