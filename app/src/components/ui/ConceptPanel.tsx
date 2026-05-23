'use client'

import { useState } from 'react'
import { CheckCircle, Lightbulb, BookOpen, Target, Globe } from 'lucide-react'
import { concepts } from '@/data/concepts'
import ConceptStory from './ConceptStory'

interface ConceptPanelProps {
  slug: string
  initialKidMode?: boolean
  isVisited: boolean
  onClose: () => void
  onMarkVisited: (slug: string) => void
}

export default function ConceptPanel({
  slug,
  initialKidMode = false,
  isVisited,
  onClose,
  onMarkVisited,
}: ConceptPanelProps) {
  const [kidMode, setKidMode] = useState(initialKidMode)
  const concept = concepts.find((c) => c.slug === slug)
  if (!concept) return null

  const num = String(concept.id).padStart(2, '0')

  return (
    <div
      className={`h-full flex flex-col overflow-hidden bg-gradient-to-b ${concept.bgGradient} border-l border-slate-800`}
    >
      {/* ── Header ──────────────────────────────── */}
      <div className="flex items-start justify-between px-5 py-4 border-b border-slate-800/60 shrink-0">
        <div className="flex-1 min-w-0">
          <p className="section-label mb-1" style={{ color: concept.color }}>
            Concept {num} · The Wealth Atlas
          </p>
          <h2 className="font-serif text-xl text-slate-100 leading-tight">{concept.title}</h2>
          <p className="text-slate-400 text-sm mt-0.5">{concept.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 ml-3 shrink-0">
          {/* Kid / Adult toggle */}
          <button
            onClick={() => setKidMode((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border ${
              kidMode
                ? 'bg-green-500/20 border-green-500 text-green-300'
                : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-500'
            }`}
            title="Toggle reading level"
          >
            {kidMode ? '🌱 Kid' : '🎓 Adult'}
          </button>

          {/* Close */}
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-200 transition-colors p-1 rounded-md hover:bg-slate-800"
            aria-label="Close panel"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Animated Story ───────────────────────── */}
      <ConceptStory slug={slug} />

      {/* ── Scrollable lesson content ────────────── */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 text-sm">

        {/* Learning Objectives */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 shrink-0" style={{ color: concept.color }} />
            <span className="section-label" style={{ color: concept.color }}>Learning Objectives</span>
          </div>
          <ul className="space-y-2">
            {concept.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300 leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: concept.color }} />
                {obj}
              </li>
            ))}
          </ul>
        </section>

        {/* Core Concept */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 shrink-0" style={{ color: concept.color }} />
            <span className="section-label" style={{ color: concept.color }}>
              {kidMode ? 'Explained Simply' : 'Core Concept'}
            </span>
          </div>

          {kidMode ? (
            <div
              className="rounded-xl p-4 border-2"
              style={{ backgroundColor: `${concept.color}14`, borderColor: `${concept.color}40` }}
            >
              <p className="text-slate-100 text-base leading-relaxed kid-pulse">{concept.kidDescription}</p>
            </div>
          ) : (
          <p className="text-slate-300 leading-relaxed">{concept.description}</p>
          )}
        </section>

        {/* Key Terms */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="section-label" style={{ color: concept.color }}>Key Terms</span>
          </div>
          <div className="space-y-2">
            {concept.keyTerms.map(({ term, definition }) => (
              <div key={term} className="rounded-lg bg-slate-900/70 border border-slate-800 p-3">
                <p className="text-slate-100 font-semibold text-xs mb-1">{term}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{definition}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Did You Know */}
        <section className="rounded-xl bg-amber-950/40 border border-amber-900/50 p-4">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="section-label text-amber-500 mb-1.5">Did You Know?</p>
              <p className="text-slate-300 leading-relaxed">{concept.didYouKnow}</p>
            </div>
          </div>
        </section>

        {/* In the Real World */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 shrink-0" style={{ color: concept.color }} />
            <span className="section-label" style={{ color: concept.color }}>In the Real World</span>
          </div>
          <blockquote
            className="border-l-2 pl-4 text-slate-400 italic leading-relaxed"
            style={{ borderColor: concept.color }}
          >
              <p className="text-slate-300 leading-relaxed">{concept.fieldObservation}</p>
          </blockquote>
        </section>

        {/* Key Takeaways */}
        <section>
          <p className="section-label text-slate-500 mb-3">Key Takeaways</p>
          <ul className="space-y-2.5">
            {concept.keyTakeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-2.5 text-slate-300 leading-relaxed">
                <span
                  className="mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                  style={{ backgroundColor: `${concept.color}22`, color: concept.color }}
                >
                  {i + 1}
                </span>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Mark as Learned / Docs ref */}
        <div className="pt-2 space-y-3">
          <button
            onClick={() => onMarkVisited(concept.slug)}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              isVisited
                ? 'bg-green-900/40 border border-green-700/60 text-green-400 cursor-default'
                : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white active:scale-[0.98]'
            }`}
            disabled={isVisited}
          >
            <CheckCircle className="w-4 h-4" />
            {isVisited ? 'Concept Marked as Learned ✓' : 'Mark as Learned'}
          </button>

          <p className="text-slate-700 text-xs text-center font-mono">
            docs/concepts/{num}-{concept.slug}.md
          </p>
        </div>
      </div>
    </div>
  )
}

