import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function CTA() {
  return (
    <section className="section cta" id="demo" aria-labelledby="cta-title">
      <div className="wrap cta-simple">
        <p className="eyebrow on-dark"><span className="dot" /> Start a project</p>
        <h2 id="cta-title">Have an Idea?<br />Let&rsquo;s Build Something <em>Great</em>.</h2>
        <p className="cta-lede">
          Whether you&rsquo;re starting something new, improving an existing business or exploring new
          opportunities, Acticos is ready to help. Let&rsquo;s discuss your next project.
        </p>
        <div className="cta-actions">
          <Link className="btn" to="/contact-us">
            Start a Project <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
          <Link className="btn btn--ghost cta-ghost" to="/contact-us">
            Contact Our Team <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
