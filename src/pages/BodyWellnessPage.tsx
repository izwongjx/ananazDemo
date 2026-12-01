import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Flower2 } from 'lucide-react'
import { alaCarteServices, bridalPackages } from '../data/bodyWellness'
import { waBook } from '../lib/whatsapp'

type Tab = 'menu' | 'bridal'

export default function BodyWellnessPage() {
  const [tab, setTab] = useState<Tab>('menu')
  const [packageId, setPackageId] = useState(bridalPackages[0].id)
  const activePackage = bridalPackages.find((p) => p.id === packageId) ?? bridalPackages[0]

  return (
    <div className="bg-cream min-h-screen">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-12 lg:pt-36 lg:pb-24" style={{ background: 'linear-gradient(145deg, #1A5F62 0%, #2D8B8E 40%, #3D6060 70%, #2C2621 100%)' }}>
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#E8C98A 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="font-body text-xs tracking-[0.25em] uppercase text-gold flex items-center gap-3 mb-5 font-bold">
              <span className="w-8 h-px bg-gold inline-block" /> Signature Collection · 04
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl lg:text-7xl font-semibold text-off-white leading-[1.08] max-w-3xl mb-6">
              Body Wellness<br /><span className="text-white italic">Collection.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="font-body text-white text-base leading-relaxed max-w-lg">
              Restore your body, renew your mind. Choose from our complete Body Rituals menu or discover a signature bridal spa ritual designed around your day.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex relative lg:pl-12 items-center justify-start lg:justify-end"
          >
            <div className="absolute -top-20 -left-6 lg:left-24 text-[15rem] leading-none font-serif text-white/[0.04] select-none pointer-events-none">
              “
            </div>
            <blockquote className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-off-white leading-[1.25] relative z-10">
              “Wellness<br />
              isn’t a luxury. It’s part of <br />
              <span className="text-gold italic font-normal">caring for yourself.</span>”
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* ── TABS ─────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 lg:pt-20">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            { id: 'menu' as Tab, label: 'Body Rituals' },
            { id: 'bridal' as Tab, label: 'Signature Bridal Spa' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center justify-center px-7 py-3.5 rounded-full font-body text-[11px] tracking-wider uppercase font-bold transition-all duration-300 ${
                tab === item.id
                  ? 'bg-gold text-white shadow-md scale-105'
                  : 'bg-white text-dark/70 hover:text-gold border border-divider hover:border-gold shadow-sm'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence mode="wait">
        {tab === 'menu' ? (
          <motion.section
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24"
          >
            <div className="max-w-2xl mb-12 lg:mb-16">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold font-bold mb-4">Body Rituals</p>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-dark mb-5">Ala Carte Services</h2>
              <p className="font-body text-sm lg:text-base text-muted leading-relaxed">
                Choose a single therapy or build your own ritual. Every service is performed by our trained therapists in a calm, private setting.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
              {alaCarteServices.map((service, index) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between gap-6 border-b border-divider py-5 group"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-body text-[10px] text-muted tracking-widest shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg lg:text-xl font-semibold text-dark group-hover:text-[#C18C74] transition-colors duration-300">
                        {service.name}
                      </h3>
                      {service.duration && (
                        <p className="font-body text-[11px] text-muted tracking-wide mt-1">{service.duration}</p>
                      )}
                    </div>
                  </div>
                  <span className="font-display text-lg lg:text-xl font-medium text-[#C18C74] shrink-0">{service.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-white border border-divider rounded-2xl p-6 lg:p-8">
              <p className="font-body text-sm text-muted leading-relaxed max-w-xl">
                Prices are inclusive of therapist service. Kindly arrive 10 minutes early so you can settle in and complete a short wellness consultation.
              </p>
              <a
                href={waBook('Body Rituals · Ala Carte')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-white px-7 py-3.5 rounded-full font-body text-[10px] tracking-widest uppercase font-bold hover:bg-peach transition-colors duration-300 shrink-0"
              >
                Book a Session
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="bridal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24"
          >
            <div className="max-w-2xl mb-12 lg:mb-16">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold font-bold mb-4">Bridal Collection</p>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-dark mb-5">Signature Bridal Spa</h2>
              <p className="font-body text-sm lg:text-base text-muted leading-relaxed">
                Traditional Malay bridal rituals, thoughtfully layered so you feel calm, cared for and ready for the day.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mb-10 lg:mb-14">
              {bridalPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setPackageId(pkg.id)}
                  className={`inline-flex flex-col items-start px-5 py-3 rounded-2xl border transition-all duration-300 ${
                    pkg.id === packageId
                      ? 'bg-[#1A5F62] border-[#1A5F62] text-white shadow-md'
                      : 'bg-white border-divider text-dark hover:border-gold'
                  }`}
                >
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase font-bold">{pkg.name}</span>
                  <span className={`font-display text-base mt-0.5 ${pkg.id === packageId ? 'text-gold' : 'text-[#C18C74]'}`}>{pkg.price}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePackage.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2rem] border border-divider overflow-hidden shadow-sm"
              >
                <div className="relative min-h-[280px] lg:min-h-[460px] bg-gradient-to-br from-[#398880] to-[#1A3C3A] overflow-hidden">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/30 gap-3">
                    <Flower2 size={48} />
                    <span className="font-body text-[10px] tracking-[0.3em] uppercase">Package Preview</span>
                  </div>
                  {activePackage.image && (
                    <img
                      src={activePackage.image}
                      alt={activePackage.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                  )}
                  <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-white/50 shadow-sm">
                    <span className="font-body text-[10px] uppercase tracking-widest text-[#C18C74] font-bold">{activePackage.price}</span>
                  </div>
                </div>

                <div className="p-7 lg:p-12 flex flex-col">
                  <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold font-bold mb-3">Signature Bridal Package</p>
                  <h3 className="font-display text-3xl lg:text-4xl font-semibold text-dark mb-3">{activePackage.name}</h3>
                  <p className="font-body text-sm text-muted leading-relaxed mb-8">{activePackage.tagline}</p>

                  <p className="font-body text-[10px] tracking-[0.25em] uppercase text-dark/50 font-bold mb-4">What’s Included</p>
                  <ul className="space-y-3 mb-10">
                    {activePackage.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#EEF7F6] flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={12} className="text-[#2b7a71]" />
                        </span>
                        <span className="font-body text-sm text-dark/75 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waBook(`${activePackage.name} Bridal Package`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 bg-gold text-white px-7 py-4 rounded-full font-body text-[11px] tracking-widest uppercase font-bold hover:bg-peach transition-colors duration-300"
                  >
                    Enquire About This Package
                    <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
