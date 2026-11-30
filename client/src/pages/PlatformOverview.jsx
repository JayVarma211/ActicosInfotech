import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { channels, platformCapabilities, aiProducts } from "../data.js";

export default function PlatformOverview() {
  usePageMeta(
    "Platform — Acticos Infotech LLP",
    "Connected communication channels, workflow intelligence, AI products and developer APIs from Acticos Infotech LLP."
  );

  return (
    <>
      <PageHero
        eyebrow="Platform"
        title={<>Intelligent Communication. Connected Workflows. <em>Powerful Technology</em>.</>}
        lede="Acticos provides integrated communication and technology solutions that help businesses simplify interactions, automate processes and improve operational efficiency."
        actions={
          <>
            <Link className="btn" to="/contact-us">
              Book a Demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
            <Link className="btn btn--ghost" to="/contact-us">
              Talk to Our Team <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </>
        }
      />

      <section className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Communication channels</p>
              <h2 className="section-title">One platform. Connected <em>conversations</em>.</h2>
            </div>
            <p className="section-lede">
              Our platform capabilities combine multiple communication channels, workflow intelligence,
              AI-powered products and developer integrations.
            </p>
          </div>

          <div className="channel-grid channel-grid--four">
            {channels.map((channel) => (
              <Link className="channel-card" to={channel.href} key={channel.id}>
                <span className={`channel-icon ${channel.tone}`}><Icon name={channel.icon} /></span>
                <div>
                  <h3>{channel.title}</h3>
                  <p>{channel.body}</p>
                </div>
                <Icon name="arrow" className="ico arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Platform capabilities</p>
              <h2 className="section-title">Built to connect the <em>business</em>.</h2>
            </div>
            <p className="section-lede">
              Workflow intelligence, a unified inbox, AI products and developer integrations — designed to work
              together.
            </p>
          </div>

          <div className="card-grid card-grid--two">
            {platformCapabilities.map((capability) => (
              <Link className="info-card info-card--link" to={capability.href} key={capability.title}>
                <span className="info-ico"><Icon name={capability.icon} /></span>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
                <span className="info-card-link">Explore <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">AI products</p>
              <h2 className="section-title">Purpose-built AI <em>solutions</em>.</h2>
            </div>
            <p className="section-lede">
              Product descriptions should be confirmed against the live feature set before publication.
            </p>
          </div>

          <div className="ai-product-grid">
            {aiProducts.map((product) => (
              <article className="ai-product-card" key={product.id}>
                <span className="info-ico"><Icon name={product.icon} /></span>
                <h3>{product.title}</h3>
                <p>{product.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Next step</p>
              <h3>Connect Your Business to Smarter Technology.</h3>
              <p>Let&rsquo;s explore the right communication and automation solutions for your organization.</p>
            </div>
            <Link className="btn" to="/contact-us">
              Book a Demo <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
