// src/App.jsx

import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";

import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";

// Existing shared components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import FloatingActions from "./components/FloatingActions.jsx";
import Loader from "./components/Loader.jsx";

// Existing public pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Product from "./pages/Product.jsx";
import Gallery from "./pages/Gallery.jsx";
import Contact from "./pages/Contact.jsx";
import OffPageTrust from "./pages/OffPageTrust.jsx";

// Load admin code only when its route is opened.
const AdminProducts = lazy(() =>
  import("./pages/admin/AdminProducts.jsx")
);

// ==========================================
// PUBLIC WEBSITE LAYOUT
// ==========================================

function WebsiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <FloatingActions />
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const [loading, setLoading] = useState(true);

  // Preserve your existing initial loader.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Suspense fallback={<Loader />}>
        <Routes>
          {/* Public website: Navbar + Footer */}
          <Route element={<WebsiteLayout />}>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/products"
              element={<Product />}
            />

            <Route
              path="/gallery"
              element={<Gallery />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/reviews"
              element={<OffPageTrust />}
            />
          </Route>

          {/* Admin: separate layout */}
          <Route
            path="/admin"
            element={
              <Navigate
                to="/admin/products"
                replace
              />
            }
          />

          <Route
            path="/admin/products"
            element={<AdminProducts />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}