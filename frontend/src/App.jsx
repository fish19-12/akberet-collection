import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NatiAIChat from "./components/NatiAIChat";

/* ================= PAGES ================= */

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

import CartPage from "./pages/CartPage";
import OrderSuccess from "./pages/OrderSuccess";

/* ================= GALLERY CATEGORY PAGES ================= */

import ChiffonGallery from "./pages/gallery/ChiffonGallery";
import ModernGallery from "./pages/gallery/ModernGallery";
import AllDesignsGallery from "./pages/gallery/AllDesignsGallery";

/* ================= SCROLL TO TOP ================= */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

/* ================= APP ================= */

function App() {
  return (
    <Router>
      <div
        className="
bg-white
text-[#1A1A1A]
overflow-x-hidden
"
      >
        <ScrollToTop />

        <Navbar />

        <main
          className="
min-h-screen
"
        >
          <Routes>
            {/* MAIN PAGES */}

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />

            <Route path="/gallery" element={<Gallery />} />

            <Route path="/gallery/all" element={<AllDesignsGallery />} />

            <Route path="/reviews" element={<Reviews />} />

            <Route path="/booking" element={<Booking />} />

            <Route path="/contact" element={<Contact />} />

            {/* ================= AKBERET GALLERY CATEGORY ROUTES ================= */}

            <Route path="/gallery/chiffon" element={<ChiffonGallery />} />

            <Route path="/gallery/modern" element={<ModernGallery />} />

            {/* CART */}

            <Route path="/cart" element={<CartPage />} />

            <Route path="/order-success" element={<OrderSuccess />} />

            {/* FALLBACK */}

            <Route
              path="*"
              element={
                <div
                  className="
min-h-screen
flex
items-center
justify-center
text-3xl
font-bold
"
                >
                  404 - Page Not Found
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />

        <NatiAIChat />
      </div>
    </Router>
  );
}

export default App;
