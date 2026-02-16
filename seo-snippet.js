// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.mobilelabsone.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.mobilelabsone.com/","title_tag":"In Home Lab Services & Home Blood Testing | Mobile Labs One","meta_description":"In Home Lab Services across Central New Jersey. Home blood testing, DNA genetic testing, Covid-19 testing and lab sample collection in Somerset, Morris and nearby counties."},{"page_url":"https://www.mobilelabsone.com/about-us","title_tag":"Mobile Labs Somerset & Phlebotomist Basking Ridge | Mobile Labs One","meta_description":"Mobile Labs Somerset providing in home laboratory services in Central New Jersey. Certified phlebotomist in Basking Ridge offering convenient home blood testing house calls."}],"keywords":["In Home Lab Services","Mobile Labs Somerset","Home Blood Testing","Laboratory Services NJ","Phlebotomist Basking Ridge","Covid-19 Testing NJ","DNA Genetic Testing","Lab Sample Collection NJ","Home Laboratory Testing","Central New Jersey Labs"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": "https://www.mobilelabsone.com/#organization",
  "name": "Mobile Labs One, LLC",
  "url": "https://www.mobilelabsone.com/",
  "description": "Mobile Labs One is a privately owned small business located in Somerset County, New Jersey providing in-home laboratory services throughout Central New Jersey with a focus on Somerset and Morris Counties.",
  "image": [
    "https://static.wixstatic.com/media/86cebe_0fb19553bfc74240869bd4d5a6dc5327~mv2.png/v1/crop/x_788,y_1396,w_4212,h_2753/fill/w_264,h_172,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/86cebe_0fb19553bfc74240869bd4d5a6dc5327~mv2.png",
    "https://static.wixstatic.com/media/50b679_cb4f35c1b5b147a7b5f9074978c0555c~mv2.jpg/v1/fill/w_600,h_399,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/7-ways-to-make-patients-more-comfortable-during-blood-draws.jpg",
    "https://static.wixstatic.com/media/11062b_3f5d8adc826d45fba91e9fd8cab8ff42~mv2.jpg/v1/fill/w_544,h_362,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Preparation%20for%20Blood%20Test.jpg",
    "https://static.wixstatic.com/media/11062b_3c6b9046372d46fb8c1c78276e46f5e2~mv2.jpg/v1/fill/w_544,h_362,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Organizing%20Test%20Tubes.jpg",
    "https://static.wixstatic.com/media/11062b_7c98d1fba4c5448aaa39dc46cf003b2a~mv2.jpg/v1/fill/w_544,h_362,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Microscope.jpg",
    "https://static.wixstatic.com/media/59b6dd9b01ce405fba532d32f45952bf.jpg/v1/fill/w_544,h_362,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Blood%20Samples.jpg",
    "https://static.wixstatic.com/media/11062b_beca6806b91540369d403efccf4ab3a0~mv2.jpg/v1/fill/w_511,h_356,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Water%20Samples.jpg",
    "https://static.wixstatic.com/media/86cebe_0fb19553bfc74240869bd4d5a6dc5327%7Emv2.png/v1/fit/w_2500,h_1330,al_c/86cebe_0fb19553bfc74240869bd4d5a6dc5327%7Emv2.png"
  ],
  "email": "mailto:mobilelabsone@gmail.com",
  "telephone": "+1-908-206-4062",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "41 Concord Ln.",
    "addressLocality": "Basking Ridge",
    "addressRegion": "NJ",
    "postalCode": "07920",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Somerset County, New Jersey"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Morris County, New Jersey"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Central New Jersey"
    }
  ],
  "sameAs": [],
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Somerset County",
      "addressRegion": "NJ",
      "addressCountry": "US"
    }
  },
  "serviceArea": [
    {
      "@type": "AdministrativeArea",
      "name": "Somerset County, New Jersey"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Morris County, New Jersey"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Central New Jersey"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 60,
        "priceCurrency": "USD",
        "name": "Flat service fee"
      },
      "description": "Flat rate service fee which includes the visit to your home, collecting the samples, processing the samples, completing necessary paperwork/data entry and packaging and delivering samples to the appropriate lab. This fee is due at time of service and cannot be billed to your insurance company."
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "In Home Laboratory Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTest",
          "name": "In Home Lab Service",
          "description": "In-home laboratory specimen collection at your convenience, including completion of paperwork and delivery of samples to partner laboratories."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTest",
          "name": "Blood, Urine and Sputum Collection",
          "description": "Collection of blood, urine and sputum samples required for laboratory testing, with transport to local partner labs."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTest",
          "name": "DNA Genetic Testing",
          "description": "DNA genetic testing performed via swab collection and processed through specialty laboratories."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTest",
          "name": "COVID-19 Testing",
          "description": "COVID-19 testing performed via swab collection with samples sent to partner laboratories."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTest",
          "name": "Specialty Kit Testing",
          "description": "Collection, processing, packaging and shipping of specialty kit tests to appropriate specialty laboratories."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
