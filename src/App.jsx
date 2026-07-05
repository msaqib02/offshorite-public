import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { BackToTop } from "./components/common/BackToTop";
import { CookieConsent } from "./components/common/CookieConsent";
import { GoogleAnalytics } from "./components/common/GoogleAnalytics";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { useScrollEffects } from "./hooks/useScrollEffects";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { CmsPlatformPage } from "./pages/CmsPlatformPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ServicesPage } from "./pages/ServicesPage";

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div className="page-transition" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/cms-development/:platformSlug" element={<CmsPlatformPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const { t, language, meta } = useLanguage();
  useScrollEffects(location.pathname);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en-CA" : language;
    document.documentElement.dir = meta.dir;
  }, [language, meta.dir]);

  return (
    <div className="app-shell" lang={language} dir={meta.dir}>
      <a className="skip-link" href="#main-content">{t.common.skipToContent}</a>
      <div className="site-frame">
        <Header />
        <main id="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
      <BackToTop />
      <CookieConsent />
      <GoogleAnalytics />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}
