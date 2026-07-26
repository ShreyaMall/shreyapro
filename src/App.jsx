import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import FloatingBlobs from './components/FloatingBlobs';

// Lazy-loaded pages
const Home         = lazy(() => import('./pages/Home'));
const About        = lazy(() => import('./pages/About'));
const Resume       = lazy(() => import('./pages/Resume'));
const Skills       = lazy(() => import('./pages/Skills'));
const Projects     = lazy(() => import('./pages/Projects'));
const Contact      = lazy(() => import('./pages/Contact'));
const Experience   = lazy(() => import('./pages/Experience'));
const Education    = lazy(() => import('./pages/Education'));
const Certificates = lazy(() => import('./pages/Certificates'));
const Blog         = lazy(() => import('./pages/Blog'));
const NotFound     = lazy(() => import('./pages/NotFound'));

// Page loading fallback
function PageSpinner() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="loader-spinner" />
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      {/* Global UI utilities */}
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <FloatingBlobs />

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0d1b24',
            color: '#f1f5f9',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(20,184,166,0.35)',
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          },
        }}
      />

      {/* Main layout */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<PageSpinner />}>
            <AnimatePresence mode="wait" initial={false}>
              <Routes location={location} key={location.pathname}>
                <Route path="/"             element={<Home />} />
                <Route path="/about"        element={<About />} />
                <Route path="/resume"       element={<Resume />} />
                <Route path="/skills"       element={<Skills />} />
                <Route path="/projects"     element={<Projects />} />
                <Route path="/experience"   element={<Experience />} />
                <Route path="/education"    element={<Education />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/blog"         element={<Blog />} />
                <Route path="/contact"      element={<Contact />} />
                <Route path="*"             element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
      </div>

      <ScrollToTop />
    </>
  );
}
