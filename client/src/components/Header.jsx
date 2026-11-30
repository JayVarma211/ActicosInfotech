import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Icon from "./Icon.jsx";
import { verticals } from "../data.js";

const mobilePlatformLinks = verticals.map((vertical) => ({
  label: vertical.title,
  href: vertical.placeholder ? "/services/event-management" : `/services/${vertical.id}`
}));

const mobileCompanyLinks = [
  { label: "About us", href: "/about-us" },
  { label: "Team", href: "/team" },
  { label: "Careers", href: "/careers" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/contact-us" },
  { label: "Newsroom", href: "/newsroom" }
];

const companyMenu = [
  {
    heading: "About",
    links: [
      {
        icon: "building",
        label: "About Us",
        sub: "Learn more about our company, mission, and vision",
        href: "/about-us"
      },
      {
        icon: "shield",
        label: "Certificates",
        sub: "Explore our certifications, compliance, and recognitions",
        href: "/certificates"
      },
      {
        icon: "mail",
        label: "Contact Us",
        sub: "Get in touch with our team for support and inquiries",
        href: "/contact-us"
      }
    ]
  },
  {
    heading: "People",
    links: [
      {
        icon: "users",
        label: "Team",
        sub: "Meet the leadership and people behind our success",
        href: "/team"
      },
      {
        icon: "briefcase",
        label: "Careers",
        sub: "Join our growing team and build your future with us",
        href: "/careers"
      }
    ]
  }
];

export default function Header() {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 8);
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileOpen);
    return () => document.body.classList.remove("menu-open");
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".brand", { y: -12, autoAlpha: 0, duration: 0.5 }, 0)
      .from(".nav-links > *", { y: -12, autoAlpha: 0, duration: 0.5, stagger: 0.04 }, 0)
      .from(".nav-actions", { y: -12, autoAlpha: 0, duration: 0.5 }, 0.1)
      .set(".nav-links > *", { clearProps: "transform" });
  }, { scope: headerRef });

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><i ref={progressRef} /></div>

      <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
        <div className="wrap nav">
          <Link className="brand" to="/" aria-label="Acticos Infotech LLP — home">
            <img
              className="brand-logo"
              src="/assets/logo-acticos.png"
              width="947"
              height="308"
              alt="Acticos Infotech LLP"
            />
          </Link>

          <nav ref={navRef} className="nav-links" aria-label="Primary">
            <div
              className={`nav-item has-menu${openMenu === "platform" ? " is-open" : ""}`}
              onMouseEnter={() => setOpenMenu("platform")}
              onMouseLeave={() => setOpenMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
              }}
            >
              <button
                className="nav-link"
                type="button"
                aria-expanded={openMenu === "platform"}
                aria-controls="platform-menu"
                onClick={() => setOpenMenu("platform")}
              >
                Platform <Icon name="chev" />
              </button>

              <div className="mega mega--platform" id="platform-menu">
                {verticals.map((vertical) => (
                  <div className="mega-col" key={vertical.id}>
                    <Link
                      to={vertical.placeholder ? "/services/event-management" : `/services/${vertical.id}`}
                      onClick={closeAll}
                    >
                      <span className="mega-ico"><Icon name={vertical.icon} /></span>
                      <span>
                        <b>{vertical.title}</b>
                        <small>{vertical.placeholder ? "To be confirmed" : vertical.tagline}</small>
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`nav-item has-menu${openMenu === "company" ? " is-open" : ""}`}
              onMouseEnter={() => setOpenMenu("company")}
              onMouseLeave={() => setOpenMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
              }}
            >
              <button
                className="nav-link"
                type="button"
                aria-expanded={openMenu === "company"}
                aria-controls="company-menu"
                onClick={() => setOpenMenu("company")}
              >
                Company <Icon name="chev" />
              </button>
              <div className="mega mega--company" id="company-menu">
                {companyMenu.map((column) => (
                  <div className="mega-col" key={column.heading}>
                    <h4>{column.heading}</h4>
                    {column.links.map((link) => (
                      <Link to={link.href} key={link.label} onClick={closeAll}>
                        <span className="mega-ico"><Icon name={link.icon} /></span>
                        <span><b>{link.label}</b><small>{link.sub}</small></span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Link className="nav-link" to="/newsroom" onClick={closeAll}>Newsroom</Link>
          </nav>

          <div className="nav-actions">
            <Link className="nav-login" to="/login">Log in</Link>
            <Link className="btn btn--sm" to="/contact-us">
              Book a demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>

          <button
            className="menu-btn"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen((open) => !open);
            }}
          >
            <Icon name="menu" className="ico menu-open" />
            <Icon name="close" className="ico menu-close" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile">
            <span className="mobile-label">Platform</span>
            {mobilePlatformLinks.map((link) => (
              <Link to={link.href} key={link.href} onClick={closeAll}>{link.label}</Link>
            ))}
            <span className="mobile-label">Company</span>
            {mobileCompanyLinks.map((link) => (
              <Link to={link.href} key={link.href} onClick={closeAll}>{link.label}</Link>
            ))}
            <Link to="/login" onClick={closeAll}>Log in</Link>
            <Link className="btn" to="/contact-us" onClick={closeAll}>
              Book a demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </nav>
          <p className="mobile-meta">Technology · Creativity · Communication · Growth</p>
        </div>
      )}
    </>
  );
}
