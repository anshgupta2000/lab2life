"use client";

import { useEffect, useRef } from "react";

export default function MetaTags({
  title = "Lab2Life - Transform Your Health Through Lab Analysis",
  description = "Expert-led health programs that bridge the gap between lab results and lifestyle transformation. Join 8,000+ people transforming their health with personalized insights.",
  image = "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/webp/-/quality/85/-/resize/1200x630/",
  url = typeof window !== "undefined"
    ? window.location.href
    : "https://lab2life.com",
  type = "website",
  keywords = "lab analysis, lifestyle medicine, health transformation, blood work interpretation, personalized health, wellness programs",
  author = "Lab2Life",
  publishedTime = "",
  modifiedTime = "",
  articleSection = "Health and Wellness",
  articleTag = "",
  breadcrumbs = [],
  structuredData = null,
  noIndex = false,
  canonicalUrl = null,
  hreflang = null,
}) {
  const lastUpdate = useRef({});

  useEffect(() => {
    // Check if this is a meaningful update to avoid unnecessary DOM operations
    const currentData = { title, description, image, url, type, keywords };
    const hasChanges = Object.keys(currentData).some(
      (key) => lastUpdate.current[key] !== currentData[key],
    );

    if (!hasChanges && lastUpdate.current.title) return;
    lastUpdate.current = currentData;

    // Batch DOM updates for better performance
    const fragment = document.createDocumentFragment();
    const metaUpdates = [];

    // Update document title
    if (document.title !== title) {
      document.title = title;
    }

    // Helper function to batch meta tag updates
    const batchMetaUpdate = (property, content, isProperty = false) => {
      if (!content) return;
      metaUpdates.push({ property, content, isProperty });
    };

    // Essential meta tags only - optimized for performance
    batchMetaUpdate("description", description);
    batchMetaUpdate("keywords", keywords);
    batchMetaUpdate("author", author);
    batchMetaUpdate(
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    );

    // Essential Open Graph tags
    batchMetaUpdate("og:title", title, true);
    batchMetaUpdate("og:description", description, true);
    batchMetaUpdate("og:image", image, true);
    batchMetaUpdate("og:url", url, true);
    batchMetaUpdate("og:type", type, true);
    batchMetaUpdate("og:site_name", "Lab2Life", true);

    // Essential Twitter Card tags
    batchMetaUpdate("twitter:card", "summary_large_image");
    batchMetaUpdate("twitter:title", title);
    batchMetaUpdate("twitter:description", description);
    batchMetaUpdate("twitter:image", image);

    // Article specific tags only if needed
    if (type === "article" && publishedTime) {
      batchMetaUpdate("article:published_time", publishedTime, true);
      batchMetaUpdate(
        "article:modified_time",
        modifiedTime || new Date().toISOString(),
        true,
      );
      batchMetaUpdate("article:section", articleSection, true);
      if (articleTag) batchMetaUpdate("article:tag", articleTag, true);
    }

    // Batch apply all meta updates
    metaUpdates.forEach(({ property, content, isProperty }) => {
      const attribute = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attribute}="${property}"]`);

      if (meta) {
        meta.setAttribute("content", content);
      } else {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, property);
        meta.setAttribute("content", content);
        fragment.appendChild(meta);
      }
    });

    // Apply batched updates
    if (fragment.children.length > 0) {
      document.head.appendChild(fragment);
    }

    // Update canonical URL efficiently
    const canonicalElement = canonicalUrl || url;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && canonical.getAttribute("href") !== canonicalElement) {
      canonical.setAttribute("href", canonicalElement);
    } else if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      canonical.setAttribute("href", canonicalElement);
      document.head.appendChild(canonical);
    }

    // Add structured data efficiently
    if (structuredData) {
      const existingStructuredData = document.querySelector(
        'script[type="application/ld+json"][data-dynamic]',
      );

      const newDataString = JSON.stringify(structuredData);
      if (
        !existingStructuredData ||
        existingStructuredData.textContent !== newDataString
      ) {
        if (existingStructuredData) {
          existingStructuredData.textContent = newDataString;
        } else {
          const script = document.createElement("script");
          script.type = "application/ld+json";
          script.setAttribute("data-dynamic", "true");
          script.textContent = newDataString;
          document.head.appendChild(script);
        }
      }
    }

    // Add breadcrumb structured data efficiently
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbStructuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      };

      const existingBreadcrumbs = document.querySelector(
        'script[type="application/ld+json"][data-breadcrumbs]',
      );

      const breadcrumbDataString = JSON.stringify(breadcrumbStructuredData);
      if (
        !existingBreadcrumbs ||
        existingBreadcrumbs.textContent !== breadcrumbDataString
      ) {
        if (existingBreadcrumbs) {
          existingBreadcrumbs.textContent = breadcrumbDataString;
        } else {
          const breadcrumbScript = document.createElement("script");
          breadcrumbScript.type = "application/ld+json";
          breadcrumbScript.setAttribute("data-breadcrumbs", "true");
          breadcrumbScript.textContent = breadcrumbDataString;
          document.head.appendChild(breadcrumbScript);
        }
      }
    }

    // Add hreflang tags efficiently
    if (hreflang) {
      const existingHreflangs = document.querySelectorAll(
        'link[rel="alternate"][hreflang]',
      );

      // Only update if there are changes
      const shouldUpdateHreflang =
        existingHreflangs.length !== Object.keys(hreflang).length ||
        Array.from(existingHreflangs).some(
          (link) =>
            hreflang[link.getAttribute("hreflang")] !==
            link.getAttribute("href"),
        );

      if (shouldUpdateHreflang) {
        existingHreflangs.forEach((link) => link.remove());

        const hreflangFragment = document.createDocumentFragment();
        Object.entries(hreflang).forEach(([lang, hrefUrl]) => {
          const hreflangLink = document.createElement("link");
          hreflangLink.setAttribute("rel", "alternate");
          hreflangLink.setAttribute("hreflang", lang);
          hreflangLink.setAttribute("href", hrefUrl);
          hreflangFragment.appendChild(hreflangLink);
        });
        document.head.appendChild(hreflangFragment);
      }
    }
  }, [
    title,
    description,
    image,
    url,
    type,
    keywords,
    author,
    publishedTime,
    modifiedTime,
    articleSection,
    articleTag,
    breadcrumbs,
    structuredData,
    noIndex,
    canonicalUrl,
    hreflang,
  ]);

  return null; // This component doesn't render anything
}
