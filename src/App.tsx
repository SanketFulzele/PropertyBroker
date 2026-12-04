
import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import About from "./pages/About";
import FilterPage from "./pages/FilterPage";
import PropertyDetailsPage from "./pages/PropertyDetailsPage";
import MetaPixel from "./components/MetaPixel";

const GuidesPage = lazy(() => import("./pages/GuidesPage"));
const GuideDetailPage = lazy(() => import("./pages/GuideDetailPage"));
const GhogliLandLanding = lazy(() => import("./pages/GhogliLandLanding"));
const KanalgaonLanding = lazy(() => import("./pages/KanalgaonLanding"));

// Ad landing pages render without the site navbar, footer and floating WhatsApp button.
const LANDING_ROUTES = ["/ghogli-land", "/kanalgaon-layout"];

function Chrome({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  if (LANDING_ROUTES.includes(pathname.replace(/\/+$/, ""))) return null;
  return <>{children}</>;
}

function LazyFallback() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh", fontFamily: "'DM Sans', sans-serif", color: "#64748b" }}>
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <MetaPixel />
      <ScrollToTop />
      <Chrome><Navbar /></Chrome>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/ghogli-land"
          element={
            <Suspense fallback={<LazyFallback />}>
              <GhogliLandLanding />
            </Suspense>
          }
        />
        <Route
          path="/kanalgaon-layout"
          element={
            <Suspense fallback={<LazyFallback />}>
              <KanalgaonLanding />
            </Suspense>
          }
        />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/property-list" element={<FilterPage />} />
        <Route path="/property/:slug" element={<PropertyDetailsPage />} />
        <Route
          path="/guides"
          element={
            <Suspense fallback={<LazyFallback />}>
              <GuidesPage />
            </Suspense>
          }
        />
        <Route
          path="/guides/:slug"
          element={
            <Suspense fallback={<LazyFallback />}>
              <GuideDetailPage />
            </Suspense>
          }
        />
      </Routes>
      <Chrome>
        <Footer />
        <WhatsAppFloat />
      </Chrome>
    </Router>
  );
}