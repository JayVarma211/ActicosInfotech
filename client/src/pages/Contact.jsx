import { useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { contactDetails, hasEmail, mailtoLink, formSetupMessage, siteConfig } from "../siteConfig.js";

const enquiryTypes = [
  { icon: "mail", title: "General Enquiries", body: "For general information about Acticos and our services." },
  { icon: "briefcase", title: "Business Enquiries", body: "For partnerships, collaborations and business opportunities." },
  { icon: "code", title: "Project Enquiries", body: "For software development, design, marketing and communication projects." },
  { icon: "bell", title: "Support Enquiries", body: "For questions regarding our products and existing solutions." }
];

const services = [
  "Development & Tech",
  "Design & Creative",
  "Marketing & Media",
  "Event Management",
  "Communication Solutions",
  "AI Products",
  "Other"
];

const budgets = ["Under ₹1 lakh", "₹1–5 lakh", "₹5–15 lakh", "₹15 lakh+", "Not sure yet"];

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: ""
};

export default function Contact() {
  usePageMeta(
    "Contact Us — Acticos Infotech LLP",
    "Start a conversation with Acticos Infotech LLP about technology, design, marketing or communication projects."
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({ fullName: false, email: false, service: false });
  const [status, setStatus] = useState({ text: "", tone: "" });
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const serviceRef = useRef(null);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (field in errors) {
      setErrors((current) => ({ ...current, [field]: false }));
      setStatus({ text: "", tone: "" });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      fullName: !values.fullName.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()),
      service: !values.service
    };
    setErrors(nextErrors);

    if (nextErrors.fullName || nextErrors.email || nextErrors.service) {
      setStatus({ text: "Please complete the highlighted fields.", tone: "error" });
      (nextErrors.fullName ? nameRef : nextErrors.email ? emailRef : serviceRef).current?.focus();
      return;
    }

    if (!hasEmail) {
      setStatus({ text: formSetupMessage, tone: "error" });
      return;
    }

    const body = [
      `Name: ${values.fullName.trim()}`,
      `Business email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim() || "—"}`,
      `Company: ${values.company.trim() || "—"}`,
      `Service required: ${values.service}`,
      `Project budget: ${values.budget || "—"}`,
      "",
      values.message.trim() || "—"
    ].join("\n");

    setStatus({ text: "Opening your email app with the details filled in…", tone: "success" });
    window.location.href = mailtoLink(`Project enquiry — ${values.company.trim() || values.fullName.trim()}`, body);
  };

  return (
    <>
      <PageHero
        eyebrow="Company · Contact Us"
        title={<>Let&rsquo;s Start a <em>Conversation</em>.</>}
        lede="Have a project in mind? Looking for a technology partner? Need help growing your brand? Tell us what you're working on, what challenges you're facing and how we can help."
        actions={
          <a className="btn" href="#enquiry-form">
            Send an enquiry <span className="btn-ico"><Icon name="arrow" /></span>
          </a>
        }
      />

      <section className="p-section">
        <div className="wrap">
          <div className="method-grid method-grid--four">
            {enquiryTypes.map((type) => (
              <article className="method-card" key={type.title}>
                <span className="info-ico"><Icon name={type.icon} /></span>
                <h3>{type.title}</h3>
                <p>{type.body}</p>
                <a className="method-link" href="#enquiry-form">
                  Use the form <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--tight" id="enquiry-form">
        <div className="wrap contact-layout">
          <form className="contact-form" noValidate onSubmit={handleSubmit}>
            <div className="form-head">
              <p className="eyebrow">Contact form</p>
              <h2>Tell us about your project.</h2>
              <p>Share a few details and we will route your enquiry to the right team.</p>
            </div>

            <div className="form-row">
              <div className={`field${errors.fullName ? " has-error" : ""}`}>
                <label htmlFor="contact-name">Full name *</label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.fullName}
                  onChange={update("fullName")}
                  aria-invalid={errors.fullName}
                  required
                />
                <span className="field-error">Please add your full name.</span>
              </div>
              <div className={`field${errors.email ? " has-error" : ""}`}>
                <label htmlFor="contact-email">Business email *</label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={errors.email}
                  required
                />
                <span className="field-error">Please add a valid business email.</span>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-phone">Phone number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  value={values.phone}
                  onChange={update("phone")}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-company">Company name</label>
                <input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Company name"
                  value={values.company}
                  onChange={update("company")}
                />
              </div>
            </div>

            <div className="form-row">
              <div className={`field${errors.service ? " has-error" : ""}`}>
                <label htmlFor="contact-service">Service required *</label>
                <select
                  ref={serviceRef}
                  id="contact-service"
                  name="service"
                  value={values.service}
                  onChange={update("service")}
                  aria-invalid={errors.service}
                  required
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option value={service} key={service}>{service}</option>
                  ))}
                </select>
                <span className="field-error">Please select a service.</span>
              </div>
              <div className="field">
                <label htmlFor="contact-budget">Project budget (optional)</label>
                <select id="contact-budget" name="budget" value={values.budget} onChange={update("budget")}>
                  <option value="">Select a range</option>
                  {budgets.map((budget) => (
                    <option value={budget} key={budget}>{budget}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Tell us about your requirements</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="What are you building, and what would you like help with?"
                value={values.message}
                onChange={update("message")}
              />
            </div>

            <div className="form-foot">
              <button className="btn" type="submit">
                Send Enquiry <span className="btn-ico"><Icon name="arrow" /></span>
              </button>
              <p className={`form-status${status.tone ? ` is-${status.tone}` : ""}`} role="status" aria-live="polite">{status.text}</p>
            </div>
            <p className="form-note">
              {hasEmail
                ? `This form opens your email app with the details filled in. Prefer email? ${siteConfig.email}`
                : "Email delivery is not connected yet. Add the company's verified business email in src/siteConfig.js to enable submissions."}
            </p>
          </form>

          <aside className="contact-side">
            <div className="side-card side-card--dark">
              <p className="eyebrow on-dark">Company details</p>
              <h3>Verified contact information</h3>
              <ul>
                <li><Icon name="mail" /> {contactDetails.email}</li>
                <li><Icon name="phone" /> {contactDetails.phone}</li>
                <li><Icon name="building" /> {contactDetails.address}</li>
              </ul>
              <p className="form-note">
                Add the company&rsquo;s verified email, phone number and registered address in
                src/siteConfig.js before launch.
              </p>
            </div>
            <div className="side-card">
              <h3>What happens next?</h3>
              <ol className="step-list">
                <li><span>01</span> We review your enquiry and route it to the right team.</li>
                <li><span>02</span> We come back with questions or a suggested next step.</li>
                <li><span>03</span> If it is a fit, we schedule a working conversation.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Let&rsquo;s talk</p>
              <h3>Every Great Partnership Starts With a Conversation.</h3>
              <p>Let&rsquo;s discuss how Acticos can help your business take the next step.</p>
            </div>
            <a className="btn" href="#enquiry-form">
              Go to form <span className="btn-ico"><Icon name="arrow" /></span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
