#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { SAHU_CONFIG, SAHU_DEPARTMENTS, SAHU_PRODUCTS } = require("../data/catalogue.js");

const ROOT = path.resolve(__dirname, "..");
const SITE_URL = SAHU_CONFIG.siteUrl; // https://sahuhardwareco.github.io/website
const TODAY = "2026-12-23";

const ICONS = {
  paint: '<path d="M19 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"/><path d="M10 11v4a2 2 0 0 0 2 2h0v4"/>',
  drop: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  trowel: '<path d="M3 21h18"/><path d="M6 17h12l-2-8H8z"/><path d="M12 9V4"/>',
  pipe: '<path d="M3 9h7v4a2 2 0 0 0 2 2h9"/><path d="M3 13h4a5 5 0 0 0 5 5h9"/>',
  tap: '<path d="M6 12h10a4 4 0 0 1 4 4v2"/><path d="M11 12V7"/><path d="M8 7h6"/><path d="M6 12H4v3h2"/>',
  screw: '<path d="M8 4h8l-2 3v11l-2 3-2-3V7z"/><path d="M9 11l6-1"/><path d="M9 15l6-1"/>',
  sealant: '<path d="M9 3h6l1 4H8z"/><path d="M8 7h8v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  lock: '<rect width="14" height="10" x="5" y="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  bricks: '<rect width="18" height="14" x="3" y="5" rx="1"/><path d="M3 12h18"/><path d="M12 5v7"/><path d="M8 12v7"/><path d="M16 12v7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function waUrl(itemName) {
  const msg =
    "Hello Sahu Hardware & Co., please share price and availability for: " +
    itemName +
    ".\n\nPlease Call me\nकॉल करें";
  return "https://wa.me/" + SAHU_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(msg);
}

function validateCatalogue() {
  const deptIds = new Set();
  const deptSlugs = new Set();
  for (const d of SAHU_DEPARTMENTS) {
    if (!d.id || !d.slug || !d.name_en || !d.seoTitle || !d.seoDescription) {
      throw new Error("Department missing required fields: " + JSON.stringify(d));
    }
    if (deptIds.has(d.id)) throw new Error("Duplicate department id: " + d.id);
    if (deptSlugs.has(d.slug)) throw new Error("Duplicate department slug: " + d.slug);
    deptIds.add(d.id);
    deptSlugs.add(d.slug);
  }

  const prodIds = new Set();
  const prodSlugs = new Set();
  for (const p of SAHU_PRODUCTS) {
    if (!p.id || !p.slug || !p.name_en || !deptIds.has(p.dept)) {
      throw new Error("Invalid product record: " + JSON.stringify(p));
    }
    if (prodIds.has(p.id)) throw new Error("Duplicate product id: " + p.id);
    if (prodSlugs.has(p.slug)) throw new Error("Duplicate product slug: " + p.slug);
    prodIds.add(p.id);
    prodSlugs.add(p.slug);
    if (p.hasPage && (!p.seoTitle || !p.seoDescription || !p.description_en)) {
      throw new Error("Product page missing SEO/description: " + p.id);
    }
  }
}

function renderDeptCard(d, prefix) {
  const searchStr = [d.name_en, d.name_hi, d.desc_en, d.desc_hi, d.items_en.join(" "), d.items_hi.join(" "), d.brands.join(" "), d.keywords].join(" ").toLowerCase();
  const tagsHtml = d.items_en.map((t) => `<span class="dept-item-tag">${esc(t)}</span>`).join("");
  const catHref = `${prefix}categories/${d.slug}/`;
  return `          <article class="dept-card${d.priority ? " is-priority" : ""}" data-dept-id="${esc(d.id)}" data-group="${esc(d.group)}" data-search="${esc(searchStr)}">
            <div class="dept-top">
              <div class="dept-icon-box" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[d.icon] || ICONS.wrench}</svg></div>
              <span class="dept-badge">${esc(d.badge_en)}</span>
            </div>
            <div>
              <h3><a href="${esc(catHref)}" class="card-title-link">${esc(d.name_en)}</a></h3>
              <p class="dept-desc">${esc(d.desc_en)}</p>
              <div class="dept-items">${tagsHtml}</div>
            </div>
            <div class="dept-brands">${esc(d.brands.join(" · "))}</div>
            <div class="dept-actions">
              <a href="${esc(waUrl(d.name_en))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" data-wa-btn>Ask on WhatsApp</a>
              <a href="${esc(catHref)}" class="btn btn-outline-dark" data-view-dept>Explore</a>
            </div>
          </article>`;
}

function renderProductCard(p, deptById, prefix) {
  const d = deptById.get(p.dept);
  const searchStr = [p.brand, p.name_en, p.name_hi, p.use_en, p.use_hi, p.keywords].join(" ").toLowerCase();
  const detailHref = p.hasPage ? `${prefix}products/${p.slug}/` : `${prefix}categories/${d.slug}/`;
  const detailLabel = p.hasPage ? "View Details" : "View Department";
  return `          <article class="product-card" data-product-id="${esc(p.id)}" data-group="${esc(p.group)}" data-brand="${esc(p.brand)}" data-search="${esc(searchStr)}">
            <div>
              <div class="product-brand">${esc(p.brand)}</div>
              <h3><a href="${esc(detailHref)}" class="card-title-link">${esc(p.name_en)}</a></h3>
              <p class="product-use">${esc(p.use_en)}</p>
              <p class="product-spec">${esc(p.spec_en)}</p>
            </div>
            <div class="product-actions">
              <a href="${esc(waUrl(p.name_en + " (" + p.brand + ")"))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" data-wa-btn>Ask on WhatsApp</a>
              <a href="${esc(detailHref)}" class="btn btn-outline-dark" data-detail-link>${detailLabel}</a>
            </div>
          </article>`;
}

function sharedShell({ title, description, canonical, jsonLdScripts, bodyHtml, prefix }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="Sahu Hardware &amp; Co.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="Fd99RfZxGLO5XOZ7tCGGXK3OvWeOwhi5mCTY2Ot6q5o">
  <meta name="msvalidate.01" content="347861AFB47BA3460F5B8528D38DB35E">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="sitemap" type="application/xml" title="Sitemap" href="${prefix}sitemap.xml">
  <link rel="alternate" type="text/markdown" href="${prefix}llms.txt" title="LLMs.txt">
  <meta name="geo.region" content="IN-BR">
  <meta name="geo.placename" content="Kadamkuan, Patna, Bihar">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sahu Hardware &amp; Co.">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${SITE_URL}/assets/og-image.jpg">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/og-image.jpg">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/logo-icon.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="${prefix}assets/icon-192.png">
  <meta name="theme-color" content="#0D1B2A">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}styles.css">
${jsonLdScripts}
</head>
<body>
  <a class="skip-link" href="#main-content" data-i18n="skip_link">Skip to main content</a>

  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a href="${prefix}index.html" class="brand-lockup" aria-label="Sahu Hardware & Co. Home">
        <img src="${prefix}assets/logo-icon.svg" alt="Sahu Hardware & Co. emblem" class="brand-mark" width="38" height="38">
        <div class="brand-text">
          <span class="brand-name" data-i18n="brand_name">SAHU HARDWARE &amp; CO.</span>
          <span class="brand-sub" data-i18n="brand_sub">ESTD. 1935 · Kadamkuan, Patna</span>
        </div>
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="${prefix}index.html" data-i18n="nav_home">Home</a>
        <a href="${prefix}index.html#products" data-i18n="nav_products">Products</a>
        <a href="${prefix}index.html#brands" data-i18n="nav_brands">Brands</a>
        <a href="${prefix}index.html#bulk" data-i18n="nav_bulk">Bulk Order</a>
        <a href="${prefix}index.html#contact" data-i18n="nav_contact">Visit Us</a>
      </nav>

      <div class="header-actions">
        <div class="lang-toggle" role="group" aria-label="Language switch">
          <button type="button" class="lang-btn is-active" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" class="lang-btn" data-lang="hi" aria-pressed="false">हिन्दी</button>
        </div>
        <a href="tel:+918340652336" class="btn btn-primary btn-sm header-call-btn">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span data-i18n="nav_call">Call</span>
        </a>
      </div>
    </div>
  </header>

  <main id="main-content">
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <img src="${prefix}assets/logo-horizontal.webp" alt="Sahu Hardware & Co. Paints, Hardware, Building Materials" class="footer-logo" width="220" height="78">
        <p data-i18n="footer_desc">SAHU HARDWARE &amp; CO. (साहू हार्डवेयर &amp; क.), ESTD. 1935. Kadamkuan, Patna, Bihar 800003.</p>
      </div>
      <div class="footer-col">
        <h3 data-i18n="footer_cats">Key Departments</h3>
        <ul>
          <li><a href="${prefix}categories/paints/">Paints &amp; Painting Supplies</a></li>
          <li><a href="${prefix}categories/waterproofing/">Waterproofing &amp; Chemicals</a></li>
          <li><a href="${prefix}categories/plumbing/">Plumbing &amp; Pipe Fittings</a></li>
          <li><a href="${prefix}categories/sanitaryware/">Bathroom &amp; Sanitaryware</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 data-i18n="footer_contact">Contact</h3>
        <ul>
          <li><a href="tel:+918340652336">+91 8340652336</a></li>
          <li>GSTIN: 10AIMPK4019M1ZB</li>
          <li data-i18n="footer_hours">9:00 AM - 9:00 PM</li>
          <li data-i18n="footer_delivery">On-site delivery on enquiry</li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p class="copyright" data-i18n="footer_copy">&copy; 2026 Sahu Hardware &amp; Co., Patna. All rights reserved.</p>
      <a href="https://karanveersingh05.github.io/links.to.me/" target="_blank" rel="noopener noreferrer" class="dev-credit-btn" aria-label="Developer portfolio link">Developer</a>
    </div>
  </footer>

  <nav class="mobile-dock" aria-label="Mobile quick actions">
    <a href="${prefix}index.html" class="dock-item" data-dock="home">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span data-i18n="dock_home">Home</span>
    </a>
    <a href="${prefix}index.html#products" class="dock-item is-active" data-dock="products">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      <span data-i18n="dock_products">Products</span>
    </a>
    <a href="${prefix}index.html#search-box" class="dock-item" data-dock="search">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <span data-i18n="dock_search">Search</span>
    </a>
    <a href="${esc(waUrl(title))}" target="_blank" rel="noopener noreferrer" class="dock-item dock-wa">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      <span>WhatsApp</span>
    </a>
    <a href="tel:+918340652336" class="dock-item dock-call">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      <span data-i18n="dock_call">Call</span>
    </a>
  </nav>

  <script src="${prefix}data/catalogue.js"></script>
  <script src="${prefix}app.js"></script>
</body>
</html>
`;
}

function generateCategoryPage(d, deptById) {
  const prefix = "../../";
  const canonical = `${SITE_URL}/categories/${d.slug}/`;
  const matchingProducts = SAHU_PRODUCTS.filter((p) => p.dept === d.id);
  const relatedDepts = SAHU_DEPARTMENTS.filter((other) => other.id !== d.id && other.group === d.group).slice(0, 3);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: d.name_en, item: canonical }
    ]
  };
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: d.name_en,
    description: d.seoDescription,
    url: canonical
  };

  const jsonLdScripts = `  <script type="application/ld+json">\n${JSON.stringify(breadcrumbLd, null, 2)}\n  </script>\n  <script type="application/ld+json">\n${JSON.stringify(collectionLd, null, 2)}\n  </script>`;

  const productsSection = matchingProducts.length
    ? `<section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Available in This Department</span>
          <h2>Products &amp; Material Ranges</h2>
        </div>
        <div class="products-grid">
${matchingProducts.map((p) => renderProductCard(p, deptById, prefix)).join("\n")}
        </div>
      </div>
    </section>`
    : "";

  const relatedLinks = relatedDepts
    .map((r) => `<a href="${prefix}categories/${r.slug}/" class="brand-chip">${esc(r.name_en)}</a>`)
    .join("");

  const bodyHtml = `    <section class="subpage-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${prefix}index.html">Home</a>
          <span aria-hidden="true">/</span>
          <span>${esc(d.name_en)}</span>
        </nav>
        <div class="hero-badges-row">
          <span class="heritage-pill">${esc(d.badge_en)}</span>
          <span class="gstin-pill">GSTIN: ${SAHU_CONFIG.gstin}</span>
        </div>
        <h1>${esc(d.name_en)}</h1>
        <p class="subpage-hi">${esc(d.name_hi)}</p>
        <p class="hero-lead">${esc(d.intro_en)}</p>
        <div class="hero-cta-group">
          <a href="${esc(waUrl(d.name_en))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg" data-i18n="sub_enquire_wa">Enquire on WhatsApp</a>
          <a href="${SAHU_CONFIG.phoneHref}" class="btn btn-outline-light btn-lg" data-i18n="hero_cta_call">Call ${SAHU_CONFIG.phoneDisplay}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container detail-grid">
        <article class="detail-box">
          <h2 data-i18n="sub_items_h2">Items &amp; Materials Covered</h2>
          <ul class="detail-list">
            ${d.items_en.map((item) => `<li>${esc(item)}</li>`).join("\n            ")}
          </ul>
          <p class="detail-note">Brands / Availability: <strong>${esc(d.brands.join(" · "))}</strong></p>
        </article>

        <article class="detail-box">
          <h2 data-i18n="sub_apps_h2">Common Applications</h2>
          <ul class="detail-list">
            ${d.applications_en.map((app) => `<li>${esc(app)}</li>`).join("\n            ")}
          </ul>
          <p class="detail-note">On-site delivery available on enquiry for contractor and local home orders in Patna.</p>
        </article>
      </div>
    </section>

    ${productsSection}

    <section class="section">
      <div class="container">
        <div class="contact-panel">
          <h2 data-i18n="sub_order_h2">Order or Confirm Availability</h2>
          <p class="section-sub">Visit Sahu Hardware &amp; Co., Main Road, Kadamkuan, Patna, Bihar 800003 (9:00 AM - 9:00 PM) or call/WhatsApp +91 ${SAHU_CONFIG.phoneDisplay} to confirm sizes, brands, and rates.</p>
          ${relatedLinks ? `<div class="brand-strip" style="margin-top:16px">${relatedLinks}</div>` : ""}
        </div>
      </div>
    </section>`;

  return sharedShell({
    title: d.seoTitle,
    description: d.seoDescription,
    canonical,
    jsonLdScripts,
    bodyHtml,
    prefix
  });
}

function generateProductPage(p, deptById) {
  const prefix = "../../";
  const d = deptById.get(p.dept);
  const canonical = `${SITE_URL}/products/${p.slug}/`;
  const related = (p.related_products || [])
    .map((id) => SAHU_PRODUCTS.find((x) => x.id === id))
    .filter(Boolean);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: d.name_en, item: `${SITE_URL}/categories/${d.slug}/` },
      { "@type": "ListItem", position: 3, name: p.name_en, item: canonical }
    ]
  };
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name_en,
    brand: { "@type": "Brand", name: p.brand },
    category: d.name_en,
    description: p.description_en,
    image: [`${SITE_URL}/assets/og-image.jpg`],
    url: canonical
  };

  const jsonLdScripts = `  <script type="application/ld+json">\n${JSON.stringify(breadcrumbLd, null, 2)}\n  </script>\n  <script type="application/ld+json">\n${JSON.stringify(productLd, null, 2)}\n  </script>`;

  const relatedSection = related.length
    ? `<section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker" data-i18n="sub_related_kicker">Related Items</span>
          <h2 data-i18n="sub_related_h2">Also Available on Enquiry</h2>
        </div>
        <div class="products-grid">
${related.map((rp) => renderProductCard(rp, deptById, prefix)).join("\n")}
        </div>
      </div>
    </section>`
    : "";

  const bodyHtml = `    <section class="subpage-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${prefix}index.html">Home</a>
          <span aria-hidden="true">/</span>
          <a href="${prefix}categories/${d.slug}/">${esc(d.name_en)}</a>
          <span aria-hidden="true">/</span>
          <span>${esc(p.name_en)}</span>
        </nav>
        <div class="hero-badges-row">
          <span class="heritage-pill">${esc(p.brand)}</span>
          <span class="gstin-pill">GSTIN: ${SAHU_CONFIG.gstin}</span>
        </div>
        <h1>${esc(p.name_en)}</h1>
        <p class="subpage-hi">${esc(p.name_hi)}</p>
        <p class="hero-lead">${esc(p.description_en)}</p>
        <div class="hero-cta-group">
          <a href="${esc(waUrl(p.name_en + " (" + p.brand + ")"))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg" data-i18n="ask_price">Ask on WhatsApp</a>
          <a href="${SAHU_CONFIG.phoneHref}" class="btn btn-outline-light btn-lg" data-i18n="hero_cta_call">Call ${SAHU_CONFIG.phoneDisplay}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container detail-grid">
        <article class="detail-box">
          <h2 data-i18n="sub_details_h2">Product Details</h2>
          <dl class="contact-details">
            <div class="detail-row"><dt>Brand / Range</dt><dd>${esc(p.brand)}</dd></div>
            <div class="detail-row"><dt>Department</dt><dd><a href="${prefix}categories/${d.slug}/">${esc(d.name_en)}</a></dd></div>
            <div class="detail-row"><dt>Pack Sizes &amp; Variants</dt><dd>${esc(p.spec_en)}</dd></div>
            <div class="detail-row"><dt>Delivery</dt><dd>On-site delivery available on enquiry for contractor and local home orders</dd></div>
          </dl>
        </article>

        <article class="detail-box">
          <h2 data-i18n="sub_where_h2">Where It Is Used</h2>
          <ul class="detail-list">
            ${(p.applications_en || [p.use_en]).map((a) => `<li>${esc(a)}</li>`).join("\n            ")}
          </ul>
          <p class="detail-note">Actual suitability and specifications should follow the manufacturer's instructions. Contact Sahu Hardware &amp; Co., Kadamkuan, Patna (9:00 AM - 9:00 PM) to confirm stock.</p>
        </article>
      </div>
    </section>

    ${relatedSection}`;

  return sharedShell({
    title: p.seoTitle,
    description: p.seoDescription,
    canonical,
    jsonLdScripts,
    bodyHtml,
    prefix
  });
}

function main() {
  validateCatalogue();
  const deptById = new Map(SAHU_DEPARTMENTS.map((d) => [d.id, d]));

  // 1. Update index.html between marker comments
  const indexPath = path.join(ROOT, "index.html");
  let indexHtml = fs.readFileSync(indexPath, "utf8");
  const deptsBlock = `<!-- GENERATED:DEPARTMENTS:START -->\n${SAHU_DEPARTMENTS.map((d) => renderDeptCard(d, "")).join("\n")}\n        <!-- GENERATED:DEPARTMENTS:END -->`;
  const prodsBlock = `<!-- GENERATED:PRODUCTS:START -->\n${SAHU_PRODUCTS.map((p) => renderProductCard(p, deptById, "")).join("\n")}\n        <!-- GENERATED:PRODUCTS:END -->`;

  indexHtml = indexHtml.replace(
    /<!-- GENERATED:DEPARTMENTS:START -->[\s\S]*?<!-- GENERATED:DEPARTMENTS:END -->/,
    deptsBlock
  );
  indexHtml = indexHtml.replace(
    /<!-- GENERATED:PRODUCTS:START -->[\s\S]*?<!-- GENERATED:PRODUCTS:END -->/,
    prodsBlock
  );
  fs.writeFileSync(indexPath, indexHtml, "utf8");

  // 2. Generate category pages
  const urls = [{ loc: `${SITE_URL}/`, changefreq: "weekly", priority: "1.0" }];
  for (const d of SAHU_DEPARTMENTS) {
    const dir = path.join(ROOT, "categories", d.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), generateCategoryPage(d, deptById), "utf8");
    urls.push({ loc: `${SITE_URL}/categories/${d.slug}/`, changefreq: "weekly", priority: "0.9" });
  }

  // 3. Generate product pages (for hasPage: true records)
  let productPageCount = 0;
  for (const p of SAHU_PRODUCTS) {
    if (!p.hasPage) continue;
    const dir = path.join(ROOT, "products", p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), generateProductPage(p, deptById), "utf8");
    urls.push({ loc: `${SITE_URL}/products/${p.slug}/`, changefreq: "weekly", priority: "0.8" });
    productPageCount++;
  }

  // 4. Generate sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

  console.log(
    JSON.stringify(
      {
        status: "ok",
        departmentsPrerendered: SAHU_DEPARTMENTS.length,
        productsPrerendered: SAHU_PRODUCTS.length,
        categoryPagesGenerated: SAHU_DEPARTMENTS.length,
        productPagesGenerated: productPageCount,
        sitemapUrls: urls.length
      },
      null,
      2
    )
  );
}

main();
