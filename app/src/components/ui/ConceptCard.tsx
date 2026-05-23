'use client'
import { useState } from 'react'
import { Lightbulb, BookOpen } from 'lucide-react'
import { Concept } from '@/types'
import IsometricIcon from './IsometricIcon'


interface ConceptCardProps {
  concept: Concept
  index: number
  isVisited: boolean
  kidMode: boolean
  onClick: (slug: string) => void
}

export default function ConceptCard({ concept, index, isVisited, kidMode, onClick }: ConceptCardProps) {
  const [hovered, setHovered] = useState(false)
  const num = String(concept.id).padStart(2, '0')

  const shadowDepth = hovered ? '10px, 10px' : '6px, 6px'
  const shadowOpacity = hovered ? 0.28 : 0.16

  return (
    <article
      className="relative cursor-pointer select-none"
      style={{
        animationName: 'staggerIn',
        animationDuration: '0.45s',
        animationFillMode: 'both',
        animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        animationDelay: `${index * 65}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(concept.slug)}
    >
      {/* Isometric depth shadow */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          transform: `translate(${shadowDepth})`,
          background: concept.color,
          opacity: shadowOpacity,
          transition: 'transform 0.3s ease, opacity 0.3s ease',
          zIndex: 0,
        }}
      />

      {/* Card surface */}
      <div
        className="relative z-10 rounded-xl border overflow-hidden flex flex-col"
        style={{
          background: 'linear-gradient(145deg, #0f172a 0%, #080e1c 100%)',
          borderColor: hovered ? concept.color + '60' : 'rgba(255,255,255,0.06)',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
          boxShadow: hovered ? `0 12px 32px ${concept.color}20` : 'none',
        }}
      >
        {/* Top color stripe */}
        <div className="h-0.5 w-full" style={{ background: concept.color }} />

        {/* Card header */}
        <div className="px-4 pt-4 pb-2 flex items-start justify-between gap-2">
          <div>
            <p
              className="section-label mb-1"
              style={{ color: concept.color, opacity: 0.8 }}
            >
              {num}
            </p>
            <h3 className="font-serif text-slate-100 text-base leading-tight">{concept.title}</h3>
            <p className="text-slate-500 text-xs mt-0.5 leading-snug">{concept.subtitle}</p>
          </div>
          <div className="shrink-0 -mt-1">
            <IsometricIcon
              type={concept.landmark}
              color={concept.color}
              size={68}
              animated={hovered}
            />
          </div>
        </div>

        {/* Core teaser */}
        <div className="px-4 pb-3">
          <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
            {kidMode ? concept.kidDescription : concept.learningObjectives[0]}
          </p>
        </div>

        {/* Did you know teaser */}
        {concept.didYouKnow && (
          <div className="mx-4 mb-3 px-3 py-2 rounded-lg bg-amber-950/30 border border-amber-900/30 flex items-start gap-1.5">
            <Lightbulb className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-amber-300/80 text-xs leading-relaxed line-clamp-2">
              {concept.didYouKnow}
            </p>
          </div>
        )}

        {/* Footer */}
        <div
          className="mt-auto border-t px-4 py-2.5 flex items-center justify-between"
          style={{ borderColor: 'rgba(255,255,255,0.04)' }}
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-slate-600 text-xs">
              <BookOpen className="w-3 h-3" />
              {concept.keyTerms.length} terms
            </span>
            <span className="text-slate-600 text-xs">
              {concept.learningObjectives.length} goals
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isVisited && (
              <span className="text-green-400 text-xs font-mono">✓ learned</span>
            )}
            <span
              className="text-xs font-semibold tracking-wide transition-all duration-200"
              style={{ color: hovered ? concept.color : 'rgba(255,255,255,0.25)' }}
            >
              Explore →
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
