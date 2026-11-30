import Icon from "./Icon.jsx";

export default function Preview() {
  return (
    <section className="section preview" id="preview" aria-labelledby="preview-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">The console</p>
            <h2 className="section-title" id="preview-title">
              Every channel, every agent,<br />one <em>screen</em>.
            </h2>
          </div>
          <p className="section-lede">Campaigns, conversations, spend and delivery in a single operational view. No tab-hopping, no reconciliation at month end.</p>
        </div>

        <div className="browser">
          <div className="browser-chrome">
            <span className="browser-dots"><i /><i /><i /></span>
            <span className="browser-url"><Icon name="lock" /> app.acticosinfotech.com / dashboard</span>
            <span className="browser-actions"><Icon name="chart" /><Icon name="users" /></span>
          </div>
          <div className="browser-body">
            <img
              src="/assets/dashboard.png"
              width="1911"
              height="1365"
              alt="Acticos dashboard showing channel services, delivery analytics and utility tools"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
