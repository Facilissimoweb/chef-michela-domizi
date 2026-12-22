import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { MenuProvider } from './components/MenuDrawer'
import { Biografia } from './pages/Biografia'
import { Contatti } from './pages/Contatti'
import { Esperienze } from './pages/Esperienze'
import { Eventi } from './pages/Eventi'
import { Filosofia } from './pages/Filosofia'
import { Home } from './pages/Home'
import { Cookie, Privacy } from './pages/Legal'
import { NotFound } from './pages/NotFound'
import { Pacchetti } from './pages/Pacchetti'
import { Preventivo } from './pages/Preventivo'
import { ServiceDetail } from './pages/ServiceDetail'
import { Servizi } from './pages/Servizi'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="biografia" element={<Biografia />} />
          <Route path="servizi" element={<Servizi />} />
          <Route path="servizi/:slug" element={<ServiceDetail />} />
          <Route path="filosofia" element={<Filosofia />} />
          <Route path="eventi" element={<Eventi />} />
          <Route path="esperienze" element={<Esperienze />} />
          <Route path="pacchetti" element={<Pacchetti />} />
          <Route path="contatti" element={<Contatti />} />
          <Route path="preventivo" element={<Preventivo />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="cookie" element={<Cookie />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <MenuProvider>
          <ScrollToTop />
          <a href="#main" className="sr-only z-[100] rounded-[var(--radius-xs)] bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            Vai al contenuto
          </a>
          <div className="flex min-h-svh flex-col">
            <Pages />
            <Footer />
          </div>
        </MenuProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
