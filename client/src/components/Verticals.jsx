import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { verticals } from "../data.js";

export default function Verticals() {
  return (
    <section className="section verticals-section" id="verticals" aria-labelledby="verticals-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our four verticals</p>
            <h2 className="section-title" id="verticals-title">
              Everything Your Business Needs<br />to Move <em>Forward</em>.
            </h2>
          </div>
          <p className="section-lede">
            We organize our expertise into specialized verticals, allowing us to deliver focused solutions
            while bringing everything together when your business needs it.
          </p>
        </div>

        <div className="vertical-grid">
          {verticals.map((vertical) => (
            <article className={`vertical-card${vertical.placeholder ? " is-placeholder" : ""}`} key={vertical.id}>
              <div className="vertical-top">
                <span className="vertical-num">{vertical.num}</span>
                <span className="vertical-ico"><Icon name={vertical.icon} /></span>
              </div>
              <h3>{vertical.title}</h3>
              <p className="vertical-tagline">{vertical.tagline}</p>
              <p className="vertical-body">{vertical.body}</p>

              {vertical.placeholder ? (
                <p className="placeholder-note">
                  <Icon name="doc" /> This vertical is awaiting confirmation. Detailed services will be added
                  once the scope is finalized.
                </p>
              ) : null}

              <Link
                className="vertical-link"
                to={vertical.placeholder ? "/contact-us" : `/services/${vertical.id}`}
              >
                {vertical.placeholder ? "Talk to us" : vertical.cta}
                <Icon name="arrow" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
