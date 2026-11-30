import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { verticals } from "../data.js";
import { verticalContent } from "./verticalContent.js";

export default function VerticalPage({ slug }) {
  const vertical = verticals.find((item) => item.id === slug);
  const content = verticalContent[vertical.id] || {};
  usePageMeta(
    `${vertical.title} — Acticos Infotech LLP`,
    `${vertical.tagline} ${vertical.body}`
  );

  const serviceDetails = vertical.services.map((service) => ({
    title: service,
    body: content.serviceCopy?.[service] || "Detailed scope to be confirmed with our team."
  }));

  return (
    <>
      <PageHero
        eyebrow={`Services · ${vertical.num}`}
        title={<>Explore <em>{vertical.title}</em>.</>}
        lede={vertical.tagline}
        actions={
          <Link className="btn" to="/contact-us">
            Talk to our team <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
        }
      />

      <section className="p-section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="section-title">What this vertical covers.</h2>
          </div>
          <div className="prose">
            {(content.intro || [vertical.body]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="section-title">What we can build with you.</h2>
            </div>
            <p className="section-lede">
              Need something that is not listed? Talk to us — most engagements are shaped around a specific
              business requirement.
            </p>
          </div>

          <div className="service-detail-grid">
            {serviceDetails.map((service) => (
              <article className="service-detail-card" key={service.title}>
                <span className="service-detail-mark"><Icon name="check" /></span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {content.process && (
        <section className="p-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">How we work</p>
                <h2 className="section-title">A clear path from brief to <em>outcome</em>.</h2>
              </div>
              <p className="section-lede">
                A defined process keeps scope, quality and communication clear at every stage.
              </p>
            </div>

            <div className="process-grid">
              {content.process.map((step) => (
                <article className="process-card" key={step.n}>
                  <span className="step-num">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.reasons && (
        <section className="p-section p-section--paper">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Why Acticos</p>
                <h2 className="section-title">Why teams choose us for <em>{vertical.title.toLowerCase()}</em>.</h2>
              </div>
              <p className="section-lede">
                One accountable team, clear communication and work that is built to be used.
              </p>
            </div>

            <div className="card-grid card-grid--three">
              {content.reasons.map((reason) => (
                <article className="info-card" key={reason.title}>
                  <span className="info-ico"><Icon name={reason.icon} /></span>
                  <h3>{reason.title}</h3>
                  <p>{reason.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.faqs && (
        <section className="p-section">
          <div className="wrap two-col">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="section-title">The things teams ask <em>first</em>.</h2>
            </div>
            <div className="faq-list">
              {content.faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>{item.q}<Icon name="chev" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="p-section">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Next step</p>
              <h3>Tell us what you want to build.</h3>
              <p>We will come back with a clear approach, scope and next steps.</p>
            </div>
            <Link className="btn" to="/contact-us">
              Start a conversation <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
