import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { verticals } from "../data.js";

const highlights = [
  {
    icon: "code",
    title: "Website & E-commerce Development",
    vertical: "Development & Tech",
    href: "/services/development-tech"
  },
  {
    icon: "spark",
    title: "Brand Identity & Graphic Design",
    vertical: "Design & Creative",
    href: "/services/design-creative"
  },
  {
    icon: "chart",
    title: "Social Media Management",
    vertical: "Marketing & Media",
    href: "/services/marketing-media"
  },
  {
    icon: "users",
    title: "Corporate Events & Launches",
    vertical: "Event Management",
    href: "/services/event-management"
  }
];

export default function PlatformSection() {
  return (
    <section className="section platform-home" id="capabilities" aria-labelledby="platform-home-title">
      <div className="wrap">
        <div className="platform-home-grid">
          <div className="platform-home-copy">
            <p className="eyebrow on-dark">What we bring together</p>
            <h2 className="section-title" id="platform-home-title">
              One Connected Partner.<br />Smarter Business <em>Growth</em>.
            </h2>
            <p className="section-lede">
              Our verticals work as one team — building the product, shaping the brand, reaching the market
              and creating live experiences.
            </p>

            <ul className="platform-ai-list">
              {verticals.map((vertical) => (
                <li key={vertical.id}>
                  <span className="platform-ai-ico"><Icon name={vertical.icon} /></span>
                  <span><b>{vertical.title}</b><small>{vertical.tagline}</small></span>
                </li>
              ))}
            </ul>

            <div className="platform-home-actions">
              <Link className="btn" to="/#verticals">
                Explore Our Verticals <span className="btn-ico"><Icon name="arrow" /></span>
              </Link>
              <Link className="text-link text-link--light" to="/contact-us">
                Talk to us <Icon name="arrow" />
              </Link>
            </div>
          </div>

          <div className="platform-home-list">
            {highlights.map((item) => (
              <Link className="platform-home-item" to={item.href} key={item.title}>
                <span className="platform-home-ico"><Icon name={item.icon} /></span>
                <span className="platform-home-text">
                  <small className="platform-home-label">{item.vertical}</small>
                  <b>{item.title}</b>
                </span>
                <Icon name="arrow" className="platform-home-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
