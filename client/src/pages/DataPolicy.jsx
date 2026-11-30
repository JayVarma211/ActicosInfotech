import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { contactDetails } from "../siteConfig.js";

export default function DataPolicy() {
  usePageMeta(
    "Cookie Policy — Acticos Infotech LLP",
    "How Acticos Infotech LLP uses cookies and how you can manage them."
  );

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Cookie <em>Policy</em>.</>}
        lede="This policy explains how cookies and similar technologies may be used on this website."
      />

      <section className="p-section p-section--tight">
        <div className="wrap">
          <div className="legal">
            <p className="legal-updated">Last updated: 2026 · Template content pending legal review</p>

            <h2>1. What cookies are</h2>
            <p>
              Cookies are small text files stored on your device that help websites remember information about
              your visit, such as preferences or whether you have seen a message.
            </p>

            <h2>2. How we use cookies</h2>
            <p>
              This website may use essential cookies required for it to function, and analytics cookies that help
              us understand how pages are used. Any analytics tools will be listed here once configured.
            </p>

            <h2>3. Managing cookies</h2>
            <p>
              You can manage or delete cookies through your browser settings. Blocking essential cookies may
              affect how parts of the website work.
            </p>

            <h2>4. Contact</h2>
            <p>
              Questions about cookies? Email {contactDetails.email} or read our{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>

            <p className="legal-foot">
              This is editable template content. Update it with the actual cookie and analytics tools used before
              launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
