import { useEffect } from "react";

const SITE_URL = "https://muhammad-asim-dev.github.io/";

function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`,
  );

  if (!content) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function PageSeo({ title, description, path = "", image = "" }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Muhammad Asim`
      : "Muhammad Asim | Unity Game Developer";
    const canonicalUrl = `${SITE_URL}${path}`;
    const socialImage = image
      ? image.startsWith("http")
        ? image
        : `${SITE_URL}${image.replace(/^\//, "")}`
      : "";

    document.title = fullTitle;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:image", socialImage);
    setMetaTag("name", "twitter:card", socialImage ? "summary_large_image" : "summary");
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", socialImage);
  }, [title, description, path, image]);

  return null;
}

export default PageSeo;
