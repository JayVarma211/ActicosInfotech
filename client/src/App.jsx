import { useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import IconSprite from "./components/IconSprite.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Intro from "./components/Intro.jsx";
import Verticals from "./components/Verticals.jsx";
import Communication from "./components/Communication.jsx";
import Approach from "./components/Approach.jsx";
import WhyActicos from "./components/WhyActicos.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

import About from "./pages/About.jsx";
import Certificates from "./pages/Certificates.jsx";
import Team from "./pages/Team.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import Newsroom from "./pages/Newsroom.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import PlatformPage from "./pages/PlatformPage.jsx";
import PlatformOverview from "./pages/PlatformOverview.jsx";
import VerticalPage from "./pages/VerticalPage.jsx";
import DataPolicy from "./pages/DataPolicy.jsx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Home() {
  useEffect(() => {
    document.title = "Acticos Infotech LLP — Technology, creativity, communication and growth";
  }, []);

  return (
    <>
      <Hero />
      <Intro />
      <Verticals />
      <Communication />
      <Approach />
      <WhyActicos />
      <CTA />
    </>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    let frame = 0;
    let timer = 0;

    const scrollToHash = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      const header = document.querySelector(".site-header");
      const offset = (header?.offsetHeight || 0) + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      const html = document.documentElement;
      const previous = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, Math.max(0, top));
      html.style.scrollBehavior = previous;
    };

    frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(scrollToHash, 80);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}

function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <IconSprite />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  useEffect(() => {
    if (!document.fonts?.ready) return undefined;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<About />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="team" element={<Team />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="newsroom" element={<Newsroom />} />
          <Route path="whatsapp" element={<PlatformPage slug="whatsapp" />} />
          <Route path="sms-rcs" element={<PlatformPage slug="sms-rcs" />} />
          <Route path="voice-ai" element={<PlatformPage slug="voice-ai" />} />
          <Route path="email-instagram" element={<PlatformPage slug="email-instagram" />} />
          <Route path="workflow-intelligence" element={<PlatformPage slug="workflow-intelligence" />} />
          <Route path="unified-inbox" element={<PlatformPage slug="unified-inbox" />} />
          <Route path="ai-products" element={<PlatformPage slug="ai-products" />} />
          <Route path="developer-api" element={<PlatformPage slug="developer-api" />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="login" element={<Login />} />
          <Route path="platform" element={<PlatformOverview />} />
          <Route path="services/development-tech" element={<VerticalPage slug="development-tech" />} />
          <Route path="services/design-creative" element={<VerticalPage slug="design-creative" />} />
          <Route path="services/marketing-media" element={<VerticalPage slug="marketing-media" />} />
          <Route path="services/event-management" element={<VerticalPage slug="event-management" />} />
          <Route path="services/fourth-vertical" element={<VerticalPage slug="event-management" />} />
          <Route path="legal/data-policy" element={<DataPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
