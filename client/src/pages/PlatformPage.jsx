import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { platformPageMap } from "./platformData.js";
import { products } from "../data.js";

export default function PlatformPage({ slug }) {
  const page = platformPageMap[slug];
  usePageMeta(`${page.pageTitle} — Acticos Infotech LLP`, page.lede);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<>{page.title[0]}<em>{page.title[1]}</em>{page.title[2]}</>}
        lede={page.lede}
        actions={
          <>
            <Link className="btn" to="/contact-us">
              Book a demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
            <Link className="btn btn--ghost" to="/contact-us">
              Talk to sales <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </>
        }
        meta={page.meta}
      />

      <section className="p-section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="section-title">
              {page.intro.title[0]}<em>{page.intro.title[1]}</em>{page.intro.title[2]}
            </h2>
          </div>
          <div className="prose">
            {page.intro.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="chip-list">
              {page.intro.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2 className="section-title">What you get on day one.</h2>
            </div>
            <p className="section-lede">Everything is part of the same platform — no separate integration project, no second customer record.</p>
          </div>

          <div className="card-grid card-grid--three">
            {page.features.map((feature) => (
              <article className="info-card" key={feature.title}>
                <span className="info-ico"><Icon name={feature.icon} /></span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {page.products && (
        <section className="p-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">The suite</p>
                <h2 className="section-title">One platform. Native AI <em>everywhere</em>.</h2>
              </div>
              <p className="section-lede">Every product is built in-house and shares one intelligence layer, one data model and one operational brain.</p>
            </div>

            <div className="p-product-grid">
              {products.map((product) => (
                <article className="p-product" key={product.id}>
                  <span className="info-ico"><Icon name={product.icon} /></span>
                  <h3>{product.title}</h3>
                  <p>{product.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.code && (
        <section className="p-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Developer experience</p>
                <h2 className="section-title">The whole platform in one <em>request</em>.</h2>
              </div>
              <p className="section-lede">One endpoint, six channels. Swap the channel and the rest of the request stays the same.</p>
            </div>

            <div className="p-code">
              <div className="p-code-head">
                <span>{page.code.label}</span>
                <span>api.acticosinfotech.com/v1</span>
              </div>
              <pre><code>{page.code.body}</code></pre>
            </div>
          </div>
        </section>
      )}

      <section className={`p-section${page.products || page.code ? " p-section--paper" : ""}`}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="section-title">Three steps to <em>live</em>.</h2>
            </div>
            <p className="section-lede">Start with one workflow and expand when you are ready. No six-month integration programme.</p>
          </div>

          <div className="step-grid">
            {page.steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--tight">
        <div className="wrap">
          <p className="eyebrow">Keep exploring</p>
          <div className="related-grid">
            {page.related.map((relatedSlug) => {
              const related = platformPageMap[relatedSlug];
              return (
                <Link className="related-card" to={`/${related.slug}`} key={related.slug}>
                  <span>{related.name}</span>
                  <Icon name="arrow" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">The things teams ask <em>first</em>.</h2>
          </div>
          <div className="faq-list">
            {page.faq.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}<Icon name="chev" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Next step</p>
              <h3>See it running on your own workflow.</h3>
              <p>Bring one real journey and we will map what {page.name} would do at each step.</p>
            </div>
            <Link className="btn" to="/contact-us">
              Book a demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
