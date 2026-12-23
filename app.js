/* ==========================================================================
   SAHU HARDWARE & CO - Progressive Enhancement, Bilingual i18n & Filters
   Enhances pre-rendered static HTML cards without deleting SEO content.
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    en: {
      skip_link: "Skip to main content",
      brand_name: "SAHU HARDWARE & CO.",
      brand_sub: "ESTD. 1935 · Kadamkuan, Patna",
      nav_home: "Home",
      nav_products: "Products",
      nav_brands: "Brands",
      nav_bulk: "Bulk Order",
      nav_contact: "Visit Us",
      nav_call: "Call",
      hero_badge: "ESTD. 1935 · Kadamkuan, Patna, Bihar",
      hero_title: "Paints, Plumbing & Hardware for Every Project.",
      hero_lead:
        "From everyday home repairs to full contractor material lists, find paints, waterproofing, wall putty, plumbing pipes, and building hardware at Sahu Hardware & Co.",
      hero_cta_browse: "Browse Products",
      hero_cta_whatsapp: "WhatsApp Enquiry",
      hero_cta_call: "Call 8340652336",
      fact_1_title: "Paints & Plumbing Focus",
      fact_1_desc: "Berger, Dulux, Nerolac, Dr. Fixit & Pipes",
      fact_2_title: "On-Site Delivery on Enquiry",
      fact_2_desc: "Available for contractor & local home orders",
      crest_caption: "Main Road, Kadamkuan · 9:00 AM - 9:00 PM",
      cat_kicker: "Shop Departments",
      cat_title: "Find What You Need",
      cat_sub:
        "Painting and plumbing are our primary departments. Other hardware and building materials are also available on enquiry and bulk order.",
      search_label: "Search products, brands, or categories",
      search_placeholder: "Search e.g. Berger paint, putty, pipe, tap, screw...",
      filter_all: "All (12)",
      filter_painting: "Painting & Putty",
      filter_plumbing: "Plumbing & Sanitary",
      filter_hardware: "Fasteners & Tools",
      filter_electrical: "Electrical",
      filter_building: "Cement & Safety",
      empty_title: "Can't find it? Ask us on WhatsApp.",
      empty_sub: "Send us the item name or photo on WhatsApp and we will check availability for you.",
      empty_cta: "Ask on WhatsApp",
      brand_all: "All Brands",
      prod_kicker: "Key Brands & Everyday Items",
      prod_title: "Popular Products & Materials",
      prod_sub: "Tap any item to ask for today's rate, available pack sizes, or stock on WhatsApp.",
      bulk_kicker: "For Contractors, Builders & Painters",
      bulk_title: "Bulk & Site Material Enquiry",
      bulk_desc:
        "Need paints, plumbing fittings, fasteners, electrical items, or hardware in bulk? Write your material list below and send it directly to our store on WhatsApp.",
      bulk_pt1: "Small repair items and full project material lists welcome",
      bulk_pt2: "Other hardware departments arranged on bulk enquiry",
      bulk_pt3: "On-site delivery available on enquiry for contractor and local home orders",
      form_name: "Your Name *",
      form_name_ph: "e.g. Rajesh Kumar",
      form_phone: "Phone / WhatsApp Number *",
      form_phone_ph: "10-digit mobile number",
      form_company: "Company / Project (Optional)",
      form_company_ph: "e.g. Site / Contractor name",
      form_location: "Site Location (Optional)",
      form_location_ph: "e.g. Kadamkuan, Boring Road, Patna",
      form_items: "Required Materials & Quantities *",
      form_items_ph: "e.g. 40kg Birla White Putty - 10 bags, Berger WeatherCoat 20L - 4 buckets, 1 inch CPVC pipes...",
      form_submit_wa: "Send List on WhatsApp",
      about_kicker: "About Sahu Hardware & Co.",
      about_title: "Dependable Local Store Since 1935",
      trust_1_t: "Established in 1935",
      trust_1_d: "Serving Patna families, homeowners, and trade professionals from Kadamkuan for generations.",
      trust_2_t: "Paints & Plumbing Focus",
      trust_2_d: "Strong focus on wall paints, waterproofing, wall putty, and everyday plumbing & sanitary fittings.",
      trust_3_t: "On-Site Delivery on Enquiry",
      trust_3_d: "Local delivery arranged on enquiry for contractor site lists and local household orders.",
      trust_4_t: "Single Item to Bulk Lists",
      trust_4_d: "Whether you need one packet of screws or a complete site list, enquiry is quick and straightforward.",
      contact_kicker: "Visit or Contact",
      contact_title: "Sahu Hardware & Co., Kadamkuan",
      lbl_address: "Store Address",
      val_address: "Shop No., Sahu Hardware & Co., THAN. 137, Ward No. 38, Circle, Holding No. 1, Main Road, Kadamkuan, Patna, Bihar 800003",
      lbl_phone: "Phone & WhatsApp",
      lbl_hours: "Store Hours",
      val_hours: "9:00 AM - 9:00 PM (Call or WhatsApp to confirm before visiting)",
      lbl_delivery: "Delivery",
      val_delivery: "On-site delivery available on enquiry for contractor and local home orders",
      btn_call_store: "Call Store",
      btn_wa_store: "WhatsApp Us",
      btn_directions: "Get Directions",
      footer_desc: "SAHU HARDWARE & CO. (साहू हार्डवेयर & क.), ESTD. 1935. Kadamkuan, Patna, Bihar 800003.",
      footer_cats: "Key Departments",
      footer_contact: "Contact",
      footer_hours: "9:00 AM - 9:00 PM",
      footer_delivery: "On-site delivery on enquiry",
      footer_copy: "© 2026 Sahu Hardware & Co., Patna. All rights reserved.",
      dock_home: "Home",
      dock_products: "Products",
      dock_search: "Search",
      dock_call: "Call",
      ask_price: "Ask on WhatsApp",
      explore_dept: "Explore",
      view_details: "View Details",
      view_dept: "View Department",
      sub_enquire_wa: "Enquire on WhatsApp",
      sub_items_h2: "Items & Materials Covered",
      sub_apps_h2: "Common Applications",
      sub_order_h2: "Order or Confirm Availability",
      sub_details_h2: "Product Details",
      sub_where_h2: "Where It Is Used",
      sub_related_kicker: "Related Items",
      sub_related_h2: "Also Available on Enquiry",
      err_required: "Please enter your name, phone number, and required materials."
    },
    hi: {
      skip_link: "मुख्य सामग्री पर जाएँ",
      brand_name: "साहू हार्डवेयर & क.",
      brand_sub: "स्थापित 1935 · कदमकुआँ, पटना",
      nav_home: "होम",
      nav_products: "उत्पाद",
      nav_brands: "ब्रांड्स",
      nav_bulk: "थोक ऑर्डर",
      nav_contact: "दुकान",
      nav_call: "कॉल करें",
      hero_badge: "स्थापित 1935 · कदमकुआँ, पटना, बिहार",
      hero_title: "हर काम के लिए पेंट, प्लंबिंग और हार्डवेयर।",
      hero_lead:
        "घर की छोटी मरम्मत से लेकर ठेकेदारों की पूरी मटेरियल लिस्ट तक: पेंट, वॉटरप्रूफिंग, वॉल पुट्टी, पाइप और हार्डवेयर के लिए साहू हार्डवेयर & क. से संपर्क करें।",
      hero_cta_browse: "उत्पाद देखें",
      hero_cta_whatsapp: "WhatsApp पर पूछें",
      hero_cta_call: "कॉल करें: 8340652336",
      fact_1_title: "पेंट और प्लंबिंग प्रमुख",
      fact_1_desc: "बर्जर, ड्यूलक्स, नेरोलैक, डॉ. फिक्सिट और पाइप",
      fact_2_title: "पूछताछ पर साइट डिलीवरी",
      fact_2_desc: "ठेकेदार और लोकल होम ऑर्डर के लिए उपलब्ध",
      crest_caption: "मेन रोड, कदमकुआँ · 9:00 AM - 9:00 PM",
      cat_kicker: "दुकान के विभाग",
      cat_title: "ज़रूरत का सामान खोजें",
      cat_sub:
        "पेंटिंग और प्लंबिंग हमारे प्रमुख विभाग हैं। अन्य हार्डवेयर और निर्माण सामग्री भी पूछताछ और थोक ऑर्डर पर उपलब्ध हैं।",
      search_label: "प्रोडक्ट, ब्रांड या कैटेगरी खोजें",
      search_placeholder: "खोजें जैसे: बर्जर पेंट, पुट्टी, पाइप, नल, स्क्रू...",
      filter_all: "सभी (12)",
      filter_painting: "पेंट और पुट्टी",
      filter_plumbing: "प्लंबिंग और सैनिटरी",
      filter_hardware: "कील-स्क्रू और टूल्स",
      filter_electrical: "बिजली का सामान",
      filter_building: "सीमेंट और सेफ्टी",
      empty_title: "सामान नहीं मिला? WhatsApp पर पूछें।",
      empty_sub: "सामान का नाम या फोटो WhatsApp पर भेजें, हम उपलब्धता की जानकारी देंगे।",
      empty_cta: "WhatsApp पर पूछें",
      brand_all: "सभी ब्रांड",
      prod_kicker: "प्रमुख ब्रांड और रोज़मर्रा के उत्पाद",
      prod_title: "लोकप्रिय उत्पाद और सामग्री",
      prod_sub: "रेट, पैक साइज या उपलब्धता जानने के लिए किसी भी आइटम पर टैप करें।",
      bulk_kicker: "ठेकेदार, बिल्डर और पेंटर के लिए",
      bulk_title: "थोक और साइट मटेरियल पूछताछ",
      bulk_desc:
        "साइट के लिए पेंट, प्लंबिंग फिटिंग, स्क्रू, बिजली या अन्य हार्डवेयर चाहिए? नीचे अपनी लिस्ट लिखें और सीधे WhatsApp पर भेजें।",
      bulk_pt1: "छोटे रिपेयर सामान और बड़े प्रोजेक्ट की पूरी लिस्ट दोनों का स्वागत है",
      bulk_pt2: "अन्य हार्डवेयर विभाग थोक ऑर्डर पर उपलब्ध कराए जाते हैं",
      bulk_pt3: "ठेकेदारों और लोकल होम ऑर्डर के लिए पूछताछ पर साइट डिलीवरी उपलब्ध",
      form_name: "आपका नाम *",
      form_name_ph: "जैसे: राजेश कुमार",
      form_phone: "फ़ोन / WhatsApp नंबर *",
      form_phone_ph: "10 अंकों का मोबाइल नंबर",
      form_company: "कंपनी / प्रोजेक्ट (वैकल्पिक)",
      form_company_ph: "जैसे: साइट या ठेकेदार का नाम",
      form_location: "साइट का पता (वैकल्पिक)",
      form_location_ph: "जैसे: कदमकुआँ, बोरिंग रोड, पटना",
      form_items: "ज़रूरी सामान और मात्रा *",
      form_items_ph: "जैसे: बिरला पुट्टी 10 बैग, बर्जर वेदरकोट 20L - 4 बाल्टी, 1 इंच CPVC पाइप...",
      form_submit_wa: "WhatsApp पर लिस्ट भेजें",
      about_kicker: "साहू हार्डवेयर & क. के बारे में",
      about_title: "1935 से पटना का भरोसेमंद हार्डवेयर स्टोर",
      trust_1_t: "1935 से सेवा में",
      trust_1_d: "कदमकुआँ में पीढ़ियों से पटना के परिवारों, घर मालिकों और कारीगरों की सेवा।",
      trust_2_t: "पेंट और प्लंबिंग पर विशेष ध्यान",
      trust_2_d: "दीवार के पेंट, वॉटरप्रूफिंग, वॉल पुट्टी और प्लंबिंग-सैनिटरी फिटिंग की प्रमुख रेंज।",
      trust_3_t: "पूछताछ पर साइट डिलीवरी",
      trust_3_d: "ठेकेदारों के साइट ऑर्डर और लोकल होम ऑर्डर के लिए पूछताछ पर डिलीवरी की सुविधा।",
      trust_4_t: "एक पैकेट से थोक लिस्ट तक",
      trust_4_d: "चाहे एक पैकेट स्क्रू चाहिए या पूरी साइट की लिस्ट, पूछताछ करना आसान है।",
      contact_kicker: "दुकान का पता और संपर्क",
      contact_title: "साहू हार्डवेयर & क., कदमकुआँ",
      lbl_address: "दुकान का पता",
      val_address: "Shop No., साहू हार्डवेयर & क., THAN. 137, वार्ड नं. 38, सर्किल, होल्डिंग नं. 1, मेन रोड, कदमकुआँ, पटना, बिहार 800003",
      lbl_phone: "फ़ोन और WhatsApp",
      lbl_hours: "दुकान का समय",
      val_hours: "9:00 AM - 9:00 PM (आने से पहले कॉल या WhatsApp पर कन्फर्म करें)",
      lbl_delivery: "डिलीवरी",
      val_delivery: "ठेकेदार और लोकल होम ऑर्डर के लिए पूछताछ पर साइट डिलीवरी उपलब्ध",
      btn_call_store: "दुकान पर कॉल करें",
      btn_wa_store: "WhatsApp करें",
      btn_directions: "रास्ता देखें",
      footer_desc: "साहू हार्डवेयर & क. (SAHU HARDWARE & CO.), स्थापित 1935। कदमकुआँ, पटना, बिहार 800003।",
      footer_cats: "प्रमुख विभाग",
      footer_contact: "संपर्क",
      footer_hours: "9:00 AM - 9:00 PM",
      footer_delivery: "पूछताछ पर साइट डिलीवरी",
      footer_copy: "© 2026 साहू हार्डवेयर & क., पटना। सर्वाधिकार सुरक्षित।",
      dock_home: "होम",
      dock_products: "उत्पाद",
      dock_search: "खोजें",
      dock_call: "कॉल",
      ask_price: "WhatsApp पर पूछें",
      explore_dept: "देखें",
      view_details: "विवरण देखें",
      view_dept: "विभाग देखें",
      sub_enquire_wa: "WhatsApp पर पूछें",
      sub_items_h2: "उपलब्ध सामान और सामग्री",
      sub_apps_h2: "मुख्य उपयोग",
      sub_order_h2: "ऑर्डर या उपलब्धता कन्फर्म करें",
      sub_details_h2: "प्रोडक्ट की जानकारी",
      sub_where_h2: "उपयोग के स्थान",
      sub_related_kicker: "अन्य संबंधित उत्पाद",
      sub_related_h2: "पूछताछ पर यह भी उपलब्ध है",
      err_required: "कृपया अपना नाम, फ़ोन नंबर और ज़रूरी सामान लिखें।"
    }
  };

  let currentLang = "en";
  let currentFilter = "all";
  let currentBrand = "all";
  let currentQuery = "";

  const deptGrid = document.getElementById("departments-grid");
  const prodGrid = document.getElementById("products-grid");
  const emptyBox = document.getElementById("catalogue-empty");
  const emptyWaLink = document.getElementById("empty-wa-link");
  const prodEmptyBox = document.getElementById("products-empty");
  const prodEmptyWaLink = document.getElementById("products-empty-wa");
  const searchInput = document.getElementById("catalogue-search");
  const searchClear = document.getElementById("search-clear");
  const filterStatus = document.getElementById("filter-status");

  const deptMap = new Map((window.SAHU_DEPARTMENTS || []).map((d) => [d.id, d]));
  const prodMap = new Map((window.SAHU_PRODUCTS || []).map((p) => [p.id, p]));

  function buildWhatsAppUrl(itemName) {
    const msg =
      "Hello Sahu Hardware & Co., please share price and availability for: " +
      itemName +
      ".\n\nPlease Call me\nकॉल करें";
    return "https://wa.me/" + window.SAHU_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(msg);
  }

  function translateStaticCards() {
    const dict = I18N[currentLang];

    document.querySelectorAll(".dept-card[data-dept-id]").forEach((card) => {
      const d = deptMap.get(card.getAttribute("data-dept-id"));
      if (!d) return;
      const badge = card.querySelector(".dept-badge");
      const titleLink = card.querySelector("h3 .card-title-link");
      const desc = card.querySelector(".dept-desc");
      const tags = card.querySelectorAll(".dept-item-tag");
      const waBtn = card.querySelector("[data-wa-btn]");
      const viewBtn = card.querySelector("[data-view-dept]");

      if (badge) badge.textContent = currentLang === "hi" ? d.badge_hi : d.badge_en;
      if (titleLink) titleLink.textContent = currentLang === "hi" ? d.name_hi : d.name_en;
      if (desc) desc.textContent = currentLang === "hi" ? d.desc_hi : d.desc_en;
      const itemsList = currentLang === "hi" ? d.items_hi : d.items_en;
      tags.forEach((tag, idx) => {
        if (itemsList && itemsList[idx]) tag.textContent = itemsList[idx];
      });
      if (waBtn) waBtn.textContent = dict.ask_price;
      if (viewBtn) viewBtn.textContent = dict.explore_dept;
    });

    document.querySelectorAll(".product-card[data-product-id]").forEach((card) => {
      const p = prodMap.get(card.getAttribute("data-product-id"));
      if (!p) return;
      const titleLink = card.querySelector("h3 .card-title-link");
      const use = card.querySelector(".product-use");
      const spec = card.querySelector(".product-spec");
      const waBtn = card.querySelector("[data-wa-btn]");
      const detailBtn = card.querySelector("[data-detail-link]");

      if (titleLink) titleLink.textContent = currentLang === "hi" ? p.name_hi : p.name_en;
      if (use) use.textContent = currentLang === "hi" ? p.use_hi : p.use_en;
      if (spec) spec.textContent = currentLang === "hi" ? p.spec_hi : p.spec_en;
      if (waBtn) waBtn.textContent = dict.ask_price;
      if (detailBtn) detailBtn.textContent = p.hasPage ? dict.view_details : dict.view_dept;
    });
  }

  function filterStaticDepartments() {
    if (!deptGrid) return;
    const q = currentQuery.trim().toLowerCase();
    let visibleCount = 0;

    deptGrid.querySelectorAll(".dept-card[data-dept-id]").forEach((card) => {
      const group = card.getAttribute("data-group");
      const searchStr = card.getAttribute("data-search") || card.textContent.toLowerCase();
      const match = (currentFilter === "all" || group === currentFilter) && (!q || searchStr.includes(q));
      card.hidden = !match;
      if (match) visibleCount++;
    });

    if (emptyBox) {
      emptyBox.hidden = visibleCount > 0;
      if (visibleCount === 0 && emptyWaLink) {
        emptyWaLink.href = buildWhatsAppUrl(currentQuery.trim() || "Hardware / Paint Item");
      }
    }

    if (filterStatus) {
      const isFiltered = currentFilter !== "all" || q.length > 0;
      if (isFiltered) {
        filterStatus.textContent =
          currentLang === "hi"
            ? visibleCount + " विभाग मिले"
            : "Showing " + visibleCount + " of 12 departments";
        filterStatus.hidden = false;
      } else {
        filterStatus.hidden = true;
      }
    }
  }

  function filterStaticProducts() {
    if (!prodGrid) return;
    const q = currentQuery.trim().toLowerCase();
    let visibleCount = 0;

    prodGrid.querySelectorAll(".product-card[data-product-id]").forEach((card) => {
      const group = card.getAttribute("data-group");
      const brand = card.getAttribute("data-brand");
      const searchStr = card.getAttribute("data-search") || card.textContent.toLowerCase();
      const match =
        (currentFilter === "all" || group === currentFilter) &&
        (currentBrand === "all" || brand === currentBrand) &&
        (!q || searchStr.includes(q));
      card.hidden = !match;
      if (match) visibleCount++;
    });

    if (prodEmptyBox) {
      prodEmptyBox.hidden = visibleCount > 0;
      if (visibleCount === 0 && prodEmptyWaLink) {
        const term = currentBrand !== "all" ? currentBrand : currentQuery.trim() || "Hardware / Paint Item";
        prodEmptyWaLink.href = buildWhatsAppUrl(term);
      }
    }
  }

  function applyLanguage(lang, save) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (save) {
      try {
        localStorage.setItem("sahu_lang", currentLang);
      } catch (_) {}
    }

    translateStaticCards();
    filterStaticDepartments();
    filterStaticProducts();
  }

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  // Category filter pills
  function setFilter(filterKey) {
    currentFilter = filterKey || "all";
    if (currentFilter !== "all") {
      setBrand("all", false);
    }
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const active = pill.getAttribute("data-filter") === currentFilter;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    filterStaticDepartments();
    filterStaticProducts();
  }

  function setBrand(brandKey, shouldFilter = true) {
    currentBrand = brandKey || "all";
    document.querySelectorAll(".brand-chip[data-brand]").forEach((chip) => {
      const active = chip.getAttribute("data-brand") === currentBrand;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    if (shouldFilter) {
      if (currentBrand !== "all" && currentFilter !== "all") {
        currentFilter = "all";
        document.querySelectorAll(".filter-pill").forEach((pill) => {
          const active = pill.getAttribute("data-filter") === "all";
          pill.classList.toggle("is-active", active);
          pill.setAttribute("aria-selected", String(active));
        });
        filterStaticDepartments();
      }
      filterStaticProducts();
    }
  }

  document.querySelectorAll(".brand-chip[data-brand]").forEach((chip) => {
    chip.addEventListener("click", () => {
      setBrand(chip.getAttribute("data-brand"));
    });
  });

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      setFilter(pill.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll("[data-jump-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      setFilter(link.getAttribute("data-jump-filter"));
    });
  });

  if (searchInput && searchClear) {
    const syncSearch = () => {
      currentQuery = searchInput.value;
      searchClear.hidden = currentQuery.length === 0;
      filterStaticDepartments();
      filterStaticProducts();
    };

    searchInput.addEventListener("input", syncSearch);
    searchInput.addEventListener("search", syncSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchInput.blur();
      }
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      syncSearch();
      searchInput.focus();
    });
  }

  // Mobile dock active state on click & scroll
  function setDockActive(key) {
    document.querySelectorAll(".mobile-dock .dock-item[data-dock]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-dock") === key);
    });
  }

  document.querySelectorAll(".mobile-dock .dock-item[data-dock]").forEach((el) => {
    el.addEventListener("click", () => setDockActive(el.getAttribute("data-dock")));
  });

  const dockSearch = document.getElementById("dock-search-btn");
  if (dockSearch && searchInput) {
    dockSearch.addEventListener("click", () => {
      setTimeout(() => searchInput.focus({ preventScroll: true }), 260);
    });
  }

  if ("IntersectionObserver" in window && deptGrid) {
    const heroEl = document.getElementById("top");
    const prodEl = document.getElementById("products");
    setDockActive("home");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === heroEl) setDockActive("home");
          else if (entry.target === prodEl) setDockActive("products");
        });
      },
      { threshold: 0.25 }
    );
    if (heroEl) obs.observe(heroEl);
    if (prodEl) obs.observe(prodEl);
  }

  // Bulk enquiry form -> WhatsApp
  const bulkForm = document.getElementById("bulk-form");
  const bulkError = document.getElementById("bulk-error");

  if (bulkForm && bulkError) {
    bulkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bulk-name").value.trim();
      const phone = document.getElementById("bulk-phone").value.trim();
      const company = document.getElementById("bulk-company").value.trim();
      const location = document.getElementById("bulk-location").value.trim();
      const items = document.getElementById("bulk-items").value.trim();

      if (!name || !phone || !items) {
        bulkError.textContent = I18N[currentLang].err_required;
        bulkError.hidden = false;
        return;
      }

      bulkError.hidden = true;
      const message = [
        "Bulk / Material Enquiry - Sahu Hardware & Co.",
        "Name: " + name,
        "Phone: " + phone,
        company ? "Company/Project: " + company : null,
        location ? "Site Location: " + location : null,
        "Materials:\n" + items,
        "\nPlease share price, availability, and on-site delivery details."
      ]
        .filter(Boolean)
        .join("\n");

      const url = "https://wa.me/" + window.SAHU_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // Init language from storage
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("sahu_lang") || "en";
  } catch (_) {}
  applyLanguage(savedLang, false);
})();
