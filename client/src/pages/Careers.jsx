import { useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";
import { hasEmail, mailtoLink, formSetupMessage, siteConfig } from "../siteConfig.js";

const reasons = [
  { icon: "spark", title: "Learn & Grow", body: "Explore new technologies, develop your skills and take on meaningful challenges." },
  { icon: "bolt", title: "Create & Innovate", body: "Bring your ideas to life and contribute to projects that make an impact." },
  { icon: "users", title: "Collaborate", body: "Work with people across different disciplines and perspectives." },
  { icon: "check", title: "Take Ownership", body: "Contribute, take responsibility and grow through real-world experience." }
];

const areas = [
  "Software Development",
  "Web Development",
  "Mobile Development",
  "UI/UX Design",
  "Graphic Design",
  "Video Editing",
  "Digital Marketing",
  "SEO & Performance Marketing",
  "Content & Social Media",
  "Business Development",
  "Operations"
];

const experienceLevels = ["Fresher", "1–3 years", "3–5 years", "5+ years"];

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  position: "",
  experience: "",
  portfolio: "",
  message: ""
};

export default function Careers() {
  usePageMeta(
    "Careers — Acticos Infotech LLP",
    "Build your future with Acticos Infotech LLP. Explore opportunities across technology, design, marketing and operations."
  );

  const [values, setValues] = useState(initialValues);
  const [resume, setResume] = useState("");
  const [errors, setErrors] = useState({ fullName: false, email: false, position: false });
  const [status, setStatus] = useState({ text: "", tone: "" });
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const positionRef = useRef(null);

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
      position: !values.position
    };
    setErrors(nextErrors);

    if (nextErrors.fullName || nextErrors.email || nextErrors.position) {
      setStatus({ text: "Please complete the highlighted fields.", tone: "error" });
      (nextErrors.fullName ? nameRef : nextErrors.email ? emailRef : positionRef).current?.focus();
      return;
    }

    if (!hasEmail) {
      setStatus({ text: formSetupMessage, tone: "error" });
      return;
    }

    const body = [
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim() || "—"}`,
      `Position of interest: ${values.position}`,
      `Experience: ${values.experience || "—"}`,
      `Portfolio / LinkedIn: ${values.portfolio.trim() || "—"}`,
      `Resume selected: ${resume || "— (attach manually in your email)"}`,
      "",
      values.message.trim() || "—"
    ].join("\n");

    setStatus({ text: "Opening your email app. Please attach your resume before sending.", tone: "success" });
    window.location.href = mailtoLink(`Application — ${values.position}`, body);
  };

  return (
    <>
      <PageHero
        eyebrow="Company · Careers"
        title={<>Build Your Future With <em>Acticos</em>.</>}
        lede="We believe great work happens when curious minds, creative thinkers and passionate problem-solvers come together. Whether your strength is technology, design, marketing or business operations, there may be an opportunity to become part of our journey."
        actions={
          <a className="btn" href="#apply">
            Apply now <span className="btn-ico"><Icon name="arrow" /></span>
          </a>
        }
      />

      <section className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Why work with us</p>
              <h2 className="section-title">Learn, create and grow <em>together</em>.</h2>
            </div>
            <p className="section-lede">
              We aim to create an environment where people can learn, contribute, experiment and grow.
            </p>
          </div>

          <div className="card-grid card-grid--two">
            {reasons.map((reason) => (
              <article className="info-card" key={reason.title}>
                <span className="info-ico"><Icon name={reason.icon} /></span>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Areas of opportunity</p>
              <h2 className="section-title">Where you could <em>fit in</em>.</h2>
            </div>
            <p className="section-lede">
              These are potential hiring categories, not claims of currently open vacancies.
            </p>
          </div>
          <ul className="chip-list">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p-section" id="apply">
        <div className="wrap contact-layout">
          <form className="contact-form" noValidate onSubmit={handleSubmit}>
            <div className="form-head">
              <p className="eyebrow">Interested in joining us?</p>
              <h2>Send us your resume and a brief introduction.</h2>
              <p>We review applications when relevant roles become available.</p>
            </div>

            <div className="form-row">
              <div className={`field${errors.fullName ? " has-error" : ""}`}>
                <label htmlFor="career-name">Full name *</label>
                <input
                  ref={nameRef}
                  id="career-name"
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
                <label htmlFor="career-email">Email address *</label>
                <input
                  ref={emailRef}
                  id="career-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={errors.email}
                  required
                />
                <span className="field-error">Please add a valid email address.</span>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="career-phone">Phone number</label>
                <input
                  id="career-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  value={values.phone}
                  onChange={update("phone")}
                />
              </div>
              <div className={`field${errors.position ? " has-error" : ""}`}>
                <label htmlFor="career-position">Position of interest *</label>
                <select
                  ref={positionRef}
                  id="career-position"
                  name="position"
                  value={values.position}
                  onChange={update("position")}
                  aria-invalid={errors.position}
                  required
                >
                  <option value="">Select an area</option>
                  {areas.map((area) => (
                    <option value={area} key={area}>{area}</option>
                  ))}
                </select>
                <span className="field-error">Please select a position of interest.</span>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="career-experience">Experience level</label>
                <select
                  id="career-experience"
                  name="experience"
                  value={values.experience}
                  onChange={update("experience")}
                >
                  <option value="">Select experience</option>
                  {experienceLevels.map((level) => (
                    <option value={level} key={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="career-portfolio">Portfolio / LinkedIn URL</label>
                <input
                  id="career-portfolio"
                  name="portfolio"
                  type="url"
                  placeholder="https://"
                  value={values.portfolio}
                  onChange={update("portfolio")}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="career-resume">Upload resume</label>
              <input
                id="career-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(event) => setResume(event.target.files?.[0]?.name || "")}
              />
              <span className="field-hint">PDF, DOC or DOCX. If submitting by email, attach the file there.</span>
            </div>

            <div className="field">
              <label htmlFor="career-message">Message</label>
              <textarea
                id="career-message"
                name="message"
                placeholder="Tell us about your experience and what you would like to work on."
                value={values.message}
                onChange={update("message")}
              />
            </div>

            <div className="form-foot">
              <button className="btn" type="submit">
                Submit Application <span className="btn-ico"><Icon name="arrow" /></span>
              </button>
              <p className={`form-status${status.tone ? ` is-${status.tone}` : ""}`} role="status" aria-live="polite">{status.text}</p>
            </div>
            <p className="form-note">
              {hasEmail
                ? `Your application opens in your email app. Send it to ${siteConfig.email} with your resume attached.`
                : "Applications are being accepted by email once the company supplies its verified careers address."}
            </p>
          </form>

          <aside className="contact-side">
            <div className="side-card side-card--dark">
              <p className="eyebrow on-dark">What to include</p>
              <h3>Make your application easy to review.</h3>
              <ul>
                <li><Icon name="check" /> Your resume</li>
                <li><Icon name="check" /> A short introduction</li>
                <li><Icon name="check" /> Portfolio or LinkedIn</li>
                <li><Icon name="check" /> The area you want to work in</li>
              </ul>
            </div>
            <div className="side-card">
              <h3>A note on roles</h3>
              <p>
                The categories listed on this page are areas of interest, not confirmed vacancies. We keep
                applications on file when there is a potential fit.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
