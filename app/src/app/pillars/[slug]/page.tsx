'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { pillars } from '@/data/pillars'
import type { PillarSlug } from '@/data/pillars'
import PillarStory from '@/components/pillars/PillarStory'
import { ArrowLeft, ArrowRight, Target, BookOpen, CheckCircle, Map, Lightbulb } from 'lucide-react'

interface Props {
  params: { slug: string }
}

export default function PillarDetailPage({ params }: Props) {
  const pillar = pillars.find((p) => p.slug === params.slug)
  if (!pillar) notFound()

  const currentIdx = pillars.indexOf(pillar)
  const prev = pillars[currentIdx - 1] ?? null
  const next = pillars[currentIdx + 1] ?? null

  const [kidMode, setKidMode] = useState(false)

  return (
    <main className="min-h-screen atlas-bg flex flex-col">
      {/* Grid overlay */}
      <div className="pointer-events-none fixed inset-0 grid-pattern opacity-50 z-0" />

      {/* Color glow behind hero */}
      <div className="pointer-events-none fixed inset-0 z-0" style={{
        background: `radial-gradient(ellipse at 50% 0%, ${pillar.color}16 0%, transparent 60%)`,
      }} />

      {/* Navigation bar */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-3 bg-atlas-900/80 backdrop-blur-md border-b border-white/[0.04]">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Map className="w-4 h-4 text-amber-500" />
            <span className="font-serif font-bold text-slate-100 text-sm">The Wealth Atlas</span>
          </Link>
          <span className="text-slate-700">·</span>
          <Link href="/pillars" className="font-mono text-xs text-slate-500 hover:text-slate-300 transition-colors">
            Pillars
          </Link>
          <span className="text-slate-700">·</span>
          <span className="font-mono text-xs" style={{ color: pillar.color }}>{pillar.title}</span>
        </div>
        <button
          onClick={() => setKidMode((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
            kidMode ? 'bg-green-500/20 border-green-500/50 text-green-400' : 'bg-transparent border-white/[0.06] text-slate-500 hover:text-slate-300'
          }`}
        >
          {kidMode ? '🌱 Kids Mode' : '🎓 Expert Mode'}
        </button>
      </nav>

      <div className="relative z-10 flex-1 max-w-5xl mx-auto w-full px-6 py-10">

        {/* ── Hero ──────────────────────────────────── */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">{pillar.emoji}</span>
                <span className="font-mono text-xs text-slate-600">
                  Pillar {String(pillar.id).padStart(2, '0')} of {pillars.length}
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl text-slate-100 leading-tight">
                {pillar.title}
              </h1>
              <p className="font-mono text-base mt-1" style={{ color: pillar.color }}>
                {pillar.subtitle}
              </p>
            </div>

            {/* Progress dots */}
            <div className="hidden md:flex flex-col gap-1.5 pt-2">
              {pillars.map((p) => (
                <Link
                  key={p.slug}
                  href={`/pillars/${p.slug}`}
                  title={p.title}
                  className="w-2 h-2 rounded-full transition-all hover:scale-125"
                  style={{
                    background: p.slug === pillar.slug ? p.color : 'rgba(255,255,255,0.12)',
                    boxShadow: p.slug === pillar.slug ? `0 0 6px ${p.color}` : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Main grid: Story + Sidebar ─────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* Animated story — 2/3 width */}
          <div className="lg:col-span-2">
            <div className="mb-2 flex items-center gap-2">
              <div className="w-1 h-4 rounded-full" style={{ background: pillar.color }} />
              <span className="font-mono text-xs tracking-widest uppercase text-slate-500">Live Visualization</span>
            </div>
            <PillarStory slug={pillar.slug as PillarSlug} />
          </div>

          {/* Sidebar: Key Metrics */}
          <div className="flex flex-col gap-4">
            <div className="mb-1 flex items-center gap-2">
              <div className="w-1 h-4 rounded-full" style={{ background: pillar.color }} />
              <span className="font-mono text-xs tracking-widest uppercase text-slate-500">Key Metrics</span>
            </div>
            {pillar.metrics.map((m, i) => (
              <div key={m.label} className="rounded-xl p-4 border border-white/[0.07]"
                style={{ background: `linear-gradient(135deg, ${pillar.color}10, rgba(10,14,30,0.95))` }}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-slate-500 leading-tight">{m.label}</span>
                  <span className="font-mono text-base font-bold shrink-0" style={{ color: pillar.color }}>
                    {m.value}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}

            {/* Benchmark */}
            <div className="rounded-xl p-4 border border-amber-500/20 bg-amber-500/5">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-mono text-[10px] text-amber-500 tracking-widest uppercase">Benchmark</span>
              </div>
              <p className="font-mono text-[11px] text-slate-400 leading-relaxed">{pillar.benchmark}</p>
            </div>
          </div>
        </div>

        {/* ── Description ───────────────────────────── */}
        <section className="mb-8 rounded-2xl p-6 border border-white/[0.06]"
          style={{ background: 'rgba(15,20,40,0.7)' }}>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4" style={{ color: pillar.color }} />
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: pillar.color }}>Core Concept</span>
          </div>
          <p className="text-slate-300 leading-relaxed text-base">
            {kidMode ? pillar.kidExplain : pillar.description}
          </p>
        </section>

        {/* ── Key Terms + Takeaways ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          {/* Key Terms */}
          <section className="rounded-2xl p-6 border border-white/[0.06]" style={{ background: 'rgba(15,20,40,0.7)' }}>
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-4 h-4" style={{ color: pillar.color }} />
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: pillar.color }}>Key Terms</span>
            </div>
            <div className="space-y-4">
              {pillar.keyTerms.map((kt) => (
                <div key={kt.term}>
                  <span className="font-mono text-sm font-bold text-slate-200">{kt.term}</span>
                  <p className="text-slate-500 text-sm leading-relaxed mt-0.5">{kt.definition}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Takeaways */}
          <section className="rounded-2xl p-6 border border-white/[0.06]" style={{ background: 'rgba(15,20,40,0.7)' }}>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-4 h-4" style={{ color: pillar.color }} />
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: pillar.color }}>Key Takeaways</span>
            </div>
            <ul className="space-y-3">
              {pillar.takeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: pillar.color }} />
                  <span className="text-slate-300 text-sm leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ── Pillar Navigation ─────────────────────── */}
        <div className="flex items-center justify-between gap-4">
          {prev ? (
            <Link
              href={`/pillars/${prev.slug}`}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.07] hover:border-white/20 transition-all group"
              style={{ background: 'rgba(15,20,40,0.7)' }}
            >
              <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="font-mono text-[10px] text-slate-600">Previous Pillar</p>
                <p className="font-mono text-xs text-slate-300">{prev.emoji} {prev.title}</p>
              </div>
            </Link>
          ) : (
            <Link href="/pillars" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.07] hover:border-white/20 transition-all font-mono text-xs text-slate-500">
              <ArrowLeft className="w-4 h-4" />
              All Pillars
            </Link>
          )}

          <Link href="/pillars" className="font-mono text-xs text-slate-600 hover:text-slate-400 transition-colors">
            {currentIdx + 1} / {pillars.length}
          </Link>

          {next ? (
            <Link
              href={`/pillars/${next.slug}`}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.07] hover:border-white/20 transition-all group text-right"
              style={{ background: 'rgba(15,20,40,0.7)' }}
            >
              <div>
                <p className="font-mono text-[10px] text-slate-600">Next Pillar</p>
                <p className="font-mono text-xs text-slate-300">{next.emoji} {next.title}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.07] hover:border-white/20 transition-all font-mono text-xs text-slate-500">
              Back to Atlas
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
