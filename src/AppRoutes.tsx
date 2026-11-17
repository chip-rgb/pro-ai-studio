import { Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Demo from "./pages/Demo";
import Solutions from "./pages/Solutions";
import About from "./pages/About";
import Faqs from "./pages/Faqs";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import CookieBanner from "./components/cookie-banner";

const AppRoutes = () => (
  <>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/demo" element={<Demo />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/shop" element={<Navigate to="/solutions" replace />} />
      <Route path="/about" element={<About />} />
      <Route path="/faqs" element={<Faqs />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <CookieBanner />
  </>
);

export default AppRoutes;
