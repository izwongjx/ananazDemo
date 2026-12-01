import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import BackToTopButton from './components/BackToTopButton'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Reviews from './components/Reviews'
import HowItWorks from './components/HowItWorks'
import WhyAnanaz from './components/WhyAnanaz'
import InstagramFeed from './components/InstagramFeed'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import AboutPage from './pages/AboutPage'
import ProductsPage from './pages/ProductsPage'
import TreatmentsPage from './pages/TreatmentsPage'
import BookingPage from './pages/BookingPage'
import TreatmentDetailPage from './pages/TreatmentDetailPage'
import SkinRestorationPage from './pages/SkinRestorationPage'
import GlassSkinPage from './pages/GlassSkinPage'
import SkinRejuvenationPage from './pages/SkinRejuvenationPage'
import BodyWellnessPage from './pages/BodyWellnessPage'
import BranchesPage from './pages/BranchesPage'
import { skinRestorationTreatments } from './data/skinRestoration'
import { glassSkinTreatments } from './data/glassSkin'
import { skinRejuvenationTreatments } from './data/skinRejuvenation'

function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Hero />
      <TrustBar />
      <About />
      <HowItWorks />
      <WhyAnanaz />
      <Reviews />
      <InstagramFeed />
      <FAQ />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <BackToTopButton />
        <Navbar />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/booking" element={<BookingPage />} />

          {/* Signature Collection — 4 main categories */}
          <Route path="/skin-restoration-programme" element={<SkinRestorationPage />} />
          <Route
            path="/skin-restoration-programme/:id"
            element={
              <TreatmentDetailPage
                treatments={skinRestorationTreatments}
                categoryPath="/skin-restoration-programme"
                categoryLabel="Skin Restoration Programme"
              />
            }
          />
          <Route path="/skin-restoration-programme/sebhorreic-keratosis" element={<Navigate to="/skin-restoration-programme/skin-tag" replace />} />
          <Route path="/skin-restoration-programme/seborrheic-keratosis" element={<Navigate to="/skin-restoration-programme/skin-tag" replace />} />
          <Route path="/skin-restoration-programme/oil-cyst" element={<Navigate to="/skin-restoration-programme/milia" replace />} />
          <Route path="/skin-restoration-programme/oil-seed" element={<Navigate to="/skin-restoration-programme/milia" replace />} />
          <Route path="/glass-skin" element={<GlassSkinPage />} />
          <Route
            path="/glass-skin/:id"
            element={
              <TreatmentDetailPage
                treatments={glassSkinTreatments}
                categoryPath="/glass-skin"
                categoryLabel="Glass Skin Therapy"
              />
            }
          />
          <Route path="/skin-rejuvenation-repair" element={<SkinRejuvenationPage />} />
          <Route
            path="/skin-rejuvenation-repair/:id"
            element={
              <TreatmentDetailPage
                treatments={skinRejuvenationTreatments}
                categoryPath="/skin-rejuvenation-repair"
                categoryLabel="Skin Rejuvenation & Repair"
              />
            }
          />
          <Route path="/body-wellness" element={<BodyWellnessPage />} />
          <Route path="/body-wellness/:id" element={<Navigate to="/body-wellness" replace />} />
          <Route path="/branches" element={<BranchesPage />} />

          {/* Legacy paths kept compatible */}
          <Route path="/skin-treatments" element={<Navigate to="/skin-restoration-programme" replace />} />
          <Route path="/skin-treatments/skin-tag" element={<Navigate to="/skin-restoration-programme/skin-tag" replace />} />
          <Route path="/skin-treatments/sebhorreic-keratosis" element={<Navigate to="/skin-restoration-programme/skin-tag" replace />} />
          <Route path="/skin-treatments/seborrheic-keratosis" element={<Navigate to="/skin-restoration-programme/skin-tag" replace />} />
          <Route path="/skin-treatments/milia" element={<Navigate to="/skin-restoration-programme/milia" replace />} />
          <Route path="/skin-treatments/oil-cyst" element={<Navigate to="/skin-restoration-programme/milia" replace />} />
          <Route path="/skin-treatments/oil-seed" element={<Navigate to="/skin-restoration-programme/milia" replace />} />
          <Route path="/skin-treatments/sebaceous-hyperplasia" element={<Navigate to="/skin-restoration-programme/sebaceous-hyperplasia" replace />} />
          <Route path="/skin-treatments/acne" element={<Navigate to="/skin-restoration-programme/acne" replace />} />
          <Route path="/skin-treatments/:id" element={<Navigate to="/skin-restoration-programme" replace />} />
          <Route path="/derma-restructuring" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/derma-restructuring/:id" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/skin-rebirth" element={<Navigate to="/glass-skin" replace />} />
          <Route path="/skin-rebirth/:id" element={<Navigate to="/glass-skin" replace />} />
          <Route path="/skin-bright" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/skin-bright/:id" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/acne" element={<Navigate to="/skin-restoration-programme" replace />} />
          <Route path="/acne/:id" element={<Navigate to="/skin-restoration-programme" replace />} />
          <Route path="/services/skin-treatments" element={<Navigate to="/skin-restoration-programme" replace />} />
          <Route path="/services/glass-skin" element={<Navigate to="/glass-skin" replace />} />
          <Route path="/services/derma-restructuring" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/services/skin-rebirth" element={<Navigate to="/glass-skin" replace />} />
          <Route path="/services/skin-bright" element={<Navigate to="/skin-rejuvenation-repair" replace />} />
          <Route path="/services/acne" element={<Navigate to="/skin-restoration-programme" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
