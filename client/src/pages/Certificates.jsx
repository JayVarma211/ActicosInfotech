import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";

const credentialTypes = [
  { icon: "building", title: "Company Registration", body: "Registered entity details and incorporation information." },
  { icon: "doc", title: "LLP Incorporation Documents", body: "Partnership deed and LLP incorporation records." },
  { icon: "file", title: "Tax Registrations", body: "GST, PAN and other applicable tax registrations." },
  { icon: "shield", title: "Industry Certifications", body: "Relevant industry memberships and certifications." },
  { icon: "code", title: "Technology Certifications", body: "Platform and technology partner certifications." },
  { icon: "lock", title: "Security & Compliance", body: "Verified security and compliance documentation." },
  { icon: "users", title: "Professional Memberships", body: "Professional bodies and industry associations." }
];

export default function Certificates() {
  usePageMeta(
    "Certificates — Acticos Infotech LLP",
    "Verified company registrations, certifications and credentials from Acticos Infotech LLP."
  );

  return (
    <>
      <PageHero
        eyebrow="Company · Certificates"
        title={<>Built on Trust. Focused on <em>Standards</em>.</>}
        lede="We believe that professionalism, transparency and accountability are essential to building long-term business relationships. Our certificates, registrations and credentials reflect our commitment to responsible business practices."
        actions={
          <Link className="btn btn--ghost" to="/contact-us">
            Ask about compliance <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
        }
      />

      <section className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our credentials</p>
              <h2 className="section-title">Verified documents, published <em>honestly</em>.</h2>
            </div>
            <p className="section-lede">
              Only certificates and registrations that have actually been obtained and verified by Acticos
              Infotech LLP will be displayed here.
            </p>
          </div>

          <div className="card-grid card-grid--three">
            {credentialTypes.map((credential) => (
              <article className="cert-card cert-card--pending" key={credential.title}>
                <div className="cert-top">
                  <span className="cert-mark">
                    <span className="cert-code">Pending</span>
                    <span className="cert-title">{credential.title}</span>
                  </span>
                  <span className="cert-badge cert-badge--pending">Awaiting</span>
                </div>
                <p>{credential.body}</p>
                <dl className="cert-meta">
                  <div><dt>Issuing organization</dt><dd>[To be supplied]</dd></div>
                  <div><dt>Issue date</dt><dd>[To be supplied]</dd></div>
                  <div><dt>Validity</dt><dd>[If applicable]</dd></div>
                </dl>
                <span className="cert-link is-disabled">
                  View document <Icon name="arrow" />
                </span>
              </article>
            ))}
          </div>

          <div className="notice-card">
            <Icon name="lock" />
            <div>
              <h3>How credentials are published</h3>
              <p>
                Share verified documents with the Acticos team. Each entry will show the certificate title,
                issuing organization, issue date, validity date where applicable, and a document viewer.
              </p>
            </div>
            <Link className="btn btn--sm" to="/contact-us">
              Contact us <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Compliance questions?</p>
              <h3>Need a document or registration detail?</h3>
              <p>Our team can share applicable credentials after verification.</p>
            </div>
            <Link className="btn" to="/contact-us">
              Contact our team <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
