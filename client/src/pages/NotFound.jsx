import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import usePageMeta from "./usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page not found — Acticos Infotech LLP", "The page you were looking for could not be found.");

  return (
    <section className="not-found">
      <div className="wrap not-found-inner">
        <p className="eyebrow">404</p>
        <h1 className="page-title">This conversation took a <em>wrong turn</em>.</h1>
        <p className="page-lede">The page you were looking for doesn’t exist or has moved. Let’s get you back on track.</p>
        <div className="page-actions">
          <Link className="btn" to="/">Back to home <span className="btn-ico"><Icon name="arrow" /></span></Link>
          <Link className="btn btn--ghost" to="/contact-us">Contact us <span className="btn-ico"><Icon name="arrow" /></span></Link>
        </div>
      </div>
    </section>
  );
}
