#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { SAHU_CONFIG, SAHU_AWARDS, SAHU_BRANDS, SAHU_DEPARTMENTS, SAHU_PRODUCTS, SAHU_SHOP_PHOTOS } = require("../data/catalogue.js");

const ROOT = path.resolve(__dirname, "..");
const SITE_URL = SAHU_CONFIG.siteUrl;
const TODAY = new Date().toISOString().slice(0, 10);

const ICONS = {
  paint: '<path d="M19 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z"/><path d="M10 11v4a2 2 0 0 0 2 2h0v4"/>',
  brush: '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
  trowel: '<path d="M3 21h18"/><path d="M6 17h12l-2-8H8z"/><path d="M12 9V4"/>',
  drop: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  sealant: '<path d="M9 3h6l1 4H8z"/><path d="M8 7h8v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
  spray: '<path d="M10 4h4v3h-4z"/><rect x="7" y="7" width="10" height="14" rx="2"/><path d="M17 5h3M17 3l3-1M17 7l3 1"/>',
  roller: '<rect x="3" y="4" width="14" height="6" rx="1"/><path d="M17 7h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7v7"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>'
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

const BRAND_SVGS = {
  "Asian Paints": '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 26c0-6.5 4.8-11 10.5-11 4.2 0 7.5 2.4 7.5 6.4 0 3.7-2.8 6.6-6.6 6.6-3.2 0-5.4-2-5.4-4.7 0-2.5 2-4.3 4.5-4.3 2 0 3.5 1.3 3.5 3.1" fill="none" stroke="#B8293D" stroke-width="3.6" stroke-linecap="round"/><circle cx="20.5" cy="10.5" r="2.6" fill="#F59E0B"/></svg>',
  "Berger Paints": '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 25c5-9 13-14 25-13-4 4-8 7-13 9 5-1 10 0 14 2-7 3-16 4-26 2z" fill="#155799"/><path d="M9 28c6 1 13 0 21-2" stroke="#E85D04" stroke-width="2.8" stroke-linecap="round"/></svg>',
  "JSW Dulux": '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 16c6-6 15-7 25-3-7 0-14 3-19 8 6-2 13-2 20 1-8 3-18 4-26-6z" fill="#003B73"/><path d="M8 14c7-5 15-5 24-1" fill="none" stroke="#D32F2F" stroke-width="2.6" stroke-linecap="round"/></svg>',
  "Birla Opus": '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="14" cy="14" r="5.5" fill="#16A34A"/><circle cx="26" cy="14" r="5.5" fill="#EAB308"/><circle cx="14" cy="26" r="5.5" fill="#7C3AED"/><circle cx="26" cy="26" r="5.5" fill="#EA580C"/></svg>',
  "Kansai Nerolac": '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="9" width="26" height="22" rx="5" fill="#C62828"/><path d="M12 24c4-6 11-9 16-8-4 2-7 5-9 8" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/></svg>',
  "Dr. Fixit": '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6c5 6.8 9 11.4 9 16.2a9 9 0 1 1-18 0C11 17.4 15 12.8 20 6z" fill="#E65100"/><path d="M16 23a4 4 0 0 0 4 4" fill="none" stroke="#FFF3E0" stroke-width="2.4" stroke-linecap="round"/></svg>',
  "Birla White": '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="#1B4332"/><path d="M20 10l2.4 7.2 7.6.1-6.1 4.5 2.3 7.2L20 24.6 13.8 29l2.3-7.2-6.1-4.5 7.6-.1z" fill="#FDE68A"/></svg>',
  "JK Cement Putty": '<svg viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,6 33,14 33,28 20,34 7,28 7,14" fill="#283593"/><path d="M13 21h14M20 13v14" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/></svg>',
  "Fevicol & Araldite": '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 28c0-6 4-11 9-15 4 4 7 9 7 15a8 8 0 0 1-16 0z" fill="#0277BD"/><circle cx="20" cy="25" r="3" fill="#FFFFFF"/></svg>',
  "Sika": '<svg viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,7 34,31 6,31" fill="#FACC15" stroke="#B71C1C" stroke-width="2.5"/></svg>',
  "CUMI & 3M": '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="10" width="26" height="20" rx="4" fill="#AD1457"/><circle cx="15" cy="20" r="4" fill="#FFFFFF"/><circle cx="25" cy="20" r="4" fill="#FDE047"/></svg>'
};

function renderAwardCard(a) {
  const verifyHtml = a.verifyUrl
    ? `<a href="${esc(a.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="award-verify-link">Verify on Asian Paints &rarr;</a>`
    : "";
  return `          <article class="award-card" data-award-id="${esc(a.id)}">
            <div class="award-thumb-wrap">
              <img src="${esc(a.image)}" alt="${esc(a.title_en)}" class="award-thumb" width="160" height="96" loading="lazy">
            </div>
            <div class="award-body">
              <div class="award-meta">
                <span>${esc(a.issuer)}</span>
                <span>${esc(a.year)}</span>
              </div>
              <h3>${esc(a.title_en)}</h3>
              <p class="award-desc">${esc(a.desc_en)}</p>
              ${verifyHtml}
            </div>
          </article>`;
}

function renderBrandCard(b) {
  const svg = BRAND_SVGS[b.name];
  const markHtml = svg ? `<span class="brand-mark-svg">${svg}</span>` : "";
  return `          <button type="button" class="brand-visual-card${b.verified ? " is-verified" : ""}" data-brand-name="${esc(b.name)}" data-filter-brand="${esc(b.filterKey)}">
            ${markHtml}
            <span class="brand-visual-info">
              <strong>${esc(b.name)}</strong>
              <span>${esc(b.tag_en)}</span>
            </span>
          </button>`;
}

function renderShopPhotoCard(ph) {
  return `          <article class="shop-photo-card">
            <img src="${esc(ph.file)}" alt="${esc(ph.title)}" class="shop-photo-img" width="215" height="136" loading="lazy">
            <h3>${esc(ph.title)}</h3>
            <p>${esc(ph.desc)}</p>
          </article>`;
}

function renderDeptCard(d, prefix) {
  const searchStr = [d.name_en, d.name_hi, d.desc_en, d.desc_hi, d.items_en.join(" "), d.items_hi.join(" "), d.brands.join(" "), d.keywords].join(" ").toLowerCase();
  const tagsHtml = d.items_en.map((t) => `<span class="dept-item-tag">${esc(t)}</span>`).join("");
  const catHref = `${prefix}categories/${d.slug}/`;
  return `          <article class="dept-card${d.priority ? " is-priority" : ""}" data-dept-id="${esc(d.id)}" data-group="${esc(d.group)}" data-search="${esc(searchStr)}">
            <div class="dept-top">
              <div class="dept-icon-box" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[d.icon] || ICONS.paint}</svg></div>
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
      <a href="${prefix}" class="brand-lockup" aria-label="Sahu Hardware & Co. Home">
        <img src="${prefix}assets/logo-icon.svg" alt="Sahu Hardware & Co. icon" class="brand-mark" width="38" height="38">
        <span class="header-scroll-brand is-visible-subpage" data-i18n="brand_name">SAHU HARDWARE &amp; CO.</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="${prefix}" data-i18n="nav_home">Home</a>
        <a href="${prefix}#awards" data-i18n="nav_awards">Awards</a>
        <a href="${prefix}#products" data-i18n="nav_products">Paints</a>
        <a href="${prefix}#brands" data-i18n="nav_brands">Brands</a>
        <a href="${prefix}#contact" data-i18n="nav_contact">Visit Us</a>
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
        <img src="${prefix}assets/logo-horizontal.webp" alt="SAHU HARDWARE & CO. Paints & Coatings" class="footer-logo" width="220" height="78">
        <p data-i18n="footer_desc">SAHU HARDWARE &amp; CO. (साहू हार्डवेयर &amp; क.), ESTD. 1935. Specialist Paint Shop opposite Bihar Hindi Sahitya Sammelan, Kadamkuan, Patna 800003.</p>
      </div>
      <div class="footer-col">
        <h3 data-i18n="footer_cats">Paint Departments</h3>
        <ul>
          <li><a href="${prefix}categories/wall-paints/">Interior &amp; Exterior Wall Paints</a></li>
          <li><a href="${prefix}categories/enamels-primers/">Enamels, Primers &amp; Wood Finishes</a></li>
          <li><a href="${prefix}categories/wall-putty/">Wall Putty &amp; White Cement</a></li>
          <li><a href="${prefix}categories/waterproofing/">Waterproofing Products</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 data-i18n="footer_contact">Contact &amp; Profiles</h3>
        <ul>
          <li>Sahu Hardware &amp; Co., Opposite Bihar Hindi Sahitya Sammelan, Main Road, Kadamkuan, Patna 800003</li>
          <li><a href="tel:+918340652336">+91 8340652336</a></li>
          <li>Mon-Sat 9:00 AM - 9:00 PM, Sun 9:00 AM - 7:00 PM</li>
          <li>GSTIN: 10AIMPK4019M1ZB</li>
          <li>
            <a href="${SAHU_CONFIG.facebookUrl}" target="_blank" rel="noopener noreferrer" class="social-link-row">
              <svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              <span>Facebook: Sahu Hardware &amp; Co.</span>
            </a>
          </li>
          <li>
            <a href="${SAHU_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="social-link-row">
              <svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              <span>LinkedIn: Sahu Hardware &amp; Co.</span>
            </a>
          </li>
          <li><a href="${SAHU_CONFIG.justdialUrl}" target="_blank" rel="noopener noreferrer">Justdial Store Profile</a></li>
          <li><a href="${SAHU_CONFIG.housegyanUrl}" target="_blank" rel="noopener noreferrer" class="subtle-dir-link">Listed on HouseGyan</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p class="copyright" data-i18n="footer_copy">&copy; 2026 Sahu Hardware &amp; Co., Patna. All rights reserved.</p>
      <a href="https://karanveersingh05.github.io/links.to.me/" target="_blank" rel="noopener noreferrer" class="dev-credit-btn" aria-label="Developer portfolio link">Developer</a>
    </div>
  </footer>

  <nav class="mobile-dock" aria-label="Mobile quick actions">
    <a href="${prefix}" class="dock-item" data-dock="home">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span data-i18n="dock_home">Home</span>
    </a>
    <a href="${prefix}#products" class="dock-item is-active" data-dock="products">
      <svg class="dock-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      <span data-i18n="dock_products">Paints</span>
    </a>
    <a href="${prefix}#search-box" class="dock-item" data-dock="search">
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
  const relatedDepts = SAHU_DEPARTMENTS.filter((other) => other.id !== d.id).slice(0, 4);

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
          <h2>Paint Ranges &amp; Products</h2>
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
          <a href="${prefix}">Home</a>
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
          <p class="detail-note">Brands: <strong>${esc(d.brands.join(" · "))}</strong></p>
        </article>

        <article class="detail-box">
          <h2 data-i18n="sub_apps_h2">Common Applications</h2>
          <ul class="detail-list">
            ${d.applications_en.map((app) => `<li>${esc(app)}</li>`).join("\n            ")}
          </ul>
          <p class="detail-note">Confirm shade availability, pack sizes, and current rates directly with SAHU HARDWARE &amp; CO., Kadamkuan.</p>
        </article>
      </div>
    </section>

    ${productsSection}

    <section class="section">
      <div class="container">
        <div class="contact-panel">
          <h2 data-i18n="sub_order_h2">Order or Confirm Availability</h2>
          <p class="section-sub">Visit Sahu Hardware &amp; Co., Opposite Bihar Hindi Sahitya Sammelan, Main Road, Kadamkuan, Patna 800003 (Mon-Sat 9:00 AM - 9:00 PM, Sun 9:00 AM - 7:00 PM) or call/WhatsApp +91 ${SAHU_CONFIG.phoneDisplay}.</p>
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
    url: canonical,
    seller: { "@id": `${SITE_URL}/#business` }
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
          <a href="${prefix}">Home</a>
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
            <div class="detail-row"><dt>Store</dt><dd>SAHU HARDWARE &amp; CO. (ESTD. 1935), Kadamkuan, Patna</dd></div>
          </dl>
        </article>

        <article class="detail-box">
          <h2 data-i18n="sub_where_h2">Where It Is Used</h2>
          <ul class="detail-list">
            ${(p.applications_en || [p.use_en]).map((a) => `<li>${esc(a)}</li>`).join("\n            ")}
          </ul>
          <p class="detail-note">Actual suitability and specifications should follow the manufacturer's instructions. Contact Sahu Hardware &amp; Co. (Mon-Sat 9:00 AM - 9:00 PM, Sun 9:00 AM - 7:00 PM) to confirm shade and stock.</p>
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

  const indexPath = path.join(ROOT, "index.html");
  let indexHtml = fs.readFileSync(indexPath, "utf8");

  const awardsBlock = `<!-- GENERATED:AWARDS:START -->\n${SAHU_AWARDS.map(renderAwardCard).join("\n")}\n        <!-- GENERATED:AWARDS:END -->`;
  const brandsBlock = `<!-- GENERATED:BRANDS:START -->\n${SAHU_BRANDS.map(renderBrandCard).join("\n")}\n        <!-- GENERATED:BRANDS:END -->`;
  const deptsBlock = `<!-- GENERATED:DEPARTMENTS:START -->\n${SAHU_DEPARTMENTS.map((d) => renderDeptCard(d, "")).join("\n")}\n        <!-- GENERATED:DEPARTMENTS:END -->`;
  const prodsBlock = `<!-- GENERATED:PRODUCTS:START -->\n${SAHU_PRODUCTS.map((p) => renderProductCard(p, deptById, "")).join("\n")}\n        <!-- GENERATED:PRODUCTS:END -->`;
  const shopBlock = `<!-- GENERATED:SHOP_PHOTOS:START -->\n${SAHU_SHOP_PHOTOS.map(renderShopPhotoCard).join("\n")}\n        <!-- GENERATED:SHOP_PHOTOS:END -->`;

  indexHtml = indexHtml.replace(/<!-- GENERATED:AWARDS:START -->[\s\S]*?<!-- GENERATED:AWARDS:END -->/, awardsBlock);
  indexHtml = indexHtml.replace(/<!-- GENERATED:BRANDS:START -->[\s\S]*?<!-- GENERATED:BRANDS:END -->/, brandsBlock);
  indexHtml = indexHtml.replace(/<!-- GENERATED:DEPARTMENTS:START -->[\s\S]*?<!-- GENERATED:DEPARTMENTS:END -->/, deptsBlock);
  indexHtml = indexHtml.replace(/<!-- GENERATED:PRODUCTS:START -->[\s\S]*?<!-- GENERATED:PRODUCTS:END -->/, prodsBlock);
  indexHtml = indexHtml.replace(/<!-- GENERATED:SHOP_PHOTOS:START -->[\s\S]*?<!-- GENERATED:SHOP_PHOTOS:END -->/, shopBlock);
  fs.writeFileSync(indexPath, indexHtml, "utf8");

  const urls = [{ loc: `${SITE_URL}/`, changefreq: "weekly", priority: "1.0" }];
  for (const d of SAHU_DEPARTMENTS) {
    const dir = path.join(ROOT, "categories", d.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), generateCategoryPage(d, deptById), "utf8");
    urls.push({ loc: `${SITE_URL}/categories/${d.slug}/`, changefreq: "weekly", priority: "0.9" });
  }

  let productPageCount = 0;
  for (const p of SAHU_PRODUCTS) {
    if (!p.hasPage) continue;
    const dir = path.join(ROOT, "products", p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), generateProductPage(p, deptById), "utf8");
    urls.push({ loc: `${SITE_URL}/products/${p.slug}/`, changefreq: "weekly", priority: "0.8" });
    productPageCount++;
  }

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
        awardsPrerendered: SAHU_AWARDS.length,
        brandsPrerendered: SAHU_BRANDS.length,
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
