import { useEffect } from "react";
import { DEFAULT_TITLE, headElements, jsonLD } from "../seo/blog-seo.js";

export default function PageSeo({ metadata }) {
  const serialized = JSON.stringify(metadata);
  useEffect(() => {
    const current = JSON.parse(serialized);
    // Use the same marker as the pre-renderer so hydration and navigation leave
    // exactly one set of canonical, social, and structured-data tags.
    document.head.querySelectorAll("[data-blog-seo]").forEach((element) => element.remove());
    document.title = current.title;
    const elements = headElements(current).map(({ tag, attributes }) => {
      const element = document.createElement(tag);
      element.setAttribute("data-blog-seo", "");
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
      return element;
    });
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.setAttribute("data-blog-seo", "");
    schema.textContent = jsonLD(current.structuredData);
    elements.push(schema);
    document.head.append(...elements);
    return () => {
      elements.forEach((element) => element.remove());
      document.title = DEFAULT_TITLE;
    };
  }, [serialized]);
  return null;
}
