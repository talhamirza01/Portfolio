import { useState, useEffect } from "react";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import ParticleBackground from "./components/ParticleBackground";
import FloatingTechIcons from "./components/FloatingTechIcons";
import CustomCursor from "./components/CustomCursor";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import { scrollToSection } from "./utils/scrollToSection";

export default function App() {
  const [loading, setLoading] = useState(true);
  const { theme, toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;

    const hash = window.location.hash;
    let timer;
    if (hash && hash !== "#") {
      timer = setTimeout(() => scrollToSection(hash), 100);
    }

    const onHashChange = () => {
      const newHash = window.location.hash;
      if (newHash && newHash !== "#") scrollToSection(newHash);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [loading]);

  return (
    <div className="relative">
      {loading && <LoadingScreen />}

      <ParticleBackground />
      <FloatingTechIcons />
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} isDark={isDark} />
      <main className="relative z-10">
        <Home />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
