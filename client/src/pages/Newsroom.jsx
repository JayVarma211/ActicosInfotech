import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";

const categories = [
  { title: "Company Updates", body: "Announcements about the company, people and operations." },
  { title: "Product Announcements", body: "New products, capabilities and platform releases." },
  { title: "Technology Insights", body: "Perspectives on technology, automation and digital experiences." },
  { title: "Industry Perspectives", body: "Observations on trends shaping business and communication." },
  { title: "Events & Announcements", body: "Where to meet the Acticos team and what is coming next." }
];

export default function Newsroom() {
  usePageMeta(
    "Newsroom — Acticos Infotech LLP",
    "Company updates, product announcements, technology insights and perspectives from Acticos Infotech LLP."
  );

  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title={<>What&rsquo;s Happening at <em>Acticos</em>.</>}
        lede="Explore company updates, product developments, insights, announcements and perspectives from Acticos Infotech LLP."
      />

      <section className="p-section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Newsroom introduction</p>
            <h2 className="section-title">Updates from across the <em>ecosystem</em>.</h2>
          </div>
          <div className="prose">
            <p>
              Technology and business are constantly evolving. Our newsroom is where we share updates, ideas and
              developments from across the Acticos ecosystem.
            </p>
            <p>Stay connected with what we&rsquo;re building, exploring and working toward.</p>
          </div>
        </div>
      </section>

      <section className="p-section p-section--tight">
        <div className="wrap">
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.title}>
                <span className="category-tag">Category</span>
                <h3>{category.title}</h3>
                <p>{category.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="empty-state">
            <span className="info-ico"><Icon name="doc" /></span>
            <h3>No updates published yet.</h3>
            <p>
              Articles will appear here once approved company news, product announcements or insights are
              available. No press coverage, dates or partnerships are published until they are verified.
            </p>
            <Link className="btn btn--sm" to="/contact-us">
              Contact the team <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
