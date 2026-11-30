import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { developerFeatures, enterpriseFeatures } from "../data.js";

const codeSamples = {
  curl: `# One endpoint. Six channels.
curl -X POST https://api.acticosinfotech.com/v1/messages \\
  -H "Authorization: Bearer $ACTICOS_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+91 98670 00000",
    "channel": "whatsapp",
    "template": "order_update",
    "data": { "order": "48213" }
  }'`,
  node: `import { Acticos } from "@acticos/sdk";

const acticos = new Acticos(process.env.ACTICOS_KEY);

await acticos.messages.send({
  to: "+91 98670 00000",
  channel: "whatsapp",
  template: "order_update",
  data: { order: "48213" }
});`,
  python: `from acticos import Acticos

acticos = Acticos(api_key=os.environ["ACTICOS_KEY"])

acticos.messages.send(
    to="+91 98670 00000",
    channel="whatsapp",
    template="order_update",
    data={"order": "48213"},
)`
};

const tabs = [
  { id: "curl", label: "cURL" },
  { id: "node", label: "Node" },
  { id: "python", label: "Python" }
];

const tokenPattern =
  /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(curl|import|from|const|await|new|def|as|with)\b|([A-Za-z_$][\w$]*(?=\())/g;

function renderCode(code) {
  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokenPattern.exec(code)) !== null) {
    if (match.index > lastIndex) nodes.push(code.slice(lastIndex, match.index));
    const className = match[1] ? "tok-com" : match[2] ? "tok-str" : match[3] ? "tok-key" : "tok-fn";
    nodes.push(<span className={className} key={`tok-${key++}`}>{match[0]}</span>);
    lastIndex = tokenPattern.lastIndex;
  }
  if (lastIndex < code.length) nodes.push(code.slice(lastIndex));
  return nodes;
}

export default function Developers() {
  const [activeTab, setActiveTab] = useState("curl");
  const [copyLabel, setCopyLabel] = useState("Copy");
  const timeoutRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const announceCopy = (label) => {
    setCopyLabel(label);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopyLabel("Copy"), 1800);
  };

  const copyCode = () => {
    const text = codeSamples[activeTab];

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => announceCopy("Copied"),
        () => announceCopy("Select & copy")
      );
      return;
    }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      announceCopy("Copied");
    } catch {
      announceCopy("Select & copy");
    }
    document.body.removeChild(area);
  };

  const onTabKeyDown = (event, index) => {
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    const nextTab = tabs[next];
    setActiveTab(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  };

  return (
    <section className="section dev" id="developers" aria-labelledby="dev-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow on-dark">Built for builders</p>
            <h2 className="section-title" id="dev-title">
              Ship your first message<br />before the coffee <em>cools</em>.
            </h2>
          </div>
          <p className="section-lede">A clean REST API, prebuilt workflow templates and webhooks for every event. Enterprise controls are in the same platform, not a separate contract.</p>
        </div>

        <div className="dev-grid">
          <div className="code-card">
            <div className="code-top">
              <span className="app-dots"><i /><i /><i /></span>
              <span className="code-file">send-message</span>
              <button
                className={`copy-btn${copyLabel === "Copied" ? " is-copied" : ""}`}
                type="button"
                onClick={copyCode}
              >
                <Icon name="copy" /> <span aria-live="polite">{copyLabel}</span>
              </button>
            </div>

            <div className="code-tabs" role="tablist" aria-label="Code examples">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  className="code-tab"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-controls={`panel-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="code-body">
              {tabs.map((tab) => (
                <pre
                  key={tab.id}
                  id={`panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${tab.id}`}
                  tabIndex={0}
                  hidden={activeTab !== tab.id}
                >
                  {renderCode(codeSamples[tab.id])}
                </pre>
              ))}
            </div>

            <div className="code-foot">
              <span className="status" /> 200 OK <span className="sep">/</span> 184 ms <span className="sep">/</span> message queued
              <span className="code-foot-right">api.acticosinfotech.com/v1</span>
            </div>
          </div>

          <div className="dev-side">
            <article className="dev-card">
              <h3>For developers</h3>
              <p>Production-ready primitives, not a science project.</p>
              <ul>
                {developerFeatures.map((feature) => (
                  <li key={feature}><Icon name="check" /> {feature}</li>
                ))}
              </ul>
              <a className="foot" href="https://acticosinfotech.com/contactus">Request API access <Icon name="up" /></a>
            </article>

            <article className="dev-card">
              <h3>For enterprises</h3>
              <p>Scale, controls and an SLA that survives procurement.</p>
              <ul>
                {enterpriseFeatures.map((feature) => (
                  <li key={feature}><Icon name="check" /> {feature}</li>
                ))}
              </ul>
              <a className="foot" href="#demo">Talk to an architect <Icon name="up" /></a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
