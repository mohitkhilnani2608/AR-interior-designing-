import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AppProvider } from './context/AppContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileDock from './components/MobileDock';
import AuthModal from './components/AuthModal';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Catalogue from './pages/Catalogue';
import SavedDesigns from './pages/SavedDesigns';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';

// Lazy-load heavy 3D studio chunk for fast initial page performance
const DesignStudio = lazy(() => import('./pages/DesignStudio'));

function RouteLoader() {
  return (
    <div
      className="wrap"
      style={{
        paddingBlock: 140,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div className="t-label">Loading 3D Environment</div>
      <p className="t-muted">Preparing WebGL room geometry and furniture assets...</p>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const isStudio = location.pathname === '/studio';

  return (
    <>
      <Navbar />
      <main id="main-content" className={isStudio ? '' : 'page-main'}>
        <ErrorBoundary>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/studio" element={<DesignStudio />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/furniture" element={<Catalogue />} />
              <Route path="/saved" element={<SavedDesigns />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      {!isStudio && <Footer />}
      {!isStudio && <MobileDock />}
      <AuthModal />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppProvider>
          <AppShell />
        </AppProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
