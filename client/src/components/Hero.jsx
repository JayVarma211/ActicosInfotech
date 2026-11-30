import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Icon from "./Icon.jsx";

const pillars = ["Technology", "Creativity", "Communication", "Growth"];

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".eyebrow", { y: 10, autoAlpha: 0, duration: 0.5 }, 0.06)
      .from(".hero-title .line > span", { yPercent: 112, duration: 1.05, stagger: 0.1, ease: "power4.out" }, 0.12)
      .from(".hero-lede", { y: 14, autoAlpha: 0, duration: 0.65 }, 0.45)
      .from(".hero-actions .btn", { y: 12, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, 0.55)
      .from(".hero-tags li", { y: 8, autoAlpha: 0, duration: 0.4, stagger: 0.05 }, 0.68)
      .from(".app-shell", { y: 32, autoAlpha: 0, scale: 0.988, duration: 0.9 }, 0.34)
      .from(".conversation > *", { y: 8, autoAlpha: 0, duration: 0.38, stagger: 0.08 }, 0.88)
      .from(".float-a", { autoAlpha: 0, y: 9, scale: 0.92, duration: 0.45, ease: "back.out(2.2)" }, 1.02)
      .from(".float-b", { autoAlpha: 0, y: 9, scale: 0.92, duration: 0.45, ease: "back.out(2.2)" }, 1.14);
  }, { scope: heroRef });

  return (
    <section ref={heroRef} className="hero" id="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> Your technology &amp; digital growth partner</p>
          <h1 className="hero-title" id="hero-title">
            <span className="line"><span>Technology that <em>builds</em>.</span></span>
            <span className="line"><span>Creativity that connects.</span></span>
            <span className="line"><span>Growth that lasts.</span></span>
          </h1>
          <p className="hero-lede">
            Acticos Infotech LLP brings together technology, creativity, intelligent automation and digital
            communication to help businesses move forward. From software development and AI-powered
            communication to creative design and digital marketing, we turn ideas into meaningful digital solutions.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/#verticals">
              Explore Our Services <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
            <Link className="btn btn--ghost" to="/contact-us">
              Let&rsquo;s Talk Business <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
          <ul className="hero-tags" aria-label="What we do">
            {pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="app-shell" role="img" aria-label="Acticos unified inbox showing a connected WhatsApp conversation and workflow trace">
            <div className="app-chrome">
              <span className="app-dots"><i /><i /><i /></span>
              <span className="app-url">app.acticosinfotech.com / inbox</span>
              <span className="app-live"><i /> Live</span>
            </div>
            <div className="app-grid">
              <aside className="app-rail" aria-hidden="true">
                <span className="rail-logo">A</span>
                <span className="rail-btn is-on"><Icon name="sms" /></span>
                <span className="rail-btn"><Icon name="workflow" /></span>
                <span className="rail-btn"><Icon name="chart" /></span>
                <span className="rail-btn"><Icon name="users" /></span>
                <span className="rail-btn"><Icon name="bell" /></span>
              </aside>
              <div className="app-inbox">
                <div className="inbox-head">
                  <span className="avatar">AM</span>
                  <div><b>Ananya Mehta</b><span><i className="wa-dot" /> WhatsApp · Order #48213</span></div>
                  <span className="tag">Priority</span>
                </div>
                <div className="conversation">
                  <p className="msg msg-in">Hi, my order hasn’t arrived yet. It was meant to be here yesterday.<small>10:42 AM · Customer</small></p>
                  <p className="msg-event"><span>Unread 90s</span> <b>WhatsApp → SMS failover</b></p>
                  <p className="msg msg-out">Hi Ananya — it’s out for delivery and due by 6 PM today. Here’s the live tracking link. Anything else I can help with?<small>10:43 AM · Acticos AI</small></p>
                  <p className="msg-activity"><span /> Courier API checked · ETA 6:00 PM</p>
                  <div className="ai-note"><Icon name="spark" /> Suggested reply <span className="ai-insert">Insert</span></div>
                </div>
                <div className="composer"><span>Reply with AI…</span><span className="send"><Icon name="send" /></span></div>
              </div>
              <aside className="app-trace">
                <div className="trace-head"><span>Workflow Intelligence</span><span className="live">Live</span></div>
                <ol className="trace-list">
                  <li className="done">Intent detected<small>Delivery status</small></li>
                  <li className="done">Channel selected<small>WhatsApp → SMS</small></li>
                  <li className="done">Reply drafted<small>Ready for review</small></li>
                  <li className="is-active">Awaiting send<small>Agent approval</small></li>
                </ol>
                <div className="trace-stat"><b>Demo</b><span>sample workflow</span></div>
              </aside>
            </div>
          </div>
          <div className="float-card float-a">
            <span className="float-ico"><Icon name="check" /></span>
            <div><b>One customer record</b><span>Every channel connected</span></div>
          </div>
          <div className="float-card float-b">
            <span className="float-ico blue"><Icon name="bolt" /></span>
            <div><b>Smart handover</b><span>AI to human, with context</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
