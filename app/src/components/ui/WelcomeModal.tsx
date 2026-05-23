'use client'

import { useEffect, useState } from 'react'
import { Map, BookOpen, Globe, TrendingUp } from 'lucide-react'

interface WelcomeModalProps {
  onStart: (kidMode: boolean) => void
}

const STORAGE_KEY = 'wealth-atlas-welcomed'

export default function WelcomeModal({ onStart }: WelcomeModalProps) {
  const [visible, setVisible] = useState(false)
  const [kidMode, setKidMode] = useState(false)

  useEffect(() => {
    const welcomed = localStorage.getItem(STORAGE_KEY)
    if (!welcomed) setVisible(true)
  }, [])

  if (!visible) return null

  function handleStart() {
    localStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
    onStart(kidMode)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fade-in">
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden animate-slide-up border border-white/[0.06]"
        style={{ background: 'linear-gradient(145deg, #0f172a 0%, #090d1a 100%)' }}
      >
        {/* Amber top stripe */}
        <div className="h-0.5 bg-gradient-to-r from-amber-700 via-amber-400 to-amber-600" />

        <div className="p-8 space-y-7">
          {/* Logo / Title */}
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-3">
              <Map className="w-8 h-8 text-amber-500" />
              <h1 className="font-serif text-3xl text-slate-100">The Wealth Atlas</h1>
            </div>
            <p className="section-label text-amber-500/70 text-center">Map the Mechanics of Money</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              An interactive isometric journey through economics, currency, and the hidden systems that shape financial outcomes — for learners of all ages.
            </p>
          </div>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { Icon: Globe,      color: 'text-amber-400', label: 'Explore',    desc: 'Navigate 9 core economic concepts through cards or a 3D landscape' },
              { Icon: BookOpen,   color: 'text-green-400', label: 'Learn',      desc: 'Clear lessons for kids and adults, with real-world examples' },
              { Icon: TrendingUp, color: 'text-sky-400',   label: 'Understand', desc: 'Connect money mechanics to decisions you make every day' },
            ].map(({ Icon, color, label, desc }) => (
              <div
                key={label}
                className="rounded-xl p-3 text-center space-y-2 border border-white/[0.05]"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <Icon className={`w-5 h-5 mx-auto ${color}`} />
                <p className={`font-semibold text-sm ${color}`}>{label}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Mode selector */}
          <div className="space-y-2">
            <p className="section-label text-slate-500 text-center">Who is exploring today?</p>
            <div className="flex rounded-xl overflow-hidden border border-slate-700/50">
              <button
                onClick={() => setKidMode(false)}
                className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 ${
                  !kidMode
                    ? 'bg-amber-600 text-white'
                    : 'bg-atlas-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                🎓 Adult Mode
              </button>
              <button
                onClick={() => setKidMode(true)}
                className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 ${
                  kidMode
                    ? 'bg-green-600 text-white'
                    : 'bg-atlas-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                🌱 Kid-Friendly
              </button>
            </div>
            {kidMode && (
              <p className="text-green-400/80 text-xs text-center font-mono animate-fade-in">
                Big analogies, simple language. Switch any time!
              </p>
            )}
          </div>

          {/* Start CTA */}
          <button
            onClick={handleStart}
            className="w-full py-4 rounded-xl font-semibold text-base tracking-wide bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-900/30 hover:from-amber-500 hover:to-amber-400 active:scale-[0.98] transition-all duration-200"
          >
            Open the Atlas →
          </button>

          <p className="text-slate-700 text-xs text-center font-mono">
            9 concepts · isometric cards · interactive 3D map
          </p>
        </div>
      </div>
    </div>
  )
}

