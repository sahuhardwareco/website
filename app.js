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
      brand_sub: "ESTD. 1935 · Paint Shop, Kadamkuan",
      nav_home: "Home",
      nav_awards: "Awards",
      nav_products: "Paints",
      nav_brands: "Brands",
      nav_contact: "Visit Us",
      nav_call: "Call",
      hero_badge: "ESTD. 1935 · Kadamkuan, Patna",
      hero_title: "SAHU HARDWARE & CO.",
      hero_subtitle: "Exclusive Paint & Surface-Finishing Shop · Opposite Bihar Hindi Sahitya Sammelan, Kadamkuan",
      hero_lead:
        "Look for the full name SAHU HARDWARE & CO. (ESTD. 1935). An exclusive paint shop for interior & exterior paints, enamels, wood finishes, wall putty, waterproofing, and painting tools.",
      hero_cta_browse: "Explore Paints",
      hero_cta_whatsapp: "WhatsApp Enquiry",
      hero_cta_call: "Call 8340652336",
      fact_1_title: "Authorised Multi-Brand Paint Store",
      fact_1_desc: "Asian Paints, Berger, JSW Dulux, Birla Opus & Nerolac",
      fact_2_title: "Verify Official Asian Paints Dealership",
      fact_2_link: "View Official Asian Paints Dealer Record →",
      crest_line1: "All Paints & Painting Materials",
      crest_line2: "All Brands",
      crest_hours: "Mon-Sat 9:00 AM - 9:00 PM · Sun 9:00 AM - 7:00 PM",
      awards_kicker: "Recognition & Credentials",
      awards_title: "Awards & Authorised Dealerships",
      awards_sub: "Trade honors and active dealership certificates displayed in our Kadamkuan showroom.",
      brand_dir_kicker: "Paints & Surface-Care Brands",
      brand_dir_title: "Brands Available at Our Store",
      brand_dir_sub: "Tap any brand to filter its product range below, or ask on WhatsApp for specific shades and pack sizes.",
      cat_kicker: "Paint & Coating Departments",
      cat_title: "Find What You Need",
      cat_sub: "Browse wall paints, enamels, primers, wood finishes, putty, waterproofing, sprays, and painting tools.",
      search_label: "Search paints, brands, or finishes",
      search_placeholder: "Search e.g. Royale, WeatherCoat, Birla Opus, putty, Dr. Fixit...",
      filter_all: "All (8)",
      filter_coatings: "Paints & Finishes",
      filter_prep: "Putty & Waterproofing",
      filter_accessories: "Tools, Sprays & Adhesives",
      empty_title: "Can't find it? Ask us on WhatsApp.",
      empty_sub: "Send us the paint name, shade, or photo on WhatsApp and we will check availability for you.",
      empty_cta: "Ask on WhatsApp",
      brand_all: "All Brands",
      prod_kicker: "Identified Stock & Ranges",
      prod_title: "Popular Paint & Coating Ranges",
      prod_sub: "Tap any range to view details or ask for shades, pack sizes, and current rates on WhatsApp.",
      bulk_kicker: "For Homeowners, Painters & Decorators",
      bulk_title: "Ask About Shades, Pack Sizes & Rates",
      bulk_desc:
        "Need interior or exterior paint, wood polish, primer, putty, or waterproofing? Write your list below and send it directly to SAHU HARDWARE & CO. on WhatsApp.",
      bulk_pt1: "Single-room touch-up tins and full-home painting lists welcome",
      bulk_pt2: "Custom shade mixing from shade booklets or colour codes across all listed brands on our Nerolac, Dulux, Birla Opus & in-house mixing machines",
      bulk_pt3: "Current prices and stock confirmed by phone or WhatsApp",
      shop_kicker: "Inside Our Kadamkuan Store",
      shop_title: "Shop Photos, Tinting Machines & Stock",
      shop_sub: "A quick look inside our aisles, tinting dispensers (Nerolac, Dulux, Birla Opus, Berger & in-house mixers), and shade counters.",
      form_name: "Your Name *",
      form_name_ph: "e.g. Rajesh Kumar",
      form_phone: "Phone / WhatsApp Number *",
      form_phone_ph: "10-digit mobile number",
      form_company: "Paint Brand / Finish (Optional)",
      form_company_ph: "e.g. Asian Paints Royale / Berger Silk",
      form_location: "Shade or Pack Size (Optional)",
      form_location_ph: "e.g. Ivory, 4L / 20L bucket",
      form_items: "Required Paint Products & Quantities *",
      form_items_ph: "e.g. Birla White Putty 40kg - 5 bags, Asian Paints Apex 20L, Dr. Fixit LW+...",
      form_submit_wa: "Send Enquiry on WhatsApp",
      contact_kicker: "Visit or Verify Us",
      contact_title: "SAHU HARDWARE & CO., Kadamkuan",
      identity_reminder: "Please look for our full shop name SAHU HARDWARE & CO. (ESTD. 1935) opposite Bihar Hindi Sahitya Sammelan, Main Road, Kadamkuan.",
      lbl_address: "Store Address",
      val_address: "Sahu Hardware & Co., Opposite Bihar Hindi Sahitya Sammelan, THAN. 137, Ward No. 38, Circle, Holding No. 1, Main Road, Kadamkuan, Patna, Bihar 800003",
      lbl_phone: "Phone & WhatsApp",
      lbl_hours: "Store Hours",
      val_hours: "Mon-Sat 9:00 AM - 9:00 PM, Sun 9:00 AM - 7:00 PM",
      btn_call_store: "Call Store",
      btn_wa_store: "WhatsApp Us",
      btn_directions: "Get Directions",
      jd_title: "Find SAHU HARDWARE & CO. on Justdial",
      jd_sub: "Opposite Bihar Hindi Sahitya Sammelan, Kadamkuan, Patna · Ratings, Address & Store Listing →",
      ap_title: "Verify Authorised Asian Paints Dealership",
      ap_sub: "Check our official Asian Paints dealer verification record directly on asianpaints.com →",
      footer_desc: "SAHU HARDWARE & CO. (साहू हार्डवेयर & क.), ESTD. 1935. Specialist Paint Shop opposite Bihar Hindi Sahitya Sammelan, Kadamkuan, Patna 800003.",
      footer_cats: "Paint Departments",
      footer_contact: "Contact & Profiles",
      footer_copy: "© 2026 Sahu Hardware & Co., Patna. All rights reserved.",
      dock_home: "Home",
      dock_products: "Paints",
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
      err_required: "Please enter your name, phone number, and required paint products."
    },
    hi: {
      skip_link: "मुख्य सामग्री पर जाएँ",
      brand_name: "साहू हार्डवेयर & क.",
      brand_sub: "स्थापित 1935 · पेंट की दुकान, कदमकुआँ",
      nav_home: "होम",
      nav_awards: "सम्मान",
      nav_products: "पेंट्स",
      nav_brands: "ब्रांड्स",
      nav_contact: "दुकान",
      nav_call: "कॉल करें",
      hero_badge: "स्थापित 1935 · कदमकुआँ, पटना",
      hero_title: "SAHU HARDWARE & CO.",
      hero_subtitle: "विशेष पेंट एवं कोटिंग्स स्टोर · बिहार हिंदी साहित्य सम्मेलन के सामने, कदमकुआँ",
      hero_lead:
        "पूरा नाम SAHU HARDWARE & CO. (स्थापित 1935) देखकर ही आएँ। यह एक विशेष पेंट की दुकान है जहाँ इंटीरियर-एक्सटीरियर पेंट, इनेमल, वुड पॉलिश, वॉल पुट्टी, वॉटरप्रूफिंग और पेंटिंग टूल्स उपलब्ध हैं।",
      hero_cta_browse: "पेंट्स देखें",
      hero_cta_whatsapp: "WhatsApp पर पूछें",
      hero_cta_call: "कॉल करें: 8340652336",
      fact_1_title: "अधिकृत मल्टी-ब्रांड पेंट स्टोर",
      fact_1_desc: "एशियन पेंट्स, बर्जर, JSW ड्यूलक्स, बिरला ओपस और नेरोलैक",
      fact_2_title: "एशियन पेंट्स डीलरशिप वेरिफाई करें",
      fact_2_link: "आधिकारिक Asian Paints डीलर रिकॉर्ड देखें →",
      crest_line1: "सभी पेंट्स और पेंटिंग सामग्री",
      crest_line2: "सभी प्रमुख ब्रांड्स",
      crest_hours: "सोम-शनि 9:00 AM - 9:00 PM · रवि 9:00 AM - 7:00 PM",
      awards_kicker: "सम्मान एवं प्रमाणपत्र",
      awards_title: "अवार्ड्स और अधिकृत डीलरशिप",
      awards_sub: "हमारे कदमकुआँ शोरूम को प्राप्त प्रमुख पेंट कंपनियों के सम्मान और डीलरशिप प्रमाणपत्र।",
      brand_dir_kicker: "पेंट और सरफेस-केयर ब्रांड्स",
      brand_dir_title: "हमारे यहाँ उपलब्ध प्रमुख ब्रांड्स",
      brand_dir_sub: "नीचे किसी भी ब्रांड पर टैप करके उसके उत्पाद देखें, या शेड व पैक साइज के लिए WhatsApp करें।",
      cat_kicker: "पेंट और कोटिंग विभाग",
      cat_title: "ज़रूरत का पेंट और सामान खोजें",
      cat_sub: "वॉल पेंट्स, इनेमल, प्राइमर, वुड फिनिश, वॉल पुट्टी, वॉटरप्रूफिंग, स्प्रे और पेंटिंग टूल्स देखें।",
      search_label: "पेंट, ब्रांड या फिनिश खोजें",
      search_placeholder: "खोजें जैसे: रॉयल, वेदरकोट, बिरला ओपस, पुट्टी, डॉ. फिक्सिट...",
      filter_all: "सभी (8)",
      filter_coatings: "पेंट्स और फिनिश",
      filter_prep: "पुट्टी और वॉटरप्रूफिंग",
      filter_accessories: "टूल्स, स्प्रे और गोंद",
      empty_title: "सामान नहीं मिला? WhatsApp पर पूछें।",
      empty_sub: "पेंट का नाम, शेड या फोटो WhatsApp पर भेजें, हम उपलब्धता की जानकारी देंगे।",
      empty_cta: "WhatsApp पर पूछें",
      brand_all: "सभी ब्रांड",
      prod_kicker: "प्रमुख उत्पाद रेंज",
      prod_title: "लोकप्रिय पेंट और कोटिंग रेंज",
      prod_sub: "शेड, पैक साइज और आज के रेट जानने के लिए किसी भी रेंज पर टैप करें।",
      bulk_kicker: "घर मालिकों, पेंटर और डेकोरेटर्स के लिए",
      bulk_title: "शेड, पैक साइज और रेट पूछें",
      bulk_desc:
        "इंटीरियर या एक्सटीरियर पेंट, वुड पॉलिश, प्राइमर, पुट्टी या वॉटरप्रूफिंग चाहिए? नीचे लिखें और सीधे WhatsApp पर भेजें।",
      bulk_pt1: "एक कमरे का पेंट हो या पूरे घर की लिस्ट, दोनों की पूछताछ करें",
      bulk_pt2: "शेड बुकलेट या तय कलर कोड से सभी ब्रांड्स के कोई भी शेड हमारी नेरोलैक, ड्यूलक्स, बिरला ओपस और इन-हाउस मिक्सिंग मशीनों पर तैयार कराएँ",
      bulk_pt3: "ताज़ा रेट और स्टॉक फ़ोन या WhatsApp पर बताया जाएगा",
      shop_kicker: "हमारी कदमकुआँ दुकान की झलक",
      shop_title: "दुकान की तस्वीरें, मिक्सिंग मशीनें और स्टॉक",
      shop_sub: "हमारी पेंट गैलरी, टिंटिंग मशीनों (नेरोलैक, ड्यूलक्स, बिरला ओपस, बर्जर व इन-हाउस मिक्सर) और शेड काउंटर की झलक।",
      form_name: "आपका नाम *",
      form_name_ph: "जैसे: राजेश कुमार",
      form_phone: "फ़ोन / WhatsApp नंबर *",
      form_phone_ph: "10 अंकों का मोबाइल नंबर",
      form_company: "पेंट ब्रांड / फिनिश (वैकल्पिक)",
      form_company_ph: "जैसे: एशियन पेंट्स रॉयल / बर्जर सिल्क",
      form_location: "शेड या पैक साइज (वैकल्पिक)",
      form_location_ph: "जैसे: आइवरी, 4L / 20L बाल्टी",
      form_items: "ज़रूरी पेंट और मात्रा *",
      form_items_ph: "जैसे: बिरला व्हाइट पुट्टी 40kg - 5 बैग, एपेक्स 20L, डॉ. फिक्सिट LW+...",
      form_submit_wa: "WhatsApp पर पूछताछ भेजें",
      contact_kicker: "दुकान का पता और वेरिफिकेशन",
      contact_title: "SAHU HARDWARE & CO., कदमकुआँ",
      identity_reminder: "कृपया बिहार हिंदी साहित्य सम्मेलन के सामने पूरा नाम SAHU HARDWARE & CO. (स्थापित 1935) देखकर ही दुकान पर आएँ।",
      lbl_address: "दुकान का पता",
      val_address: "साहू हार्डवेयर & क., बिहार हिंदी साहित्य सम्मेलन के सामने, THAN. 137, वार्ड नं. 38, सर्किल, होल्डिंग नं. 1, मेन रोड, कदमकुआँ, पटना, बिहार 800003",
      lbl_phone: "फ़ोन और WhatsApp",
      lbl_hours: "दुकान का समय",
      val_hours: "सोम-शनि 9:00 AM - 9:00 PM, रवि 9:00 AM - 7:00 PM",
      btn_call_store: "दुकान पर कॉल करें",
      btn_wa_store: "WhatsApp करें",
      btn_directions: "रास्ता देखें",
      jd_title: "Justdial पर SAHU HARDWARE & CO. देखें",
      jd_sub: "बिहार हिंदी साहित्य सम्मेलन के सामने, कदमकुआँ, पटना · रेटिंग, पता और स्टोर प्रोफाइल →",
      ap_title: "आधिकारिक Asian Paints डीलरशिप वेरिफाई करें",
      ap_sub: "asianpaints.com पर हमारा आधिकारिक डीलर रिकॉर्ड सीधे देखें →",
      footer_desc: "साहू हार्डवेयर & क. (SAHU HARDWARE & CO.), स्थापित 1935। बिहार हिंदी साहित्य सम्मेलन के सामने, कदमकुआँ, पटना 800003।",
      footer_cats: "पेंट विभाग",
      footer_contact: "संपर्क और प्रोफाइल",
      footer_copy: "© 2026 साहू हार्डवेयर & क., पटना। सर्वाधिकार सुरक्षित।",
      dock_home: "होम",
      dock_products: "पेंट्स",
      dock_search: "खोजें",
      dock_call: "कॉल",
      ask_price: "WhatsApp पर पूछें",
      explore_dept: "देखें",
      view_details: "विवरण देखें",
      view_dept: "विभाग देखें",
      sub_enquire_wa: "WhatsApp पर पूछें",
      sub_items_h2: "उपलब्ध पेंट और सामग्री",
      sub_apps_h2: "मुख्य उपयोग",
      sub_order_h2: "ऑर्डर या उपलब्धता कन्फर्म करें",
      sub_details_h2: "प्रोडक्ट की जानकारी",
      sub_where_h2: "उपयोग के स्थान",
      sub_related_kicker: "अन्य संबंधित उत्पाद",
      sub_related_h2: "पूछताछ पर यह भी उपलब्ध है",
      err_required: "कृपया अपना नाम, फ़ोन नंबर और ज़रूरी पेंट उत्पाद लिखें।"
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

  const awardMap = new Map((window.SAHU_AWARDS || []).map((a) => [a.id, a]));
  const brandMap = new Map((window.SAHU_BRANDS || []).map((b) => [b.name, b]));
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

    document.querySelectorAll(".award-card[data-award-id]").forEach((card) => {
      const a = awardMap.get(card.getAttribute("data-award-id"));
      if (!a) return;
      const h3 = card.querySelector("h3");
      const desc = card.querySelector(".award-desc");
      if (h3) h3.textContent = currentLang === "hi" ? a.title_hi : a.title_en;
      if (desc) desc.textContent = currentLang === "hi" ? a.desc_hi : a.desc_en;
    });

    document.querySelectorAll(".brand-visual-card[data-brand-name]").forEach((card) => {
      const b = brandMap.get(card.getAttribute("data-brand-name"));
      if (!b) return;
      const sub = card.querySelector(".brand-visual-info span");
      if (sub) sub.textContent = currentLang === "hi" ? b.tag_hi : b.tag_en;
    });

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
        emptyWaLink.href = buildWhatsAppUrl(currentQuery.trim() || "Paint / Coating Item");
      }
    }

    if (filterStatus) {
      const isFiltered = currentFilter !== "all" || q.length > 0;
      if (isFiltered) {
        filterStatus.textContent =
          currentLang === "hi"
            ? visibleCount + " विभाग मिले"
            : "Showing " + visibleCount + " of 8 paint departments";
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
        const term = currentBrand !== "all" ? currentBrand : currentQuery.trim() || "Paint / Coating Item";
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

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  // Mark paint wipe reveal as seen on this device and remove overlay after 4.1s
  const paintReveal = document.getElementById("paint-reveal");
  if (paintReveal) {
    try {
      localStorage.setItem("sahu_paint_wipe_seen", "1");
    } catch (_) {}
    setTimeout(() => {
      paintReveal.remove();
    }, 4100);
  }

  // Awards 1-at-a-time auto-playing carousel (4s interval, pauses on user interaction, resumes when untouched)
  const awardsTrack = document.getElementById("awards-track");
  const awardsDotsWrap = document.getElementById("awards-dots");
  const awardsPrev = document.getElementById("awards-prev");
  const awardsNext = document.getElementById("awards-next");

  if (awardsTrack) {
    const slides = [...awardsTrack.querySelectorAll(".award-card")];
    let currentSlide = 0;
    let autoTimer = null;
    let resumeTimer = null;
    let scrollSyncTimer = null;

    if (awardsDotsWrap && slides.length > 0) {
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "award-dot" + (idx === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "View award " + (idx + 1));
        dot.addEventListener("click", () => {
          goToSlide(idx);
          pauseAndResume();
        });
        awardsDotsWrap.appendChild(dot);
      });
    }

    function updateDots(index) {
      if (!awardsDotsWrap) return;
      awardsDotsWrap.querySelectorAll(".award-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === index);
      });
    }

    function goToSlide(index) {
      if (slides.length === 0) return;
      currentSlide = (index + slides.length) % slides.length;
      const targetLeft = currentSlide * awardsTrack.clientWidth;
      awardsTrack.scrollTo({ left: targetLeft, behavior: "smooth" });
      updateDots(currentSlide);
    }

    function startAuto() {
      stopAuto();
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      autoTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 4000);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function pauseAndResume() {
      stopAuto();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        startAuto();
      }, 4000);
    }

    if (awardsPrev) {
      awardsPrev.addEventListener("click", () => {
        goToSlide(currentSlide - 1);
        pauseAndResume();
      });
    }
    if (awardsNext) {
      awardsNext.addEventListener("click", () => {
        goToSlide(currentSlide + 1);
        pauseAndResume();
      });
    }

    ["touchstart", "pointerdown", "wheel"].forEach((evt) => {
      awardsTrack.addEventListener(evt, pauseAndResume, { passive: true });
    });

    awardsTrack.addEventListener(
      "scroll",
      () => {
        if (scrollSyncTimer) clearTimeout(scrollSyncTimer);
        scrollSyncTimer = setTimeout(() => {
          const w = awardsTrack.clientWidth || 1;
          const idx = Math.round(awardsTrack.scrollLeft / w);
          if (idx >= 0 && idx < slides.length) {
            currentSlide = idx;
            updateDots(currentSlide);
          }
        }, 90);
      },
      { passive: true }
    );

    startAuto();
  }

  // Fast 2.2s auto-playing carousel for shop photos (faster pacing than awards)
  const shopTrack = document.getElementById("shop-track");
  const shopPrev = document.getElementById("shop-prev");
  const shopNext = document.getElementById("shop-next");
  if (shopTrack) {
    let shopTimer = null;
    let shopResume = null;
    const stepSize = 225;

    function nextShopSlide() {
      const maxScroll = shopTrack.scrollWidth - shopTrack.clientWidth;
      if (maxScroll <= 0) return;
      if (shopTrack.scrollLeft >= maxScroll - 8) {
        shopTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        shopTrack.scrollBy({ left: stepSize, behavior: "smooth" });
      }
    }

    function startShopAuto() {
      if (shopTimer) clearInterval(shopTimer);
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      shopTimer = setInterval(nextShopSlide, 2200);
    }

    function pauseShopAuto() {
      if (shopTimer) {
        clearInterval(shopTimer);
        shopTimer = null;
      }
      if (shopResume) clearTimeout(shopResume);
      shopResume = setTimeout(startShopAuto, 2600);
    }

    if (shopPrev) {
      shopPrev.addEventListener("click", () => {
        shopTrack.scrollBy({ left: -stepSize, behavior: "smooth" });
        pauseShopAuto();
      });
    }
    if (shopNext) {
      shopNext.addEventListener("click", () => {
        nextShopSlide();
        pauseShopAuto();
      });
    }
    ["touchstart", "pointerdown", "wheel"].forEach((evt) => {
      shopTrack.addEventListener(evt, pauseShopAuto, { passive: true });
    });

    startShopAuto();
  }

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

  // Brand showcase cards jump to #brands and filter
  document.querySelectorAll(".brand-visual-card[data-filter-brand]").forEach((card) => {
    card.addEventListener("click", () => {
      const targetBrand = card.getAttribute("data-filter-brand");
      setBrand(targetBrand);
      const brandsSec = document.getElementById("brands");
      if (brandsSec) brandsSec.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      setFilter(pill.getAttribute("data-filter"));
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

  const awardsSection = document.getElementById("awards");
  if (awardsSection) {
    const updateStickyChrome = () => {
      const rect = awardsSection.getBoundingClientRect();
      const enteredAwards = rect.top <= 120;
      document.body.classList.toggle("show-sticky-chrome", enteredAwards);
    };
    window.addEventListener("scroll", updateStickyChrome, { passive: true });
    window.addEventListener("resize", updateStickyChrome, { passive: true });
    updateStickyChrome();
  } else {
    document.body.classList.add("show-sticky-chrome");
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
        "Paint Enquiry - Sahu Hardware & Co.",
        "Name: " + name,
        "Phone: " + phone,
        company ? "Brand / Finish: " + company : null,
        location ? "Shade / Pack Size: " + location : null,
        "Products:\n" + items,
        "\nPlease share shade availability and current price."
      ]
        .filter(Boolean)
        .join("\n");

      const url = "https://wa.me/" + window.SAHU_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("sahu_lang") || "en";
  } catch (_) {}
  applyLanguage(savedLang, false);
})();
