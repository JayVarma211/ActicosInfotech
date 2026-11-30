import Icon from "./Icon.jsx";
import { channels } from "../data.js";

export default function Channels() {
  return (
    <section className="section channels" id="channels" aria-labelledby="channels-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Omnichannel</p>
            <h2 className="section-title" id="channels-title">
              Six channels.<br />One <em>intelligence</em>&thinsp; layer.
            </h2>
          </div>
          <p className="section-lede">Channels stop competing when the platform decides which one gets the message. Acticos switches automatically when delivery stalls.</p>
        </div>

        <div className="channel-grid">
          {channels.map((channel) => (
            <a className="channel-card" href="#demo" key={channel.id}>
              <span className={`channel-icon ${channel.tone}`}><Icon name={channel.icon} /></span>
              <div><h3>{channel.title}</h3><p>{channel.body}</p></div>
              <Icon name="up" className="ico arrow" />
            </a>
          ))}
        </div>

        <div className="channel-notes">
          <div className="channel-note"><Icon name="bolt" /><span><b>Intelligent failover.</b> Auto-switch when a message is undelivered or unread.</span></div>
          <div className="channel-note"><Icon name="sms" /><span><b>Unified inbox.</b> Every channel conversation in one operational view.</span></div>
          <div className="channel-note"><Icon name="chart" /><span><b>Cross-channel reporting.</b> Delivery, read rate and conversion, measured together.</span></div>
        </div>
      </div>
    </section>
  );
}
