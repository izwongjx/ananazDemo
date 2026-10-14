import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { waProduct } from '../lib/whatsapp'
import { useCart } from '../context/CartContext'

import { productsData } from '../data/products'

export default function Products() {
  const { addItem, setIsCartOpen } = useCart()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="products" ref={ref} className="bg-cream py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              className="font-body text-xs tracking-[0.25em] uppercase text-gold flex items-center gap-3 mb-4"
            >
              <span className="inline-block w-8 h-px bg-gold" />
              Our Products
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl lg:text-5xl font-semibold text-dark"
            >
              Skincare You Can Trust.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-body text-sm font-medium text-dark border-b border-dark/40 pb-0.5 hover:text-gold hover:border-gold transition-all duration-300"
            >
              View All Products & Details
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Product strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {productsData.slice(0, 6).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="product-card bg-white group border border-divider"
            >
              <div className="relative w-full h-52 bg-[#F0EBE3] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p.icon size={48} className="text-gold/20" />
                </div>
                {p.image && (
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.style.opacity = '0'; }}
                  />
                )}
              </div>
              <div className="p-5 border-t border-divider group-hover:border-gold transition-colors duration-300">
                <span className="font-body text-[10px] tracking-[0.18em] uppercase text-gold">{p.tag}</span>
                <h3 className="font-display text-xl font-semibold text-dark mt-1 mb-3">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-gold">{p.price}</span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/products#${p.id}`}
                    >
                      <motion.span
                        whileTap={{ scale: 0.96 }}
                        className="btn-premium btn-premium-outline px-4 py-2 text-[10px] tracking-widest uppercase font-bold cursor-pointer"
                      >
                        Details
                      </motion.span>
                    </Link>

                    <button
                      onClick={() => {
                        addItem({ id: p.id, name: p.name, price: p.price })
                        setIsCartOpen(true)
                      }}
                    >
                      <motion.span
                        whileTap={{ scale: 0.96 }}
                        className="btn-premium btn-premium-solid shimmer px-4 py-2 text-[10px] tracking-widest uppercase font-bold cursor-pointer flex items-center gap-2"
                      >
                        Add to Cart
                        <ShoppingBag size={12} />
                      </motion.span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
