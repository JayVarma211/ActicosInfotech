import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { contactDetails } from "../siteConfig.js";

export default function Terms() {
  usePageMeta(
    "Terms & Conditions — Acticos Infotech LLP",
    "The terms that govern use of the Acticos Infotech LLP website."
  );

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Terms &amp; <em>Conditions</em>.</>}
        lede="These terms govern use of the Acticos Infotech LLP website. By using this website, you agree to them."
      />

      <section className="p-section p-section--tight">
        <div className="wrap">
          <div className="legal">
            <p className="legal-updated">Last updated: 2026 · Template content pending legal review</p>

            <h2>1. Use of this website</h2>
            <p>
              You may use this website for lawful purposes. You must not attempt to disrupt the website, gain
              unauthorised access, or use its content in a way that infringes the rights of Acticos Infotech LLP
              or any third party.
            </p>

            <h2>2. Information on this website</h2>
            <p>
              Content is provided for general information. While we aim to keep it accurate and current, we make
              no warranties about completeness or suitability for a particular purpose. Service descriptions may
              change as products evolve.
            </p>

            <h2>3. Intellectual property</h2>
            <p>
              The website, brand, text, visuals and other materials are owned by Acticos Infotech LLP or its
              licensors and may not be reproduced without permission, except as allowed by law.
            </p>

            <h2>4. Third-party links</h2>
            <p>
              Links to third-party websites are provided for convenience. We are not responsible for their
              content, availability or privacy practices.
            </p>

            <h2>5. Limitation of liability</h2>
            <p>
              To the extent permitted by law, Acticos Infotech LLP is not liable for indirect or consequential
              loss arising from use of this website. Nothing in these terms limits rights that cannot be excluded.
            </p>

            <h2>6. Governing law</h2>
            <p>
              These terms are governed by the laws of India. The applicable jurisdiction will be confirmed in the
              final, legally reviewed version of this page.
            </p>

            <h2>7. Contact</h2>
            <p>
              Questions about these terms? Email {contactDetails.email} or write to {contactDetails.address}.
            </p>

            <p className="legal-foot">
              This is editable template content. Replace it with terms reviewed by the company&rsquo;s legal
              counsel before launch. See also <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
