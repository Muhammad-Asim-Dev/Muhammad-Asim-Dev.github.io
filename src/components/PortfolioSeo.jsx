import { useEffect } from "react";

import useSiteContent from "../hooks/useSiteContent";

const SITE_URL =
  "https://muhammad-asim-dev.github.io/";

function setMetaTag(
  attribute,
  key,
  content,
) {
  let element =
    document.head.querySelector(
      `meta[${attribute}="${key}"]`,
    );

  if (!content) {
    element?.remove();
    return;
  }

  if (!element) {
    element =
      document.createElement(
        "meta",
      );

    element.setAttribute(
      attribute,
      key,
    );

    document.head.appendChild(
      element,
    );
  }

  element.setAttribute(
    "content",
    content,
  );
}

function PortfolioSeo() {
  const {
    profile,
    skillGroups,
  } = useSiteContent();

  useEffect(() => {
    const title = [
      profile.name,
      profile.role,
    ]
      .filter(Boolean)
      .join(" | ");

    const description =
      profile.description ||
      profile.tagline ||
      `${profile.name} portfolio`;

    const skillNames =
      skillGroups.flatMap(
        (group) =>
          group.skills.map(
            (skill) =>
              skill.name,
          ),
      );

    const keywords = Array.from(
      new Set(
        [
          profile.name,
          profile.role,
          "Unity Developer",
          "Game Developer",
          "Unity",
          "C#",
          "WebGL",
          "Mobile Games",
          ...skillNames,
        ].filter(Boolean),
      ),
    )
      .slice(0, 25)
      .join(", ");

    const socialImage =
      profile.avatar?.url || "";

    document.title = title;

    setMetaTag(
      "name",
      "description",
      description,
    );

    setMetaTag(
      "name",
      "keywords",
      keywords,
    );

    setMetaTag(
      "property",
      "og:title",
      title,
    );

    setMetaTag(
      "property",
      "og:description",
      description,
    );

    setMetaTag(
      "property",
      "og:type",
      "website",
    );

    setMetaTag(
      "property",
      "og:url",
      SITE_URL,
    );

    setMetaTag(
      "property",
      "og:image",
      socialImage,
    );

    setMetaTag(
      "name",
      "twitter:card",
      socialImage
        ? "summary_large_image"
        : "summary",
    );

    setMetaTag(
      "name",
      "twitter:title",
      title,
    );

    setMetaTag(
      "name",
      "twitter:description",
      description,
    );

    setMetaTag(
      "name",
      "twitter:image",
      socialImage,
    );

    let structuredData =
      document.getElementById(
        "portfolio-structured-data",
      );

    if (!structuredData) {
      structuredData =
        document.createElement(
          "script",
        );

      structuredData.id =
        "portfolio-structured-data";

      structuredData.type =
        "application/ld+json";

      document.head.appendChild(
        structuredData,
      );
    }

    structuredData.textContent =
      JSON.stringify({
        "@context":
          "https://schema.org",

        "@type": "Person",

        name: profile.name,
        jobTitle: profile.role,
        description,
        url: SITE_URL,

        image:
          socialImage || undefined,

        email:
          profile.email
            ? `mailto:${profile.email}`
            : undefined,

        sameAs: [
          profile.github,
          profile.linkedin,
        ].filter(Boolean),

        knowsAbout:
          skillNames.filter(Boolean),
      });
  }, [
    profile,
    skillGroups,
  ]);

  return null;
}

export default PortfolioSeo;