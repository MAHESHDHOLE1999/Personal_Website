import { lazy, Suspense, useRef } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import GridOverlay from "./components/layout/GridOverlay";
import PointerEffects from "./components/layout/PointerEffects";
import { useScrollToHash } from "./hooks/useScrollToHash";

const CaseStudy = lazy(() => import("./pages/CaseStudy"));

function Layout() {
  useScrollToHash();
  // Each page settles in when the route changes; the first page load renders straight away.
  const { pathname } = useLocation();
  const first = useRef(pathname);
  const moved = useRef(false);
  if (pathname !== first.current) moved.current = true;

  return (
    <>
      <GridOverlay />
      <Header />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <div key={pathname} className={moved.current ? "page-enter" : undefined}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <PointerEffects />
    </>
  );
}

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
