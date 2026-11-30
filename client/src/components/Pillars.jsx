export default function Pillars() {
  return (
    <section className="section pillars" aria-labelledby="pillars-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Core differentiation</p>
            <h2 className="section-title" id="pillars-title">
              We didn’t bolt AI onto messaging.<br />We rebuilt the platform <em>around it</em>.
            </h2>
          </div>
          <p className="section-lede">Every layer — architecture, execution, reporting — assumes a machine is making the first call, and a person is there when judgement matters.</p>
        </div>

        <div className="bento">
          <article className="pillar pillar--dark">
            <span className="num">01 / Intelligence</span>
            <h3>AI at the core</h3>
            <p>Context, intent and history are read on every turn. Decisions are based on what the customer is doing, not which keyword they typed.</p>
            <div className="diagram" aria-hidden="true">
              <svg viewBox="0 0 320 80" fill="none">
                <circle cx="160" cy="40" r="34" stroke="rgba(255,255,255,.14)" />
                <circle cx="160" cy="40" r="22" stroke="rgba(255,255,255,.2)" />
                <circle cx="160" cy="40" r="10" fill="#C9F26B" />
                <circle cx="160" cy="40" r="10" stroke="#C9F26B" strokeOpacity=".4" strokeWidth="8" />
                <path d="M160 6v10M160 64v10M126 40h10M194 40h10" stroke="rgba(255,255,255,.28)" strokeLinecap="round" />
                <circle cx="248" cy="20" r="3" fill="#33D6E5" />
                <circle cx="72" cy="60" r="3" fill="#1E4BF2" />
              </svg>
            </div>
          </article>

          <article className="pillar">
            <span className="num">02 / Orchestration</span>
            <h3>Workflows that adapt</h3>
            <p>Retries, failovers and escalations fire in real time. Behaviour-based logic replaces the static diagram nobody updates.</p>
            <div className="diagram" aria-hidden="true">
              <svg viewBox="0 0 320 80" fill="none">
                <path d="M18 40h56c18 0 18-22 36-22h38M74 40h38c18 0 18 22 36 22h38M18 40h56" stroke="#C4CAB9" strokeLinecap="round" />
                <circle cx="18" cy="40" r="5" fill="#1E4BF2" />
                <circle cx="112" cy="18" r="5" fill="#fff" stroke="#0A0E17" strokeWidth="1.5" />
                <circle cx="112" cy="62" r="5" fill="#fff" stroke="#0A0E17" strokeWidth="1.5" />
                <circle cx="236" cy="18" r="5" fill="#C9F26B" stroke="#0A0E17" strokeWidth="1.5" />
                <circle cx="236" cy="62" r="5" fill="#fff" stroke="#0A0E17" strokeWidth="1.5" />
                <path d="M236 18h50M236 62h50" stroke="#C4CAB9" strokeDasharray="3 4" />
              </svg>
            </div>
          </article>

          <article className="pillar">
            <span className="num">03 / Ecosystem</span>
            <h3>One brain, every channel</h3>
            <p>Supportix, VoiceX, surveys and bots share one intelligence layer and one customer record. No integration tax, no split memory.</p>
            <div className="diagram" aria-hidden="true">
              <svg viewBox="0 0 320 80" fill="none">
                <circle cx="160" cy="40" r="16" fill="#0A0E17" />
                <path d="M160 40 160 12M160 40l24-18M160 40l28 8M160 40l8 28M160 40l-24 18M160 40l-28-8M160 40l-8-28" stroke="#C4CAB9" strokeDasharray="2 4" />
                <circle cx="160" cy="12" r="5" fill="#1E4BF2" />
                <circle cx="184" cy="22" r="5" fill="#25D366" />
                <circle cx="188" cy="48" r="5" fill="#33D6E5" />
                <circle cx="168" cy="68" r="5" fill="#F4B740" />
                <circle cx="136" cy="58" r="5" fill="#D6336C" />
                <circle cx="132" cy="32" r="5" fill="#0A0E17" />
              </svg>
            </div>
          </article>

          <article className="pillar pillar--blue">
            <span className="num">04 / Control</span>
            <h3>Automation with a handbrake</h3>
            <p>AI takes the volume. Your team takes the nuance. Every handover arrives OTP-verified, audited and with the full transcript.</p>
            <div className="diagram" aria-hidden="true">
              <svg viewBox="0 0 320 80" fill="none">
                <rect x="12" y="34" width="226" height="12" rx="6" fill="#C9F26B" />
                <rect x="238" y="34" width="70" height="12" rx="6" fill="rgba(255,255,255,.28)" />
                <text x="12" y="24" fill="rgba(255,255,255,.72)" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="1.6">AI HANDLES</text>
                <text x="278" y="24" fill="rgba(255,255,255,.72)" fontFamily="JetBrains Mono, monospace" fontSize="8" letterSpacing="1.6" textAnchor="end">HUMAN</text>
                <path d="M238 28v24" stroke="#fff" strokeOpacity=".5" />
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
