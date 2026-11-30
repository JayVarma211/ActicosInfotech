import Icon from "./Icon.jsx";
import { whyActicos } from "../data.js";

export default function WhyActicos() {
  return (
    <section className="section why-section" id="why-acticos" aria-labelledby="why-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why choose Acticos</p>
            <h2 className="section-title" id="why-title">
              The Right Expertise.<br />One Connected <em>Partner</em>.
            </h2>
          </div>
          <p className="section-lede">
            We bring technology, creative, marketing and communication capabilities together — with one team
            accountable for the outcome.
          </p>
        </div>

        <div className="why-grid">
          {whyActicos.map((item, index) => (
            <article className="why-card" key={item.title}>
              <div className="why-top">
                <span className="why-ico"><Icon name={item.icon} /></span>
                <span className="why-num">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
