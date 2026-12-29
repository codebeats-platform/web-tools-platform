import { useEffect } from "react";

const SITE = "https://www.codebeats.app";
function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    document.title = title;
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", description);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", SITE + path);
  }, [title, description, path]);
}
