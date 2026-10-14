import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { waBranch, type Branch } from '../lib/whatsapp'

interface BranchInfo {
  id: Branch
  num: string
  name: string
  shortName: string
  tag: string
  address: string
  phone: string
  hours: string
  mapsUrl: string
  coverImg: string
  gallery: string[]
}

const branches: BranchInfo[] = [
  {
    id: 'btho',
    num: '01',
    name: 'Bandar Tun Hussein Onn',
    shortName: 'BTHO (Headquarters)',
    tag: 'Headquarters',
    address: 'No. 26B, Lake Valley, Town Park 1, Jalan Suarasa 8/4, Batu 9, 43200 Cheras, Selangor',
    phone: '+60143322893',
    hours: 'Tue – Sun, 9:00am – 6:00pm\nClosed Monday',
    mapsUrl: 'https://maps.google.com/?q=Ananaz+MediSpa+Cheras+Selangor',
    coverImg: '/images/branches/BTHO/IMG_1408.jpg',
    gallery: [
      '/images/branches/BTHO/IMG_1408.jpg',
      '/images/branches/BTHO/IMG_1380.jpg',
      '/images/branches/BTHO/17aa35c2-6db7-4eb8-8482-b856a11950f0.jpg',
      '/images/branches/BTHO/906fe011-5eb5-46bf-836a-a3f13e94e8ec.jpg',
      '/images/branches/BTHO/IMG_1437.jpg',
    ]
  },
  {
    id: 'bangi',
    num: '02',
    name: 'Bangi',
    shortName: 'Bangi Section 9',
    tag: 'Branch',
    address: 'Bangi Section 9, 43650 Bandar Baru Bangi, Selangor',
    phone: '+60389208872',
    hours: 'Tue – Sun, 9:00am – 6:00pm\nClosed Monday',
    mapsUrl: 'https://maps.google.com/?q=Ananaz+MediSpa+Bangi',
    coverImg: '/images/branches/BANGI/IMG_1376.jpg',
    gallery: [
      '/images/branches/BANGI/IMG_1376.jpg',
      '/images/branches/BANGI/IMG_1443.jpg',
      '/images/branches/BANGI/Room.jpg',
      '/images/branches/BANGI/IMG_1382.jpg',
      '/images/branches/BANGI/IMG_1383.jpg',
      '/images/branches/BANGI/IMG_1384.jpg',
      '/images/branches/BANGI/IMG_1385.jpg',
    ]
  },
]

export default function BranchesPage() {
  const [activeGallery, setActiveGallery] = useState<Branch>('btho')
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null)

  const currentBranch = branches.find(b => b.id === activeGallery) || branches[0]
  const currentGallery = currentBranch.gallery

  const handleNextPhoto = useCallback(() => {
    if (activePhotoIndex === null) return
    setActivePhotoIndex((activePhotoIndex + 1) % currentGallery.length)
  }, [activePhotoIndex, currentGallery.length])

  const handlePrevPhoto = useCallback(() => {
    if (activePhotoIndex === null) return
    setActivePhotoIndex((activePhotoIndex - 1 + currentGallery.length) % currentGallery.length)
  }, [activePhotoIndex, currentGallery.length])

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return
      if (e.key === 'Escape') setActivePhotoIndex(null)
      if (e.key === 'ArrowRight') handleNextPhoto()
      if (e.key === 'ArrowLeft') handlePrevPhoto()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePhotoIndex, handleNextPhoto, handlePrevPhoto])

  return (
    <div className="bg-cream min-h-screen">
            
      {/* ── HERO SECTION ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 lg:px-10 bg-dark text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#E8C98A 1px, transparent 1px)', backgroundSize: '36px 36px' }}
        />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-6 font-bold flex justify-center items-center gap-3"
          >
            <span className="w-8 h-px bg-gold" />
            Our Locations
            <span className="w-8 h-px bg-gold" />
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl font-semibold mb-6"
          >
            Always Close to You
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Discover your nearest Ananaz MediSpa sanctuary in Selangor. 
            Step into a world of transformation and premium care.
          </motion.p>
        </div>
      </section>

      {/* ── BRANCHES CARDS ────────────────────────────────────────────── */}
      <section className="pt-20 pb-10 lg:pt-32 lg:pb-16 px-6 lg:px-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {branches.map((branch, i) => (
            <motion.div 
              key={branch.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex flex-col group"
            >
              
              {/* Cover Image Top */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 mb-5 lg:mb-6">
                <img 
                  src={branch.coverImg} 
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 z-10"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent z-15 pointer-events-none" />

                {/* Decorative number behind gradient */}
                <div className="absolute -bottom-2 -right-2 font-display text-[6rem] lg:text-[7rem] font-bold text-white/20 select-none leading-none z-20 pointer-events-none">
                  {branch.num}
                </div>
                
                <div className="absolute top-4 left-4 lg:top-5 lg:left-5 z-20">
                  {branch.tag === 'Headquarters' ? (
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase font-bold text-white bg-dark/70 backdrop-blur-md border border-gold/40 px-3.5 py-1.5 rounded-full shadow-sm">
                      Headquarters (HQ)
                    </span>
                  ) : (
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase font-bold text-white bg-dark/70 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full shadow-sm">
                      Branch
                    </span>
                  )}
                </div>

                <button 
                  onClick={() => setActiveGallery(branch.id)}
                  className="absolute bottom-4 left-4 z-20 font-body text-[10px] tracking-widest uppercase font-bold text-white bg-white/20 backdrop-blur-md hover:bg-white hover:text-dark px-3.5 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 opacity-90 group-hover:opacity-100"
                >
                  <Maximize2 size={12} /> View Gallery ({branch.gallery.length} photos)
                </button>
              </div>

              {/* Content Bottom */}
              <div className="flex flex-col flex-grow">
                <h2 className="font-display text-2xl lg:text-3xl font-semibold text-dark mb-3 lg:mb-5 leading-tight group-hover:text-gold transition-colors duration-300">
                  {branch.name}
                </h2>

                <div className="space-y-2.5 lg:space-y-3 mb-6 lg:mb-8 flex-grow">
                  <div className="flex gap-3 items-start">
                    <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                    <span className="font-body text-xs lg:text-sm text-muted leading-relaxed">{branch.address}</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <Phone size={16} className="text-gold flex-shrink-0" />
                    <span className="font-body text-xs lg:text-sm font-medium text-dark">{branch.phone}</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Clock size={16} className="text-gold flex-shrink-0 mt-0.5" />
                    <div className="font-body text-xs lg:text-sm text-muted whitespace-pre-line leading-relaxed">{branch.hours}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 lg:gap-3">
                  <a
                    href={waBranch(branch.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-premium btn-premium-solid py-3.5 text-[9px] lg:text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                  >
                    WhatsApp Branch
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-divider text-dark font-body text-[9px] lg:text-[10px] px-4 py-3.5 tracking-widest uppercase font-bold hover:bg-white hover:shadow-sm hover:border-dark/20 transition-all duration-300 group rounded-none"
                  >
                    <ExternalLink size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── GALLERY SECTION ───────────────────────────────────────────── */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 max-w-7xl mx-auto border-t border-divider">
        {/* Gallery Header & Filters */}
        <div className="flex flex-col mb-12">
          {/* Centered Large Header */}
          <div className="text-center mb-10 lg:mb-14">
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-2 font-bold">Discover The Environment</p>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-dark mb-4">Our Branches Gallery</h2>
            <p className="font-body text-muted text-sm max-w-md mx-auto">Click any photo to view in full size.</p>
          </div>

          {/* Centered Filter Tabs */}
          <div className="flex justify-center items-center gap-3 w-full">
            {branches.map((branch) => {
              const isActive = branch.id === activeGallery
              return (
                <button
                  key={branch.id}
                  onClick={() => {
                    setActiveGallery(branch.id)
                    setActivePhotoIndex(null)
                  }}
                  className={`px-6 py-3 rounded-full font-body text-xs tracking-widest uppercase font-bold transition-all duration-300 text-center leading-tight ${
                    isActive 
                      ? 'bg-dark text-white shadow-md' 
                      : 'bg-white text-dark/70 hover:bg-cream hover:text-dark border border-divider shadow-sm'
                  }`}
                >
                  {branch.name} ({branch.gallery.length})
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Image Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGallery}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentGallery.map((photoSrc, i) => (
              <motion.div 
                key={photoSrc}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                onClick={() => setActivePhotoIndex(i)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white border border-divider shadow-sm hover:shadow-xl transition-all duration-500 aspect-[4/3]"
              >
                <img 
                  src={photoSrc} 
                  alt={`${currentBranch.name} Branch Photo`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <Maximize2 size={20} />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── LIGHTBOX MODAL ────────────────────────────────────────────── */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 select-none"
            onClick={() => setActivePhotoIndex(null)}
          >
            {/* Top Bar */}
            <div className="w-full max-w-6xl flex justify-between items-center text-white/80 z-20" onClick={(e) => e.stopPropagation()}>
              <div className="font-body text-xs tracking-widest uppercase font-bold text-gold">
                {currentBranch.name} • {activePhotoIndex + 1} of {currentGallery.length}
              </div>
              <button 
                onClick={() => setActivePhotoIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Close photo modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main Photo Area */}
            <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4" onClick={(e) => e.stopPropagation()}>
              {/* Prev Button */}
              <button 
                onClick={handlePrevPhoto}
                className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-dark/60 hover:bg-gold border border-white/20 hover:border-gold flex items-center justify-center text-white transition-all shadow-lg"
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Photo */}
              <motion.div 
                key={activePhotoIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-h-[82vh] max-w-full flex items-center justify-center overflow-hidden rounded-xl shadow-2xl"
              >
                <img 
                  src={currentGallery[activePhotoIndex]} 
                  alt={`${currentBranch.name} Branch Photo`}
                  className="max-h-[82vh] max-w-full object-contain rounded-xl"
                />
              </motion.div>

              {/* Next Button */}
              <button 
                onClick={handleNextPhoto}
                className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-dark/60 hover:bg-gold border border-white/20 hover:border-gold flex items-center justify-center text-white transition-all shadow-lg"
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  )
}

