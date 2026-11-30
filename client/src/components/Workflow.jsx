import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Icon from "./Icon.jsx";

const steps = [
  {
    kicker: "00:00 · WhatsApp",
    title: "Message sent",
    body: "The campaign trigger fires across the channel your customer actually uses.",
    chip: "Trigger"
  },
  {
    kicker: "00:90 · Behaviour",
    title: "Delivered, not read",
    body: "No engagement inside the configured window. The platform treats silence as a signal, not a dead end.",
    chip: "Detected"
  },
  {
    kicker: "01:30 · Failover",
    title: "Channel switched",
    body: "WhatsApp is retried once, then SMS takes over with the same intent and a shorter message.",
    chip: "Auto failover"
  },
  {
    kicker: "02:10 · Escalation",
    title: "Human attached",
    body: "High-value case routed to your team with the transcript, consent and OTP status already attached.",
    chip: "Resolved"
  }
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Workflow() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(() => (prefersReducedMotion() ? 3 : -1));

  useGSAP((context, contextSafe) => {
    if (prefersReducedMotion()) {
      setActiveStep(3);
      return;
    }

    const markStep = contextSafe((index) => setActiveStep(index));
    const stepEls = gsap.utils.toArray(".flow-step", sectionRef.current);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flow-stage",
        start: "top 74%",
        once: true
      }
    });

    tl.to(".flow-track__fill", { scaleX: 1, duration: 2.2, ease: "none" }, 0)
      .to(".flow-pulse", { left: "100%", duration: 2.2, ease: "none" }, 0)
      .from(
        stepEls,
        { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.28, ease: "power2.out", immediateRender: false },
        0.05
      );

    [0.1, 0.62, 1.14, 1.66].forEach((time, index) => {
      tl.call(() => markStep(index), null, time);
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section workflow" id="workflow" aria-labelledby="workflow-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow on-dark">Flagship · Workflow Intelligence</p>
            <h2 className="section-title" id="workflow-title">
              The brain behind<br />every <em>conversation</em>.
            </h2>
          </div>
          <p className="section-lede">A campaign goes out. Nobody opens it. Most platforms wait. Acticos reads the silence, picks the next best channel and escalates only when judgement is needed.</p>
        </div>

        <div className="flow-stage">
          <div className="flow-track" aria-hidden="true">
            <i className="flow-track__fill" />
            <i className="flow-pulse" />
          </div>
          <div className="flow-steps">
            {steps.map((step, index) => (
              <article className={`flow-step${activeStep >= index ? " is-on" : ""}`} key={step.title}>
                <span className="step-dot" />
                <span className="step-kicker">{step.kicker}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="step-chip">{step.chip}</span>
              </article>
            ))}
          </div>
          <div className="flow-result">
            <span className="check"><Icon name="check" /></span>
            <span><strong>Resolved without a manual follow-up.</strong> Every retry, switch and handover is logged.</span>
            <span className="metric">Median time to resolution · 6.2s</span>
          </div>
        </div>
      </div>
    </section>
  );
}
