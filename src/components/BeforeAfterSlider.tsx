import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface BeforeAfterSliderProps {
  /** Separate before image */
  beforeSrc: string
  /** Separate after image */
  afterSrc: string
  /** Optional class for the outer container */
  className?: string
  /** Aspect ratio of the panel, e.g. "4/5" or "4/3". Defaults to "4/5" */
  aspectRatio?: string
  /** Default active mode: 'before' or 'after' */
  defaultState?: 'before' | 'after'
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  className = '',
  aspectRatio = '4/5',
  defaultState = 'before',
}: BeforeAfterSliderProps) {
  const [activeMode, setActiveMode] = useState<'before' | 'after'>(defaultState)
  const [beforeError, setBeforeError] = useState(false)
  const [afterError, setAfterError] = useState(false)
  const dragStartX = useRef<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (dragStartX.current === null) return
    const diffX = e.changedTouches[0].clientX - dragStartX.current
    if (diffX > 30) {
      setActiveMode('after')
    } else if (diffX < -30) {
      setActiveMode('before')
    }
    dragStartX.current = null
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX
  }

  const handleMouseUp = (e: React.MouseEvent) => {
    if (dragStartX.current === null) return
    const diffX = e.clientX - dragStartX.current
    if (diffX > 30) {
      setActiveMode('after')
    } else if (diffX < -30) {
      setActiveMode('before')
    }
    dragStartX.current = null
  }

  const isBefore = activeMode === 'before'
  const currentSrc = isBefore ? beforeSrc : afterSrc
  const currentError = isBefore ? beforeError : afterError

  return (
    <div
      className={`relative overflow-hidden select-none rounded-2xl shadow-xl bg-[#F4EFEA] group ${className}`}
      style={{ aspectRatio }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Centered Image Display */}
      <AnimatePresence mode="wait">
        {!currentError ? (
          <motion.img
            key={activeMode}
            src={currentSrc}
            alt={isBefore ? 'Before treatment' : 'After treatment'}
            draggable={false}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover object-center relative z-10"
            onError={() => {
              if (isBefore) setBeforeError(true)
              else setAfterError(true)
            }}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-muted/60 bg-[#F4EFEA] z-10">
            <span className="font-body text-xs font-bold uppercase tracking-wider text-muted/40">
              {isBefore ? 'Before' : 'After'}
            </span>
            <span className="font-body text-[9px] uppercase tracking-widest text-muted/30 mt-1">
              Photo Pending
            </span>
          </div>
        )}
      </AnimatePresence>

      {/* Clear Centered Mode Badge at Top-Left */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <span
          className={`font-body text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md transition-all duration-300 ${
            isBefore
              ? 'bg-dark/80 text-white border border-white/20'
              : 'bg-gold/90 text-white border border-gold/40'
          }`}
        >
          {isBefore ? 'BEFORE' : 'AFTER'}
        </span>
      </div>

      {/* Bottom Switcher Pill: [ BEFORE ] | [ AFTER ] */}
      <div
        className="absolute bottom-4 inset-x-4 z-30 flex justify-center pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="inline-flex items-center p-1 rounded-full bg-dark/70 backdrop-blur-md border border-white/20 shadow-lg">
          <button
            type="button"
            onClick={() => setActiveMode('before')}
            className={`px-4 py-1.5 rounded-full font-body text-[9px] font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
              isBefore
                ? 'bg-white text-dark shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            BEFORE
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('after')}
            className={`px-4 py-1.5 rounded-full font-body text-[9px] font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
              !isBefore
                ? 'bg-gold text-white shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            AFTER
          </button>
        </div>
      </div>
    </div>
  )
}

