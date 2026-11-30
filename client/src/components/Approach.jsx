import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

const steps = [
  { n: "01", title: "Understand", body: "We learn about your business, audience, objectives and constraints." },
  { n: "02", title: "Strategize", body: "We identify the right approach, scope and priorities before execution." },
  { n: "03", title: "Create", body: "We design, develop and produce the work with clear checkpoints." },
  { n: "04", title: "Deliver", body: "We launch with quality, usability and implementation in mind." },
  { n: "05", title: "Evolve", body: "We review outcomes and keep improving as your business grows." }
];

export default function Approach() {
  return (
    <section className="section platform-home approach-section" id="process" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="approach-head">
          <p className="eyebrow on-dark">How we work</p>
          <h2 className="section-title" id="approach-title">
            One clear path from brief<br />to <em>outcome</em>.
          </h2>
          <p className="approach-lede">
            A defined process keeps scope, quality and communication clear — whether we are building a product,
            shaping a brand, running a campaign or producing an event.
          </p>
        </div>

        <div className="dark-process-grid">
          {steps.map((step) => (
            <article className="dark-step" key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>

        <div className="approach-actions">
          <Link className="btn" to="/contact-us">
            Start a Project <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
          <Link className="text-link text-link--light" to="/about-us">
            More about Acticos <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
