export default function PageHero({ eyebrow, title, lede, actions, meta }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-inner">
        {eyebrow && <p className="eyebrow"><span className="dot" />{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {lede && <p className="page-lede">{lede}</p>}
        {actions && <div className="page-actions">{actions}</div>}
        {meta && (
          <dl className="page-stat-row">
            {meta.map((item) => (
              <div key={item.label}>
                <dd>{item.value}</dd>
                <dt>{item.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
