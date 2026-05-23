'use client'

import { useState, useCallback } from 'react'
import Navigation from '@/components/ui/Navigation'
import ConceptPanel from '@/components/ui/ConceptPanel'
import ConceptCard from '@/components/ui/ConceptCard'
import WelcomeModal from '@/components/ui/WelcomeModal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { concepts } from '@/data/concepts'

export default function Home() {
  const [activeConcept, setActiveConcept]     = useState<string | null>(null)
  const [visitedConcepts, setVisitedConcepts] = useState<Set<string>>(new Set())
  const [kidMode, setKidMode]                 = useState(false)

  const handleMarkVisited = useCallback((slug: string) => {
    setVisitedConcepts((prev) => new Set([...prev, slug]))
  }, [])

  const handleSelectConcept = useCallback((slug: string) => {
    setActiveConcept(slug)
  }, [])

  const handleWelcomeStart = useCallback((selectedKidMode: boolean) => {
    setKidMode(selectedKidMode)
  }, [])

  const handleClose = useCallback(() => setActiveConcept(null), [])

  return (
    <main className="flex flex-col h-screen w-screen overflow-hidden atlas-bg">
      {/* Dot grid overlay */}
      <div className="pointer-events-none fixed inset-0 grid-pattern opacity-60 z-0" />

      {/* Welcome modal — first-visit only */}
      <WelcomeModal onStart={handleWelcomeStart} />

      {/* Navigation */}
      <Navigation
        activeConcept={activeConcept}
        visitedCount={visitedConcepts.size}
        kidMode={kidMode}
        onClose={handleClose}
        onToggleKidMode={() => setKidMode((v) => !v)}
      />

      {/* ── Main layout ─────────────────────────────── */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        <div className="flex flex-1 overflow-hidden">

          {/* Scrollable card grid */}
          <div className="flex-1 overflow-y-auto px-6 pt-6 pb-8">
            {/* Hero stats — hide when panel open */}
            {!activeConcept && (
              <div className="mb-8 animate-slide-up">
                <div className="flex items-end gap-3 mb-1">
                  <h1 className="font-serif text-3xl text-slate-100 leading-tight">
                    The <span className="gradient-text">Wealth Atlas</span>
                  </h1>
                </div>
                <p className="text-slate-500 text-sm mb-6 font-mono tracking-wide">
                  Map the mechanics of money — for everyone.
                </p>

                {/* Animated stat pills */}
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: 'Concepts',       target: 9,  suffix: '' },
                    { label: 'Key Terms',      target: 27, suffix: '' },
                    { label: 'Learning Modes', target: 2,  suffix: '' },
                    { label: 'Completed',      target: visitedConcepts.size, suffix: `/${concepts.length}` },
                  ].map(({ label, target, suffix }) => (
                    <div
                      key={label}
                      className="glass rounded-xl px-4 py-2.5 flex items-center gap-2.5 border border-white/5"
                    >
                      <AnimatedCounter
                        target={target}
                        suffix={suffix}
                        className="text-amber-400 font-mono text-xl font-bold tabular-nums"
                      />
                      <span className="text-slate-500 text-xs">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Concept card grid */}
            <div
              className="grid gap-4"
              style={{
                gridTemplateColumns: activeConcept
                  ? 'repeat(auto-fill, minmax(260px, 1fr))'
                  : 'repeat(auto-fill, minmax(300px, 1fr))',
              }}
            >
              {concepts.map((concept, i) => (
                <ConceptCard
                  key={concept.slug}
                  concept={concept}
                  index={i}
                  isVisited={visitedConcepts.has(concept.slug)}
                  kidMode={kidMode}
                  onClick={handleSelectConcept}
                />
              ))}
            </div>
          </div>

          {/* Concept detail panel (slides in from right) */}
          {activeConcept && (
            <div
              className="h-full border-l border-slate-800/60 shrink-0 animate-slide-right"
              style={{ width: '42%', minWidth: '340px', maxWidth: '540px' }}
            >
              <ConceptPanel
                slug={activeConcept}
                initialKidMode={kidMode}
                isVisited={visitedConcepts.has(activeConcept)}
                onClose={handleClose}
                onMarkVisited={handleMarkVisited}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

