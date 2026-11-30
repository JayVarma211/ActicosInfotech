import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";

const values = [
  { title: "Innovation", body: "We continuously explore new ideas, technologies and approaches to solve evolving business challenges." },
  { title: "Integrity", body: "We believe in transparency, accountability and building relationships based on trust." },
  { title: "Creativity", body: "We encourage original thinking and creative problem-solving in everything we do." },
  { title: "Collaboration", body: "We believe the best solutions are built through open communication and shared objectives." },
  { title: "Excellence", body: "We strive for quality, consistency and continuous improvement in every project." }
];

const approach = [
  { n: "01", title: "Understand", body: "We learn about your business, objectives and challenges." },
  { n: "02", title: "Strategize", body: "We identify opportunities and define the right approach." },
  { n: "03", title: "Create", body: "We design, develop and execute the solution." },
  { n: "04", title: "Deliver", body: "We focus on quality, usability and effective implementation." },
  { n: "05", title: "Evolve", body: "We continuously look for ways to improve and create more value." }
];

export default function About() {
  usePageMeta(
    "About Us — Acticos Infotech LLP",
    "Acticos Infotech LLP is a technology and digital solutions company helping businesses innovate, communicate and grow."
  );

  return (
    <>
      <PageHero
        eyebrow="Company · About us"
        title={<>We&rsquo;re Building What&rsquo;s <em>Next</em>.</>}
        lede="Acticos Infotech LLP is a technology and digital solutions company focused on helping businesses innovate, communicate and grow. We bring together software development, creative design, digital marketing and intelligent communication solutions to create meaningful outcomes."
        actions={
          <>
            <Link className="btn" to="/contact-us">
              Let&rsquo;s connect <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
            <Link className="btn btn--ghost" to="/team">
              Meet the team <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </>
        }
      />

      <section className="p-section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="section-title">A Team Driven by Technology, Creativity and <em>Possibility</em>.</h2>
          </div>
          <div className="prose">
            <p>
              At Acticos, we see technology as an enabler of progress and creativity as a driver of meaningful
              experiences. Our work spans digital product development, software engineering, visual
              communication, marketing solutions and intelligent business automation.
            </p>
            <p>
              We aim to make complex digital requirements easier to understand, implement and manage — with one
              team accountable from strategy through delivery.
            </p>
            <p className="intro-tagline"><span /> Technology that connects, creates and accelerates growth.</p>
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap card-grid card-grid--two">
          <article className="info-card">
            <span className="info-ico"><Icon name="bolt" /></span>
            <h3>Our mission</h3>
            <p>
              To empower businesses with accessible technology, innovative digital solutions and creative
              services that simplify operations, strengthen customer relationships and support sustainable
              growth.
            </p>
          </article>
          <article className="info-card">
            <span className="info-ico"><Icon name="globe" /></span>
            <h3>Our vision</h3>
            <p>
              To become a trusted technology and digital solutions partner for businesses by continuously
              innovating, creating meaningful experiences and delivering solutions that make a difference.
            </p>
          </article>
        </div>
      </section>

      <section className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we believe in</p>
              <h2 className="section-title">Values that shape the <em>work</em>.</h2>
            </div>
            <p className="section-lede">These principles guide how we work with clients, partners and each other.</p>
          </div>
          <div className="card-grid card-grid--three values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our approach</p>
              <h2 className="section-title">A clear path from idea to <em>outcome</em>.</h2>
            </div>
            <p className="section-lede">Five stages, one accountable team, no gaps between strategy and delivery.</p>
          </div>

          <div className="approach-grid">
            {approach.map((step) => (
              <article className="approach-card" key={step.n}>
                <span className="step-num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Start here</p>
              <h3>Let&rsquo;s Create Something Meaningful Together.</h3>
              <p>Have a challenge to solve or an idea to bring to life? Let&rsquo;s connect.</p>
            </div>
            <Link className="btn" to="/contact-us">
              Contact us <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
