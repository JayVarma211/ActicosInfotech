import { humanItems } from "../data.js";

export default function Human() {
  return (
    <section className="section human" aria-labelledby="human-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">AI + human</p>
            <h2 className="section-title" id="human-title">
              AI that augments people,<br />not a queue that <em>replaces</em>&thinsp; them.
            </h2>
          </div>
          <p className="section-lede">The goal was never a fully automated company. It was fewer repetitive conversations, faster answers and a clean handover when a person is genuinely needed.</p>
        </div>

        <div className="human-grid">
          <div className="big-stat">
            <div className="figure">60–80<span>%</span></div>
            <p>of routine queries resolved before a human opens the inbox — order status, balances, reschedules and the questions your team answers on repeat.</p>
            <div className="automation-bar" aria-hidden="true"><i /><b /></div>
            <div className="bar-legend"><span>Resolved by AI</span><span>Human judgement</span></div>
          </div>

          <div className="human-list">
            {humanItems.map((item) => (
              <article className="human-item" key={item.n}>
                <span className="n">{item.n}</span>
                <div><h3>{item.title}</h3><p>{item.body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
