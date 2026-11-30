import Icon from "./Icon.jsx";

const traditional = [
  "Channel-first architecture",
  "Manual, linear workflows",
  "Static bots with no memory",
  "Fragmented, disconnected tools",
  "AI bolted on after the fact",
  "A human drives every decision"
];

const acticos = [
  "Intent-aware routing at the core",
  "Workflows that adapt in real time",
  "Context that survives every turn",
  "One data model across every channel",
  "AI embedded from day one",
  "Autonomous action with human control"
];

export default function Shift() {
  return (
    <section className="section shift" id="shift" aria-labelledby="shift-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">The shift</p>
            <h2 className="section-title" id="shift-title">
              Sending is easy.<br /><em>Deciding</em>&thinsp; what happens next is the product.
            </h2>
          </div>
          <p className="section-lede">Legacy platforms stop at delivery. Acticos keeps working after the message lands — reading behaviour, switching channels and escalating with full context attached.</p>
        </div>

        <div className="compare">
          <article className="compare-card is-old">
            <div className="compare-top">
              <span className="dot" /> Traditional CPaaS
              <span className="mark"><Icon name="x" /></span>
            </div>
            <ul className="compare-list">
              {traditional.map((item) => (
                <li key={item}><Icon name="x" /> {item}</li>
              ))}
            </ul>
            <p className="compare-foot">Built to deliver messages.</p>
          </article>

          <article className="compare-card is-new">
            <div className="compare-top">
              <span className="dot" /> Acticos
              <span className="mark"><Icon name="check" /></span>
            </div>
            <ul className="compare-list">
              {acticos.map((item) => (
                <li key={item}><Icon name="check" /> {item}</li>
              ))}
            </ul>
            <p className="compare-foot">Built to finish the job.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
