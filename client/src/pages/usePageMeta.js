import { useEffect } from "react";

const SITE_ORIGIN = "https://acticosinfotech.com";

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
  return el;
}

export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;

    if (description) {
      setMeta('meta[name="description"]', "content", description);
    }

    const path = window.location.pathname.replace(/\/+$/, "");
    const canonicalUrl = `${SITE_ORIGIN}${path}`;
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
  }, [title, description]);
}

