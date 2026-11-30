import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { contactDetails } from "../siteConfig.js";

export default function Privacy() {
  usePageMeta(
    "Privacy Policy — Acticos Infotech LLP",
    "How Acticos Infotech LLP collects, uses and protects personal information."
  );

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Privacy <em>Policy</em>.</>}
        lede="This policy explains what information Acticos Infotech LLP may collect through this website and how it is used."
      />

      <section className="p-section p-section--tight">
        <div className="wrap">
          <div className="legal">
            <p className="legal-updated">Last updated: 2026 · Template content pending legal review</p>

            <h2>1. Information we collect</h2>
            <p>
              We may collect information you choose to provide through enquiry or application forms, including
              your name, email address, phone number, company name and the details of your request. We may also
              collect basic technical information such as browser type and pages visited.
            </p>

            <h2>2. How we use information</h2>
            <p>
              Information is used to respond to enquiries, evaluate applications, provide services, improve this
              website and communicate about relevant updates. We do not sell personal information.
            </p>

            <h2>3. Sharing</h2>
            <p>
              We may share information with service providers that help us operate the website and deliver
              services, under appropriate confidentiality obligations, or where required by law.
            </p>

            <h2>4. Retention and security</h2>
            <p>
              We retain information only as long as necessary for the purposes described here or as required by
              law. We apply reasonable administrative and technical safeguards to protect it.
            </p>

            <h2>5. Your choices</h2>
            <p>
              You may request access, correction or deletion of the personal information you have provided by
              contacting us. Some information may need to be retained for legal or operational reasons.
            </p>

            <h2>6. Cookies</h2>
            <p>
              This website may use essential and analytics cookies. See our <Link to="/legal/data-policy">Cookie
              Policy</Link> for details and how to manage preferences.
            </p>

            <h2>7. Contact</h2>
            <p>
              Questions about this policy? Email {contactDetails.email} or write to {contactDetails.address}.
            </p>

            <p className="legal-foot">
              This is editable template content. Replace it with a policy reviewed by the company&rsquo;s legal
              counsel before launch. See also <Link to="/terms">Terms &amp; Conditions</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
