import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import HumanCheck from './shared/components/HumanCheck';
import Navbar from './shared/components/Navbar';
import Footer from './shared/components/Footer';
import RelatedBand from './shared/components/RelatedBand';
import PageTransition from './shared/components/PageTransition';
import Lenis from 'lenis';

// Lazy loaded pages
const CapOverview = lazy(() => import('./pages/Capabilities/Redesign/Overview'));
const CapEngineering = lazy(() => import('./pages/Capabilities/Redesign/Engineering'));
const CapTesting = lazy(() => import('./pages/Capabilities/Redesign/Testing'));
const CapSupport = lazy(() => import('./pages/Capabilities/Redesign/Support'));
const Home = lazy(() => import('./pages/Home'));
// a sample, seen on localhost only
const HomeEnhanced = import.meta.env.DEV ? lazy(() => import('./pages/HomeEnhanced')) : null;
const AboutUs = lazy(() => import('./pages/WhoWeAre/AboutUs'));
const HSSEQuality = lazy(() => import('./pages/WhoWeAre/HSSEQuality'));
const Facilities = lazy(() => import('./pages/WhoWeAre/Facilities'));
const Sustainability = lazy(() => import('./pages/WhoWeAre/Sustainability'));

// Capabilities & resources
const Resources = lazy(() => import('./pages/Resources'));
const ApplicationData = lazy(() => import('./pages/More/ApplicationData'));

// Products
const Products = lazy(() => import('./pages/Products'));
const CustomManufacturingHub = lazy(() => import('./pages/Products/CustomManufacturingHub'));
const MithPlate = lazy(() => import('./pages/Products/MITH-PLATE'));
const BrochureRequest = lazy(() => import('./pages/Preview/BrochureRequest'));
const MUniSeal = lazy(() => import('./pages/Products/M-UNI-Seal'));
const SealsValve = lazy(() => import('./pages/Products/Seals-Valve'));
const PlugLinedValve = lazy(() => import('./pages/Products/Plug-Lined-Valve'));
const UniLubeBearing = lazy(() => import('./pages/Products/UNI-LUBE-Bearing'));
const SealsHydraulic = lazy(() => import('./pages/Products/Seals-Hydraulic'));
const DiaphragmAODD = lazy(() => import('./pages/Products/Diaphragm-AODD'));
const WashersTransmission = lazy(() => import('./pages/Products/Washers-Transmission'));
const NozzlesPowerGrid = lazy(() => import('./pages/Products/Nozzles-Power-Grid'));
const EncapsulatedORing = lazy(() => import('./pages/Products/Encapsulated-O-Ring'));
const ValveSeals = lazy(() => import('./pages/Products/Range'));

// Career & booking
const Careers = lazy(() => import('./pages/Careers'));
const BookMeeting = lazy(() => import('./pages/BookMeeting'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

// Gallery
const ProductGallery = lazy(() => import('./pages/ProductGallery'));

// More
const ConnectWithUs = lazy(() => import('./pages/More/ConnectWithUs'));


/* The Products menu links to one type on a page as #pick=<tab name>: open that tab and bring it into view. */
function PickFromMenu() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash.startsWith('#pick=')) return undefined;
    const names = decodeURIComponent(hash.slice(6)).split('|');
    // tabs show a number before and a count or note after the name, e.g. "01DiaphragmsSeparates air..."
    const clean = (el) => el.textContent.trim().replace(/^\d+|\d+$/g, '');
    let timer;
    let tries = 0;
    const step = () => {
      const tabs = [...document.querySelectorAll('main [role="tab"], main .ag-panel')];
      const tab = tabs.find((el) => clean(el) === names[0]) ?? tabs.find((el) => clean(el).startsWith(names[0]));
      if (!tab) {
        if (++tries < 40) timer = setTimeout(step, 100); // the page is still loading
        return;
      }
      tab.click();
      names.shift();
      if (names.length) { timer = setTimeout(step, 100); return; }
      // a gallery that opens on hover can change under a resting pointer, so click once more when the scroll ends
      timer = setTimeout(() => {
        const top = tab.getBoundingClientRect().top + window.scrollY - 120;
        if (window.lenis) { window.lenis.resize(); window.lenis.scrollTo(top, { force: true, onComplete: () => tab.click() }); }
        else window.scrollTo(0, top);
      }, 350);
    };
    timer = setTimeout(step, 100);
    return () => clearTimeout(timer);
  }, [hash, key]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // the home page journey scrolls itself into view
    if (window.location.hash === '#journey') return;
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    // Prevent Chrome from attempting native scroll restoration which fights Lenis on back button
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });
    
    // Expose lenis globally for the ScrollToTop component
    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Sync Lenis bounds when browser Back/Forward (popstate) occurs
    const handlePopState = () => {
      requestAnimationFrame(() => {
        if (window.lenis) {
          window.lenis.resize();
        }
      });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = undefined;
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <PickFromMenu />
      <HumanCheck />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Suspense fallback={<div className="page-loader" />}>
          <PageTransition>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              {import.meta.env.DEV && <Route path="/enhanced-home" element={<HomeEnhanced />} />}
              
              {/* Who We Are */}
              <Route path="/who-we-are" element={<Navigate to="/who-we-are/about-us" replace />} />
              <Route path="/who-we-are/about-us" element={<AboutUs />} />
              <Route path="/who-we-are/quality-and-certification" element={<Navigate to="/who-we-are/hsse-and-quality" replace />} />
              <Route path="/who-we-are/hsse-and-quality" element={<HSSEQuality />} />
              <Route path="/who-we-are/facilities" element={<Facilities />} />
              <Route path="/who-we-are/sustainability" element={<Sustainability />} />

              {/* Capabilities */}
              {/* the four Capabilities pages */}
              <Route path="/capabilities" element={<CapOverview />} />
              <Route path="/capabilities/engineering-simulation" element={<CapEngineering />} />
              <Route path="/capabilities/in-house-testing" element={<CapTesting />} />
              <Route path="/capabilities/customer-support" element={<CapSupport />} />
              {/* Manufacturing, Materials and Prototyping are kept in future-products/capabilities; old links open the overview */}
              <Route path="/capabilities/*" element={<Navigate to="/capabilities" replace />} />

              {/* Resources */}
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/glossary" element={<Resources view="glossary" />} />
              {/* Guides, Technical Support and FAQs are kept in future-products/resources; old links open the Document Center */}
              <Route path="/resources/*" element={<Navigate to="/resources" replace />} />

              {/* Products */}
              <Route path="/products" element={<Products />} />
              <Route path="/products/custom-manufacturing" element={<CustomManufacturingHub />} />
              <Route path="/products/custom-molded-products" element={<Navigate to="/products/custom-manufacturing" replace />} />
              <Route path="/products/machined-products" element={<Navigate to="/products/custom-manufacturing" replace />} />
              <Route path="/products/mith-plate" element={<MithPlate />} />
              <Route path="/request-brochure" element={<BrochureRequest />} />
              <Route path="/products/m-uni-seal" element={<MUniSeal />} />
              <Route path="/products/pump-seals" element={<Navigate to="/products" replace />} />
              <Route path="/products/hammer-union-seal" element={<Navigate to="/products" replace />} />
              <Route path="/products/seals-x-mas-tree" element={<Navigate to="/products/m-uni-seal" replace />} />
              <Route path="/products/seals-valve" element={<SealsValve />} />
              <Route path="/products/plug-lined-valve" element={<PlugLinedValve />} />
              <Route path="/products/uni-lube-bearing" element={<UniLubeBearing />} />
              <Route path="/products/seals-hydraulic" element={<SealsHydraulic />} />
              <Route path="/products/diaphragm-aodd" element={<DiaphragmAODD />} />
              <Route path="/products/washers-transmission" element={<WashersTransmission />} />
              <Route path="/products/nozzles-power-grid" element={<NozzlesPowerGrid />} />
              <Route path="/products/encapsulated-o-ring" element={<EncapsulatedORing />} />
              <Route path="/products/api-6d-ball-valve-seals" element={<Navigate to="/products" replace />} />
              <Route path="/products/packers-stack-seals" element={<Navigate to="/products" replace />} />
              <Route path="/products/valve-seals" element={<ValveSeals />} />
              <Route path="/products/valve-seats" element={<Navigate to="/products/valve-seals" replace />} />
              <Route path="/products/plug-sleeve" element={<Navigate to="/products/valve-seals" replace />} />
              <Route path="/products/back-up-rings" element={<Navigate to="/products/seals-hydraulic" replace />} />

              {/* Industries is parked in future-products/industries; its old addresses still land somewhere useful */}
              <Route path="/industries/*" element={<Navigate to="/products" replace />} />
              <Route path="/oil-gas-seal/*" element={<Navigate to="/products" replace />} />

              {/* Product Gallery */}
              <Route path="/product-gallery" element={<ProductGallery />} />

              {/* More / Connect */}
              <Route path="/more" element={<Navigate to="/connect-with-us" replace />} />
              <Route path="/connect-with-us" element={<ConnectWithUs />} />
              <Route path="/connect-with-us/application-data" element={<ApplicationData />} />

              {/* Events is hidden for now (page files kept in src/pages/More/Events); old links go home */}
              <Route path="/events/*" element={<Navigate to="/" replace />} />

              {/* Career & booking */}
              <Route path="/careers" element={<Careers />} />
              <Route path="/book-a-meeting" element={<BookMeeting />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </Suspense>
        <RelatedBand />
      </main>
      <Footer />
    </>
  );
}
