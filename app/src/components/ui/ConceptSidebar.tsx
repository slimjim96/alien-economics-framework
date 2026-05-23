'use client'

import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'
import { concepts } from '@/data/concepts'

interface ConceptSidebarProps {
  activeConcept: string | null
  visitedConcepts: Set<string>
  onSelectConcept: (slug: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export default function ConceptSidebar({
  activeConcept,
  visitedConcepts,
  onSelectConcept,
  collapsed,
  onToggleCollapse,
}: ConceptSidebarProps) {
  const visitedCount = visitedConcepts.size

  return (
    <aside
      className="relative flex flex-col h-full bg-stone-950 border-r border-stone-800 transition-all duration-300 ease-in-out shrink-0 overflow-hidden"
      style={{ width: collapsed ? '2.5rem' : '15rem' }}
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        className="absolute top-3 right-2 z-10 p-1 rounded-md text-stone-500 hover:text-stone-200 hover:bg-stone-800 transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {!collapsed && (
        <>
          {/* Header */}
          <div className="px-4 pt-4 pb-3 border-b border-stone-800/60">
            <p className="section-label text-stone-500">Concepts</p>
            {/* Progress bar */}
            <div className="mt-2 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-stone-500 text-xs">{visitedCount} of {concepts.length} explored</span>
                <span className="text-amber-500 text-xs font-semibold">{Math.round((visitedCount / concepts.length) * 100)}%</span>
              </div>
              <div className="h-1 bg-stone-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-500"
                  style={{ width: `${(visitedCount / concepts.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Concept list */}
          <nav className="flex-1 overflow-y-auto py-2">
            {concepts.map((concept) => {
              const isActive  = activeConcept === concept.slug
              const isVisited = visitedConcepts.has(concept.slug)
              const num = String(concept.id).padStart(2, '0')

              return (
                <button
                  key={concept.slug}
                  onClick={() => onSelectConcept(concept.slug)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-all duration-150 group ${
                    isActive
                      ? 'bg-stone-800'
                      : 'hover:bg-stone-900'
                  }`}
                >
                  {/* Color dot / visited check */}
                  <span className="shrink-0 relative">
                    {isVisited ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <span
                        className="block w-2.5 h-2.5 rounded-full mx-auto"
                        style={{ backgroundColor: concept.color }}
                      />
                    )}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block text-xs font-mono text-stone-600">{num}</span>
                    <span
                      className={`block text-sm font-medium leading-tight truncate transition-colors ${
                        isActive ? 'text-stone-100' : 'text-stone-400 group-hover:text-stone-200'
                      }`}
                    >
                      {concept.title}
                    </span>
                  </span>

                  {isActive && (
                    <span className="shrink-0 w-0.5 h-6 rounded-full bg-amber-500" />
                  )}
                </button>
              )
            })}
          </nav>
        </>
      )}

      {/* Collapsed state — vertical labels */}
      {collapsed && (
        <div className="flex flex-col items-center pt-10 gap-1.5 px-1">
          {concepts.map((concept) => (
            <button
              key={concept.slug}
              onClick={() => onSelectConcept(concept.slug)}
              title={concept.title}
              className="w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-110"
              style={{
                backgroundColor: `${concept.color}33`,
                border: `1px solid ${activeConcept === concept.slug ? concept.color : concept.color + '55'}`,
                outline: activeConcept === concept.slug ? `2px solid ${concept.color}` : undefined,
                outlineOffset: '1px',
              }}
            >
              {visitedConcepts.has(concept.slug) && (
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 block" />
              )}
            </button>
          ))}
        </div>
      )}
    </aside>
  )
}
