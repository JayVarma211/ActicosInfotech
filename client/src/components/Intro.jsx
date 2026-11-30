import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Intro() {
  return (
    <section className="section intro-section" id="about" aria-labelledby="intro-title">
      <div className="wrap intro-grid">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="section-title" id="intro-title">
            More Than a Vendor.<br />A Long-Term <em>Partner</em>.
          </h2>
          <div className="intro-actions">
            <Link className="btn btn--ghost" to="/about-us">
              Discover Acticos <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
        <div className="prose intro-prose">
          <p>
            Acticos Infotech LLP was built around a simple idea: businesses should not need a different partner
            for every digital need. Technology, design, marketing and events work better when they share one
            brief and one accountable team.
          </p>
          <p>
            From startups to established organizations, we help teams solve challenges, strengthen their digital
            presence and unlock new opportunities — with clear scope and delivery.
          </p>
          <p>
            Whether you need a product, a brand, a campaign or an experience, we start with the outcome and build
            from there.
          </p>
          <p className="intro-tagline">
            <span /> Technology that connects, creates and accelerates growth.
          </p>
        </div>
      </div>
    </section>
  );
}
