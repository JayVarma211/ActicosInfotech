import { Link } from "react-router-dom";
import {
  aiProducts,
  legalLinks,
  platformLinks,
  quickLinks,
  serviceLinks
} from "../data.js";
import { contactDetails, siteConfig } from "../siteConfig.js";

export default function Footer() {
  return (
    <footer className="site-footer" id="company">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="/assets/logo-acticos-white.png"
              width="947"
              height="308"
              alt="Acticos Infotech LLP"
            />
            <p className="footer-tagline">{siteConfig.tagline}</p>
            <p>
              We bring together technology, creativity, intelligent communication and digital marketing to help
              businesses build better digital experiences and achieve meaningful growth.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {quickLinks.map((link) => (
              <Link to={link.href} key={link.label}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            {serviceLinks.map((link) => (
              <Link to={link.href} key={link.label}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            {platformLinks.map((link) => (
              <Link to={link.href} key={link.label}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>AI Products</h4>
            {aiProducts.map((product) => (
              <Link to="/ai-products" key={product.id}>{product.title}</Link>
            ))}
          </div>

          <div className="footer-col footer-contact-col">
            <h4>Contact</h4>
            <p>{contactDetails.email}</p>
            <p>{contactDetails.phone}</p>
            <p>{contactDetails.address}</p>
            <p className="footer-placeholder">Verified details to be supplied</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Acticos Infotech LLP. All rights reserved.</span>
          <span className="footer-legal">
            {legalLinks.map((link) => (
              <Link to={link.href} key={link.label}>{link.label}</Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
