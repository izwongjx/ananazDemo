import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    { 
      id: 'founder', 
      type: 'founder', 
      leftBadge: '25 Years of Skin Expertise · Kuala Lumpur',
      badge: 'Trusted by thousands of Malaysian women',
      quote: `"I didn't come into beauty to build a business. I came to find the answer my own skin was begging for — then share it with every woman who felt the same."`,
      author: '— Sam, Founder · Ananaz Medispa',
      image: '/images/hero/promo-1.png'
    },
    { 
      id: 'team', 
      type: 'team', 
      leftBadge: 'Team ANANAZ · Selangor & KL Branches',
      badge: 'Team ANANAZ · Certified Specialists',
      quote: `"Our strength is in our people. Certified beauticians and therapists trained in-house to deliver care with skill and genuine empathy."`,
      author: '— Team ANANAZ · Cheras & Bangi',
      image: '/images/hero/promo-2.jpg'
    },
    { 
      id: 'event-2', 
      type: 'event', 
      leftBadge: '25th Anniversary · Special Campaign',
      badge: 'Special Campaign',
      title: '25th Anniversary Signature Skin Revival',
      subtitle: 'Experience our award-winning signature treatments with special celebratory packages.',
      buttonText: 'Explore Treatments',
      link: '/treatments'
    }
  ]

  useEffect(() => {
    // Preload hero images into browser memory for instant lag-free slide switching
    slides.forEach((slide) => {
      if (slide.image) {
        const img = new Image()
        img.src = slide.image
      }
    })
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden"
    >
      {/* ── LEFT SIDE ─────────────────────────────────────────────── */}
      <div className="w-full lg:w-1/2 bg-[#faf6f2] flex flex-col justify-center px-6 lg:px-20 pt-24 lg:pt-28 pb-14 lg:pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl mx-auto lg:mx-0 mt-2 lg:mt-4"
        >
          {/* Top Label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="w-8 sm:w-12 h-[1px] bg-[#c9866b]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={`left-badge-${currentSlide}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-body text-xs sm:text-[13px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#c9866b] font-bold"
              >
                {slides[currentSlide].leftBadge}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-6xl lg:text-[5rem] xl:text-[5.5rem] font-light text-app-text leading-[1.1] mb-6">
            Lived it.<br />
            <span className="text-[#c5876a] italic">Mastered it.</span>
          </h1>

          {/* Subheading */}
          <p className="font-display text-xl lg:text-[22px] italic text-[#9E7D6F] mb-10">
            Dah rasa. Dah kuasai.
          </p>

          {/* Description */}
          <p className="font-body text-base lg:text-[17px] text-[#6b4c3b] leading-[1.8] mb-12 max-w-xl pr-4">
            Sam knows exactly what it feels like to try everything and still wake up 
            disappointed. <strong className="font-semibold text-[#6b4c3b]">She found the answers the hard way</strong> — and has spent <strong className="font-semibold text-[#6b4c3b]">25 years making sure you don't have to.</strong>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
            <Link 
              to="/booking"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#c9856a] text-white font-body text-[15px] font-semibold hover:opacity-90 transition-opacity text-center rounded-full shadow-sm"
            >
              Book Your Consultation
            </Link>
            <Link 
              to="/about"
              className="w-full sm:w-auto px-8 py-3.5 border border-[#2d8b8e] text-[#2d8b8e] font-body text-[15px] font-semibold hover:bg-[#2d8b8e] hover:text-white transition-colors text-center rounded-full"
            >
              Our Story &rarr;
            </Link>
          </div>

        </motion.div>
      </div>

      {/* ── RIGHT SIDE ────────────────────────────────────────────── */}
      <div className="w-full lg:w-1/2 relative flex flex-col justify-end px-8 lg:px-16 py-20 lg:pb-16 lg:pt-0 overflow-hidden bg-dark group min-h-[520px] lg:min-h-auto">
        
        {/* Background Layer */}
        <AnimatePresence mode="wait">
          {slides[currentSlide].type === 'founder' ? (
            <motion.div 
              key="slide-founder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 z-0 overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #1A5F62 0%, #2D8B8E 40%, #3D6060 70%, #2C2621 100%)' }}
            >
              <div className="absolute top-0 right-0 w-[500px] h-[500px] border border-white/10 rounded-full translate-x-1/4 -translate-y-1/4 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] border border-white/10 rounded-full -translate-x-1/4 translate-y-1/4 pointer-events-none" />

              {/* Prominent, Enlarged Founder Cutout */}
              <img 
                src={slides[currentSlide].image}
                alt="Sam, Founder" 
                className="absolute bottom-0 right-0 sm:right-2 lg:right-4 max-h-[88%] lg:max-h-[96%] w-auto object-contain object-bottom pointer-events-none z-0 opacity-95 drop-shadow-xl scale-105 origin-bottom"
              />

              {/* Subtle Gradient Overlay for visual depth and text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
            </motion.div>
          ) : slides[currentSlide].type === 'team' ? (
            <motion.div 
              key="slide-team"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 z-0 overflow-hidden bg-dark"
            >
              <img 
                src={slides[currentSlide].image}
                alt="Team ANANAZ" 
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none opacity-90"
                onError={(e) => { e.currentTarget.src = '/images/hero/Team Ananaz.jpg'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 pointer-events-none" />
            </motion.div>
          ) : (
            <motion.div
              key={`slide-event-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 z-0 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #2C2621 0%, #3D6060 40%, #1A5F62 80%, #2D8B8E 100%)' }}
            >
              <div className="absolute top-1/2 right-10 w-96 h-96 border border-white/10 rounded-full -translate-y-1/2 pointer-events-none" />
              <div className="absolute bottom-10 left-10 w-64 h-64 border border-white/10 rounded-full pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Layer */}
        <AnimatePresence mode="wait">
          {slides[currentSlide].quote ? (
            <motion.div 
              key={`content-quote-${currentSlide}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative z-10 max-w-sm mx-auto lg:mx-0 lg:ml-0 lg:mt-auto"
            >
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/10 bg-black/30 backdrop-blur-sm rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158]" />
                <span className="font-body text-[8px] tracking-[0.2em] uppercase text-cream">
                  {slides[currentSlide].badge}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="font-display text-2xl lg:text-3xl italic text-white leading-snug mb-6">
                {slides[currentSlide].quote}
              </blockquote>

              {/* Author */}
              <p className="font-body text-[9px] tracking-[0.25em] uppercase text-cream/70">
                {slides[currentSlide].author}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`content-event-${currentSlide}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative z-10 max-w-md mx-auto lg:mx-0 lg:ml-0 lg:mt-auto"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 border border-[#c9856a]/30 bg-black/30 backdrop-blur-sm rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9856a]" />
                <span className="font-body text-[9px] tracking-[0.2em] uppercase text-white font-medium">
                  {slides[currentSlide].badge}
                </span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl text-white mb-4 leading-tight">
                {slides[currentSlide].title}
              </h3>
              <p className="font-body text-sm text-cream/80 mb-6 leading-relaxed">
                {slides[currentSlide].subtitle}
              </p>
              {slides[currentSlide].link && (
                <Link
                  to={slides[currentSlide].link!}
                  className="inline-block px-6 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-body text-xs tracking-wider uppercase rounded-full backdrop-blur-sm transition-all"
                >
                  {slides[currentSlide].buttonText} &rarr;
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex justify-between z-20 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 shadow-lg transition-all pointer-events-auto hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={30} />
          </button>
          <button 
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 shadow-lg transition-all pointer-events-auto hover:scale-105 active:scale-95"
          >
            <ChevronRight size={30} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 right-8 z-20 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-white w-6' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
