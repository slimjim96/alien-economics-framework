'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { GitBranch, Map, TrendingUp } from 'lucide-react'
import { concepts } from '@/data/concepts'

interface NavigationProps {
  activeConcept?: string | null
  visitedCount?: number
  kidMode?: boolean
  onClose?: () => void
  onToggleKidMode?: () => void
}

export default function Navigation({
  activeConcept,
  visitedCount = 0,
  kidMode = false,
  onClose,
  onToggleKidMode,
}: NavigationProps) {
  const total = concepts.length
  const pathname = usePathname()
  const isPillars = pathname?.startsWith('/pillars')

  return (
    <nav className="relative z-20 flex items-center justify-between px-5 py-2.5 bg-atlas-900/80 backdrop-blur-md border-b border-white/[0.04] shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Map className="w-5 h-5 text-amber-500 shrink-0" />
          <span className="font-serif font-bold text-slate-100 text-base tracking-tight">
            The Wealth Atlas
          </span>
        </Link>
        <span className="hidden sm:block text-slate-600 text-xs font-mono">
          · Map the Mechanics of Money
        </span>
      </div>

      {/* Center: section tabs */}
      <div className="hidden md:flex items-center gap-1 bg-atlas-800/80 rounded-lg p-0.5 border border-white/[0.04]">
        <Link
          href="/"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
            !isPillars
              ? 'bg-amber-500 text-atlas-900 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Map className="w-3.5 h-3.5" />
          Concepts
        </Link>
        <Link
          href="/pillars"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
            isPillars
              ? 'bg-amber-500 text-atlas-900 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Pillars
        </Link>
      </div>

      {/* Right: progress + kid toggle + close + github */}
      <div className="flex items-center gap-2">
        {/* Progress pill */}
        {visitedCount > 0 && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-atlas-800/60 border border-white/[0.04]">
            <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${(visitedCount / total) * 100}%` }}
              />
            </div>
            <span className="text-slate-500 font-mono text-xs">
              {visitedCount}<span className="text-slate-700">/{total}</span>
            </span>
          </div>
        )}

        {/* Kid mode toggle */}
        {onToggleKidMode && (
          <button
            onClick={onToggleKidMode}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
              kidMode
                ? 'bg-green-500/20 border-green-500/50 text-green-400'
                : 'bg-transparent border-white/[0.06] text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle kid-friendly mode"
          >
            {kidMode ? '🌱 Kids' : '🎓 Adult'}
          </button>
        )}

        {activeConcept && onClose && (
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-200 font-mono text-xs tracking-widest transition-colors px-2"
          >
            ✕
          </button>
        )}

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 hover:text-slate-300 transition-colors"
          title="View on GitHub"
        >
          <GitBranch className="w-4 h-4" />
        </a>
      </div>
    </nav>
  )
}

