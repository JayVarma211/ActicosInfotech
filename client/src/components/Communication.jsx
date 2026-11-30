import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

const crossVertical = [
  {
    icon: "chart",
    title: "Social Media Marketing",
    vertical: "Marketing & Media",
    body: "Plan, create and manage social channels with a consistent content rhythm and campaigns built around your audience.",
    href: "/services/marketing-media"
  },
  {
    icon: "send",
    title: "Email & WhatsApp Marketing",
    vertical: "Marketing & Media",
    body: "Use lifecycle email and WhatsApp campaigns to keep customers informed, engaged and moving through the journey.",
    href: "/services/marketing-media"
  },
  {
    icon: "play",
    title: "Video Editing & Reels",
    vertical: "Design & Creative",
    body: "Short-form video, reels and motion content that keep the brand visible and make campaigns easier to remember.",
    href: "/services/design-creative"
  },
  {
    icon: "code",
    title: "E-commerce Development",
    vertical: "Development & Tech",
    body: "Storefronts, catalogues and checkout flows built for campaigns, conversion and easy management.",
    href: "/services/development-tech"
  }
];

export default function Communication() {
  return (
    <section className="section channels" id="communication" aria-labelledby="communication-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Across our verticals</p>
            <h2 className="section-title" id="communication-title">
              Conversations That Move<br />Businesses <em>Forward</em>.
            </h2>
          </div>
          <p className="section-lede">
            Our verticals come together around one goal: helping your business reach, engage and convert
            customers. These are capabilities we bring to the whole engagement.
          </p>
        </div>

        <div className="channel-grid channel-grid--four">
          {crossVertical.map((item) => (
            <Link className="channel-card" to={item.href} key={item.title}>
              <span className="channel-icon sms"><Icon name={item.icon} /></span>
              <div>
                <span className="channel-tag">{item.vertical}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <Icon name="arrow" className="ico arrow" />
            </Link>
          ))}
        </div>

        <div className="section-foot">
          <Link className="text-link" to="/#verticals">
            Explore our verticals <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
