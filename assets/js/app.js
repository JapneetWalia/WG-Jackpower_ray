/* ==========================================================================
   WG JACKPOWER — Unified Interactive Application Engine
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.WG_DATA || {};

  /* ---------- SVG Icons & Custom Brand Emblem ---------- */
  const BRAND_SVG = `
    <svg class="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" fill="#0F172A" stroke="#E5A00D" stroke-width="2.5"/>
      <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="rgba(229,160,13,0.14)"/>
      <path d="M13 17L17.5 31L22 21L26.5 31L31 17" stroke="#F5B727" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33.5 17V27C33.5 29.8 31.4 31.5 28.5 31.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `;

  const SOCIAL_ICONS = {
    facebook: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"/></svg>`,
    instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    tiktok: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.6-2.6 2.59 2.59 0 0 1 2.6-2.6c.27 0 .54.04.79.12v-3.16a5.76 5.76 0 0 0-.79-.05A5.74 5.74 0 0 0 4.1 15.3 5.74 5.74 0 0 0 9.86 21a5.74 5.74 0 0 0 5.74-5.7V9.02a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.3-1.48z"/></svg>`,
    youtube: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    x: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  };

  const CHEVRON_SVG = `<svg class="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>`;

  /* ---------- Utilities ---------- */
  function getPageName() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  function qs(sel, root = document) {
    return root.querySelector(sel);
  }

  function qsa(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Inject Global Header & Mobile Drawer ---------- */
  function renderHeader() {
    const mount = qs('#site-header-mount');
    if (!mount) return;
    const page = getPageName();
    const isHome = page === '' || page === 'index.html';

    mount.innerHTML = `
      <header class="site-header ${isHome ? '' : 'solid'}" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="WG Jackpower Home">
            ${BRAND_SVG}
            <span class="brand-text">
              <span class="brand-name">WG <span>JACKPOWER</span></span>
              <span class="brand-tag">Hydraulic Attachments</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links">
              <li class="nav-item">
                <a href="index.html" class="nav-link ${isHome ? 'active' : ''}">Home</a>
              </li>
              <li class="nav-item">
                <a href="about.html" class="nav-link ${page === 'about.html' ? 'active' : ''}">About Us ${CHEVRON_SVG}</a>
                <div class="dropdown-menu">
                  <a href="about.html#profile">Company Profile <span>→</span></a>
                  <a href="about.html#facility">Manufacturing Strength <span>→</span></a>
                  <a href="about.html#history">Our History (2002–2026) <span>→</span></a>
                  <a href="about.html#quality">Certifications & QA <span>→</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="products.html" class="nav-link ${page === 'products.html' || page === 'product-detail.html' ? 'active' : ''}">Products ${CHEVRON_SVG}</a>
                <div class="dropdown-menu mega-menu">
                  <div>
                    <div class="mega-col-title">6 Core Attachment Series</div>
                    <a href="products.html?series=hole-forming">01. Hole Forming Series <span>Augers, Pile Drivers</span></a>
                    <a href="products.html?series=connection">02. Connection Series <span>Quick Hitches</span></a>
                    <a href="products.html?series=grab">03. Grab & Clamp Series <span>Grapples, Log Grabs</span></a>
                    <a href="products.html?series=demolition">04. Demolition Series <span>Breakers, Crushers</span></a>
                    <a href="products.html?series=excavation">05. Excavation Series <span>Rock & Mud Buckets</span></a>
                    <a href="products.html?series=other">06. Other Attachments <span>Drum Cutters, Rippers</span></a>
                  </div>
                  <div>
                    <div class="mega-col-title">By Machine Category</div>
                    <a href="products.html?machine=excavator">Excavator Attachments <span>1–80T</span></a>
                    <a href="products.html?machine=skid-steer">Skid Steer Loader <span>15+ Tools</span></a>
                    <div class="mega-col-title" style="margin-top:14px;">Flagship Systems</div>
                    <a href="product-detail.html?id=jp-sv85">JP-SV85 Vibro Hammer</a>
                    <a href="product-detail.html?id=jp-qh30t">JP-QH30T Tilting Hitch</a>
                    <a href="product-detail.html?id=jp-hb200">JP-HB200 Silenced Breaker</a>
                  </div>
                  <div class="mega-highlight">
                    <div>
                      <span class="eyebrow" style="font-size:0.65rem;">28 Categories</span>
                      <h4>Custom OEM & Pin Matching</h4>
                      <p>Instant carrier pin matching across 2,400+ excavator models with 100% ultrasonic QA.</p>
                    </div>
                    <a href="products.html" class="btn btn-gold btn-sm">View All Products</a>
                  </div>
                </div>
              </li>
              <li class="nav-item">
                <a href="service.html" class="nav-link ${page === 'service.html' ? 'active' : ''}">Service ${CHEVRON_SVG}</a>
                <div class="dropdown-menu">
                  <a href="service.html#partner">Become Our Dealer <span>→</span></a>
                  <a href="service.html#dealers">Global Dealer Directory <span>→</span></a>
                  <a href="service.html#support">After-Sales & Spare Parts <span>→</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="news.html" class="nav-link ${page === 'news.html' ? 'active' : ''}">News ${CHEVRON_SVG}</a>
                <div class="dropdown-menu">
                  <a href="news.html?cat=Solutions">Solutions <span>→</span></a>
                  <a href="news.html?cat=Industry+Insights">Industry Insights <span>→</span></a>
                  <a href="news.html?cat=Company+News">Company News <span>→</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="videos.html" class="nav-link ${page === 'videos.html' ? 'active' : ''}">Video</a>
              </li>
              <li class="nav-item">
                <a href="contact.html" class="nav-link ${page === 'contact.html' ? 'active' : ''}">Contact Us</a>
              </li>
            </ul>
          </nav>

          <div class="header-utils">
            <div class="lang-switcher" id="langSwitcher">
              <button class="lang-btn" id="langBtn" type="button" aria-label="Select Language">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                <span id="currentLangCode">EN</span>
              </button>
              <div class="lang-dropdown" role="menu">
                <button class="lang-option active" data-lang="EN">English <span>EN</span></button>
                <button class="lang-option" data-lang="ZH">简体中文 <span>ZH</span></button>
                <button class="lang-option" data-lang="ES">Español <span>ES</span></button>
                <button class="lang-option" data-lang="FR">Français <span>FR</span></button>
                <button class="lang-option" data-lang="PT">Português <span>PT</span></button>
                <button class="lang-option" data-lang="DE">Deutsch <span>DE</span></button>
                <button class="lang-option" data-lang="IT">Italiano <span>IT</span></button>
              </div>
            </div>

            <div class="header-socials" aria-label="Social Media">
              <a href="contact.html" class="social-icon-btn" title="Facebook">${SOCIAL_ICONS.facebook}</a>
              <a href="contact.html" class="social-icon-btn" title="LinkedIn">${SOCIAL_ICONS.linkedin}</a>
              <a href="contact.html" class="social-icon-btn" title="Instagram">${SOCIAL_ICONS.instagram}</a>
              <a href="contact.html" class="social-icon-btn" title="TikTok">${SOCIAL_ICONS.tiktok}</a>
            </div>

            <button class="theme-toggle-btn" id="themeToggleBtn" type="button" aria-label="Toggle Light or Dark Theme" title="Switch Light / Dark Theme">
              <span id="themeToggleIcon">🌙</span>
              <span id="themeToggleText">Dark</span>
            </button>

            <button class="btn btn-gold btn-sm header-cta-desktop" type="button" data-open-modal="inquiryModal">Get Quote</button>
            <button class="mobile-menu-btn" id="mobileMenuOpen" type="button" aria-label="Open Navigation Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <button class="mobile-drawer-close" id="mobileMenuClose" type="button" aria-label="Close Menu">&times;</button>
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="products.html">Products (28 Categories)</a>
        <a href="service.html">Service & Dealers</a>
        <a href="news.html">News & Insights</a>
        <a href="videos.html">Field Videos</a>
        <a href="contact.html">Contact Us</a>
        <div style="margin-top:20px;">
          <button class="btn btn-gold" style="width:100%;" type="button" data-open-modal="distributorModal">Become Our Distributor</button>
        </div>
      </div>
    `;

    // Theme Switcher (Default: Architectural Light Theme)
    const themeBtn = qs('#themeToggleBtn');
    const applyTheme = (mode) => {
      const isDark = mode === 'dark';
      document.body.classList.toggle('theme-dark', isDark);
      const icon = qs('#themeToggleIcon');
      const text = qs('#themeToggleText');
      if (icon) icon.textContent = isDark ? '☀️' : '🌙';
      if (text) text.textContent = isDark ? 'Light' : 'Dark';
    };
    applyTheme(localStorage.getItem('wg_theme') || 'light');
    themeBtn?.addEventListener('click', () => {
      const next = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
      localStorage.setItem('wg_theme', next);
      applyTheme(next);
      showToast(`Switched to WG Jackpower ${next === 'light' ? 'Architectural Light' : 'Obsidian Dark'} Theme`);
    });

    // Scroll Header State
    const header = qs('#siteHeader');
    const onScroll = () => {
      if (window.scrollY > 48) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      const topBtn = qs('#scrollTopBtn');
      if (topBtn) topBtn.classList.toggle('show', window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Language Switcher
    const langSwitcher = qs('#langSwitcher');
    const langBtn = qs('#langBtn');
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langSwitcher.classList.toggle('open');
    });
    qsa('.lang-option', langSwitcher).forEach((opt) => {
      opt.addEventListener('click', () => {
        const code = opt.dataset.lang;
        qs('#currentLangCode').textContent = code;
        qsa('.lang-option', langSwitcher).forEach((b) => b.classList.remove('active'));
        opt.classList.add('active');
        langSwitcher.classList.remove('open');
        showToast(`Interface region switched to ${opt.textContent.trim()} — WG Jackpower Global`);
      });
    });
    document.addEventListener('click', () => langSwitcher.classList.remove('open'));

    // Mobile Drawer
    const drawer = qs('#mobileDrawer');
    qs('#mobileMenuOpen').addEventListener('click', () => {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    });
    qs('#mobileMenuClose').addEventListener('click', () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });
  }

  /* ---------- Inject Global Split Footer, Modals, Cookie Banner & Floating Dock ---------- */
  function renderFooterAndModals() {
    const mount = qs('#site-footer-mount');
    if (!mount) return;
    const b = DATA.brand;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-split">
          <!-- Left Forged-Gold Contact Panel -->
          <div class="footer-contact-panel">
            <span class="eyebrow">Direct Factory Desk</span>
            <h2>Contact Us</h2>
            <div class="footer-entities">
              ${b.entities[0]}<br>
              ${b.entities[1]}
            </div>
            <ul class="footer-contact-list">
              <li><strong>HQ:</strong> <span>${b.address}</span></li>
              <li><strong>Tel:</strong> <a href="tel:+8651988206688">${b.phone}</a></li>
              <li><strong>WhatsApp:</strong> <a href="tel:+8618861209988">${b.whatsapp}</a></li>
              <li><strong>Email:</strong> <a href="mailto:${b.email}">${b.email}</a></li>
            </ul>
            <button type="button" class="btn footer-distributor-btn" data-open-modal="distributorModal">
              Become Our Distributor →
            </button>
            <div class="footer-socials" aria-label="WG Jackpower Social Channels">
              <a href="contact.html" title="Facebook">${SOCIAL_ICONS.facebook}</a>
              <a href="contact.html" title="LinkedIn">${SOCIAL_ICONS.linkedin}</a>
              <a href="contact.html" title="X / Twitter">${SOCIAL_ICONS.x}</a>
              <a href="videos.html" title="YouTube">${SOCIAL_ICONS.youtube}</a>
              <a href="contact.html" title="Instagram">${SOCIAL_ICONS.instagram}</a>
              <a href="contact.html" title="TikTok">${SOCIAL_ICONS.tiktok}</a>
            </div>
          </div>

          <!-- Right Deep Obsidian Quick Links Panel -->
          <div class="footer-links-panel">
            <div class="footer-links-grid">
              <div>
                <h3 class="footer-col-title">Quick Links</h3>
                <ul class="footer-nav-list">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="about.html">About Us</a></li>
                  <li><a href="products.html">Products Catalog</a></li>
                  <li><a href="service.html">Service & Dealers</a></li>
                  <li><a href="news.html">News & Insights</a></li>
                  <li><a href="videos.html">Field Videos</a></li>
                  <li><a href="contact.html">Contact Us</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col-title">Attachment Series</h3>
                <ul class="footer-nav-list">
                  <li><a href="products.html?series=hole-forming">Hole Forming Series</a></li>
                  <li><a href="products.html?series=connection">Connection / Quick Hitches</a></li>
                  <li><a href="products.html?series=grab">Grab & Clamp Series</a></li>
                  <li><a href="products.html?series=demolition">Demolition Series</a></li>
                  <li><a href="products.html?series=excavation">Excavation Buckets</a></li>
                  <li><a href="products.html?machine=skid-steer">Skid Steer Attachments</a></li>
                  <li><a href="product-detail.html?id=jp-sv85">Flagship JP-SV85 Vibro Hammer</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-quote-box">
              <div>
                <strong class="footer-quote-title">Need Carrier Pin Matching or OEM Pricing?</strong>
                <span class="footer-quote-sub">Engineering desk responds within 4 business hours.</span>
              </div>
              <button type="button" class="btn btn-gold btn-sm" data-open-modal="inquiryModal">Request Spec Quote</button>
            </div>
          </div>
        </div>

        <!-- Certifications & Brand Tagline Strip -->
        <div class="certs-strip">
          <div class="container certs-inner">
            <div class="certs-tagline">ENGINEERED <span>BEYOND DURABILITY</span></div>
            <div class="certs-logos" aria-label="Global Quality Certifications">
              <div class="cert-badge"><strong>AEM</strong> Member</div>
              <div class="cert-badge"><strong>TÜV</strong> Rheinland Verified</div>
              <div class="cert-badge"><strong>CE</strong> EN474 Compliant</div>
              <div class="cert-badge"><strong>ISO 9001</strong> Quality System</div>
            </div>
          </div>
        </div>

        <!-- Bottom Legal Bar -->
        <div class="footer-legal">
          <div class="container footer-legal-inner">
            <div>© 2026 WG Jackpower Heavy Machinery. All Rights Reserved.</div>
            <div class="footer-legal-links">
              <a href="#" data-open-modal="hitchModal">Hitch Database</a>
              <a href="service.html">Dealer Portal</a>
              <a href="#" id="privacyLink">Privacy Policy</a>
              <span class="mono" style="opacity:0.65;">WG-JP-GLOBAL-2026</span>
            </div>
          </div>
        </div>
      </footer>

      <!-- Floating Utility Dock -->
      <div class="floating-dock">
        <button class="dock-btn" type="button" title="Quick Quote" data-open-modal="inquiryModal" aria-label="Request Quick Quote">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
        <button class="dock-btn top-btn" id="scrollTopBtn" type="button" title="Back to Top" aria-label="Scroll to top">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 15l-6-6-6 6"/></svg>
        </button>
      </div>

      <!-- Cookie Consent Banner -->
      <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Cookie Settings">
        <h4>Your Cookie Settings</h4>
        <p>WG Jackpower uses essential cookies to remember your preferred carrier region, language, and technical catalog filters.</p>
        <div class="cookie-actions">
          <button class="btn btn-gold btn-sm" id="cookieAccept" type="button">Accept All</button>
          <button class="btn btn-glass btn-sm" id="cookieDecline" type="button">Essential Only</button>
        </div>
      </div>

      <!-- Modal 1: Become Our Distributor (5-field matching reference) -->
      <div class="modal-backdrop" id="distributorModal" aria-hidden="true">
        <div class="modal-dialog">
          <button class="modal-close" type="button" data-close-modal>&times;</button>
          <span class="eyebrow">Global Partner Network</span>
          <h2 class="section-title" style="font-size:2rem;margin-bottom:8px;">Become Our Distributor</h2>
          <p style="color:var(--ink-body);font-size:0.92rem;margin:0 0 22px;">Join 1,428+ partners across 95+ countries with protected regional territory pricing, spare-part stock support, and co-branded exhibition kits.</p>
          <form class="wg-form" data-success="Thank you! Our WG Jackpower Regional Channel Director will contact you within 24 hours.">
            <div class="form-grid">
              <div class="form-field">
                <label>Name <span>*</span></label>
                <input type="text" name="name" required placeholder="Full name or company rep"/>
              </div>
              <div class="form-field">
                <label>Email <span>*</span></label>
                <input type="email" name="email" required placeholder="you@company.com"/>
              </div>
              <div class="form-field">
                <label>Tel <span>*</span></label>
                <input type="tel" name="tel" required placeholder="+1 / +49 / +61 ..."/>
              </div>
              <div class="form-field">
                <label>WhatsApp <span>*</span></label>
                <input type="text" name="whatsapp" required placeholder="WhatsApp number"/>
              </div>
              <div class="form-field full">
                <label>Message <span>*</span></label>
                <textarea name="message" rows="4" required placeholder="Tell us about your territory, target attachment series, and current fleet or dealership profile..."></textarea>
              </div>
            </div>
            <div style="margin-top:18px;display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-gold">Submit Distributor Application</button>
            </div>
            <div class="form-feedback"></div>
          </form>
        </div>
      </div>

      <!-- Modal 2: Quick Product Inquiry -->
      <div class="modal-backdrop" id="inquiryModal" aria-hidden="true">
        <div class="modal-dialog">
          <button class="modal-close" type="button" data-close-modal>&times;</button>
          <span class="eyebrow">Factory Quotation Desk</span>
          <h2 class="section-title" style="font-size:2rem;margin-bottom:8px;">Request Engineering Quote</h2>
          <p style="color:var(--ink-body);font-size:0.92rem;margin:0 0 22px;">Share your carrier model (e.g. CAT 320, PC210, Bobcat S650) and attachment requirement for exact hydraulic spec matching and FOB/CIF pricing.</p>
          <form class="wg-form" data-success="Inquiry logged! A WG Jackpower hydraulic engineer will send your tailored quotation and CAD pin check shortly.">
            <div class="form-grid">
              <div class="form-field full">
                <label>Target Product / Model</label>
                <input type="text" name="product" id="inquiryProductField" placeholder="e.g. JP-SV85 Vibrating Pile Driver or JP-HB200 Breaker"/>
              </div>
              <div class="form-field">
                <label>Your Name <span>*</span></label>
                <input type="text" name="name" required placeholder="Full name"/>
              </div>
              <div class="form-field">
                <label>Work Email <span>*</span></label>
                <input type="email" name="email" required placeholder="name@company.com"/>
              </div>
              <div class="form-field">
                <label>Phone / WhatsApp</label>
                <input type="tel" name="tel" placeholder="+86 / +1 / +44 ..."/>
              </div>
              <div class="form-field">
                <label>Excavator / Carrier Weight</label>
                <input type="text" name="carrier" placeholder="e.g. 22 Ton Excavator"/>
              </div>
              <div class="form-field full">
                <label>Project & Technical Notes <span>*</span></label>
                <textarea name="message" rows="3" required placeholder="Specify operating environment, desired delivery port, or quantity..."></textarea>
              </div>
            </div>
            <div style="margin-top:18px;display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-gold">Send Factory Inquiry</button>
            </div>
            <div class="form-feedback"></div>
          </form>
        </div>
      </div>

      <!-- Modal 3: Interactive Hitch Size Database Lookup & CSV Download -->
      <div class="modal-backdrop" id="hitchModal" aria-hidden="true">
        <div class="modal-dialog wide">
          <button class="modal-close" type="button" data-close-modal>&times;</button>
          <span class="eyebrow">WG Jackpower Engineering Database</span>
          <h2 class="section-title" style="font-size:2rem;margin-bottom:8px;">Excavator Hitch Size Database</h2>
          <p style="color:var(--ink-body);font-size:0.9rem;margin:0 0 18px;">Instant pin diameter, dipper ear width, and pin-center lookup for double-lock quick couplers across leading global excavator OEMs.</p>
          <div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap;align-items:center;">
            <input type="text" id="hitchSearchInput" placeholder="Search brand or model (e.g. CAT 320, Komatsu, Volvo, Hitachi)..." style="flex:1;min-width:240px;padding:11px 16px;border-radius:999px;border:1.5px solid var(--border-light);background:var(--bg-canvas);outline:none;"/>
            <button type="button" class="btn btn-gold btn-sm" id="downloadHitchCsv">Export CSV Sheet ↓</button>
          </div>
          <div class="spec-table-wrap" style="margin-bottom:0;max-height:360px;overflow-y:auto;">
            <table class="spec-table" style="min-width:640px;">
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>Excavator Model</th>
                  <th>Class</th>
                  <th>Pin Dia</th>
                  <th>Dipper Width</th>
                  <th>Pin Center</th>
                  <th class="highlight-col">WG Hitch</th>
                </tr>
              </thead>
              <tbody id="hitchDbBody"></tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Modal 4: News Article / Video Reader Lightbox -->
      <div class="modal-backdrop" id="readerModal" aria-hidden="true">
        <div class="modal-dialog wide">
          <button class="modal-close" type="button" data-close-modal>&times;</button>
          <div id="readerModalBody"></div>
        </div>
      </div>

      <!-- Subtle Toast Notification -->
      <div id="wgToast" style="position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(90px);background:#0B0F17;color:#F8FAFC;border:1px solid #E5A00D;padding:12px 22px;border-radius:999px;font-size:0.86rem;font-weight:600;z-index:3000;box-shadow:0 14px 36px rgba(0,0,0,0.35);transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);pointer-events:none;"></div>
    `;

    // Scroll-to-top
    qs('#scrollTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Cookie Banner Logic
    const cookieBanner = qs('#cookieBanner');
    if (!localStorage.getItem('wg_cookie_pref')) {
      setTimeout(() => cookieBanner.classList.add('show'), 900);
    }
    qs('#cookieAccept').addEventListener('click', () => {
      localStorage.setItem('wg_cookie_pref', 'all');
      cookieBanner.classList.remove('show');
    });
    qs('#cookieDecline').addEventListener('click', () => {
      localStorage.setItem('wg_cookie_pref', 'essential');
      cookieBanner.classList.remove('show');
    });

    // Privacy Policy Quick View
    qs('#privacyLink').addEventListener('click', (e) => {
      e.preventDefault();
      openReaderModal(`
        <span class="eyebrow">Legal & Compliance</span>
        <h2 class="section-title" style="font-size:2rem;margin-bottom:12px;">WG Jackpower Privacy Policy</h2>
        <p style="color:var(--ink-body);">WG Jackpower Heavy Machinery Co., Ltd. respects commercial confidentiality. Technical drawings, carrier pin specifications, and quotation details submitted via our forms are used exclusively by our engineering and regional distributor desks to fulfill your inquiry and are never sold to third parties.</p>
      `);
    });

    // Hitch Database Table & CSV Export
    renderHitchTable('');
    qs('#hitchSearchInput').addEventListener('input', (e) => renderHitchTable(e.target.value));
    qs('#downloadHitchCsv').addEventListener('click', exportHitchCsv);

    // Wire all global modal triggers & forms
    bindModalsAndForms();
  }

  function renderHitchTable(query) {
    const tbody = qs('#hitchDbBody');
    if (!tbody) return;
    const q = query.trim().toLowerCase();
    const rows = (DATA.hitchDatabase || []).filter((r) =>
      !q || `${r.brand} ${r.model} ${r.weight} ${r.hitchModel}`.toLowerCase().includes(q)
    );
    tbody.innerHTML = rows.length
      ? rows.map((r) => `
          <tr>
            <td>${escapeHtml(r.brand)}</td>
            <td>${escapeHtml(r.model)}</td>
            <td>${escapeHtml(r.weight)}</td>
            <td>${escapeHtml(r.pinDia)}</td>
            <td>${escapeHtml(r.dipperWidth)}</td>
            <td>${escapeHtml(r.pinCenter)}</td>
            <td style="color:var(--gold-deep);font-weight:700;">${escapeHtml(r.hitchModel)}</td>
          </tr>
        `).join('')
      : `<tr><td colspan="7" style="text-align:center;padding:24px;">No excavator match found. Contact our engineers for custom CAD pin matching.</td></tr>`;
  }

  function exportHitchCsv() {
    const headers = ['Brand', 'Excavator Model', 'Weight Class', 'Pin Diameter', 'Dipper Width', 'Pin Center', 'WG Jackpower Hitch'];
    const lines = [headers.join(',')].concat(
      (DATA.hitchDatabase || []).map((r) => [r.brand, r.model, r.weight, r.pinDia, r.dipperWidth, r.pinCenter, r.hitchModel].map((v) => `"${v}"`).join(','))
    );
    triggerTextDownload('WG-Jackpower-Hitch-Size-Database-2026.csv', lines.join('\n'), 'text/csv');
    showToast('Downloaded WG-Jackpower-Hitch-Size-Database-2026.csv');
  }

  function downloadBrochureFile() {
    const content = [
      'WG JACKPOWER — 2026 FULL-LINE HYDRAULIC ATTACHMENTS BROCHURE',
      '==============================================================',
      'Engineered Beyond Durability | ISO 9001 • CE • TÜV Rheinland • AEM',
      '',
      'HEADQUARTERS: ' + DATA.brand.address,
      'TEL: ' + DATA.brand.phone + ' | WHATSAPP: ' + DATA.brand.whatsapp,
      'EMAIL: ' + DATA.brand.email,
      '',
      'CORE ATTACHMENT SERIES:',
      ...DATA.series.map((s) => `  - ${s.code} ${s.name}: ${s.subtitle} (${s.count})`),
      '',
      'FEATURED FLAGSHIP MODELS:',
      ...DATA.products.slice(0, 12).map((p) => `  * ${p.model} | ${p.title} | Carrier: ${p.carrier} | Weight: ${p.weight}`),
      '',
      'Request custom CAD pin matching or regional distributor pricing at sales@wgjackpower.com.'
    ].join('\n');
    triggerTextDownload('WG-Jackpower-2026-Product-Brochure-Summary.txt', content, 'text/plain');
    showToast('WG Jackpower 2026 Product Brochure downloaded!');
  }

  function triggerTextDownload(filename, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function showToast(message) {
    const t = qs('#wgToast');
    if (!t) return;
    t.textContent = message;
    t.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(t._timer);
    t._timer = setTimeout(() => {
      t.style.transform = 'translateX(-50%) translateY(90px)';
    }, 3400);
  }

  function openModal(id, prefillProduct) {
    const modal = qs('#' + id);
    if (!modal) return;
    if (prefillProduct) {
      const f = qs('#inquiryProductField');
      if (f) f.value = prefillProduct;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    qsa('.modal-backdrop.open').forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  function openReaderModal(html) {
    const body = qs('#readerModalBody');
    if (!body) return;
    body.innerHTML = html;
    openModal('readerModal');
  }

  function bindModalsAndForms() {
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-open-modal]');
      if (opener) {
        e.preventDefault();
        openModal(opener.dataset.openModal, opener.dataset.product || '');
        return;
      }
      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
        closeAllModals();
        return;
      }
      const brochureBtn = e.target.closest('[data-download-brochure]');
      if (brochureBtn) {
        e.preventDefault();
        downloadBrochureFile();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    qsa('.wg-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fb = qs('.form-feedback', form);
        const msg = form.dataset.success || 'Submitted successfully! Our team will respond shortly.';
        if (fb) {
          fb.textContent = msg;
          fb.classList.add('show');
        }
        showToast('Inquiry submitted to WG Jackpower Engineering Desk');
        form.reset();
      });
    });
  }

  /* ---------- Scroll Reveal & Animated Counters ---------- */
  function initRevealAndCounters() {
    const reveals = qsa('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => obs.observe(el));

      const counters = qsa('[data-count]');
      const cObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          cObs.unobserve(entry.target);
        });
      }, { threshold: 0.3 });
      counters.forEach((el) => cObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(eased * target);
      el.textContent = val.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Homepage Modules ---------- */
  function initHomePage() {
    const heroMount = qs('#heroSlides');
    if (!heroMount) return;

    // 1. Hero 3-Slide Horizontal Slideshow (Choreographed Lead / Support / Floating Spec Card)
    heroMount.innerHTML = DATA.heroSlides.map((s, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}" role="tabpanel" aria-label="Slide ${i + 1}">
        <img class="hero-bg" src="${s.image}" alt="${escapeHtml(s.title.replace(/<[^>]+>/g, ''))}"/>
        <div class="hero-overlay"></div>
        <div class="container hero-stage-grid">
          <div class="hero-content">
            <div class="hero-badge"><span class="dot"></span> ${s.badge}</div>
            <h1 class="hero-title">${s.title}</h1>
            <p class="hero-desc">${s.desc}</p>
            <div class="hero-actions">
              <a href="${s.ctaPrimary.href}" class="btn btn-gold">${s.ctaPrimary.label} →</a>
              <a href="${s.ctaSecondary.href}" class="btn btn-glass">${s.ctaSecondary.label}</a>
            </div>
            <div class="hero-telemetry">
              ${s.telemetry.map((t) => `
                <div class="telemetry-item">
                  <span class="telemetry-val">${t.val}</span>
                  <span class="telemetry-label">${t.label}</span>
                </div>
              `).join('')}
            </div>
          </div>

          ${s.featuredCard ? `
            <a href="${s.featuredCard.href}" class="hero-spec-card" aria-label="Inspect ${escapeHtml(s.featuredCard.model)}">
              <div class="hero-spec-head">
                <span class="hero-spec-tag">${escapeHtml(s.featuredCard.tag)}</span>
                <span class="hero-spec-model mono">${escapeHtml(s.featuredCard.model)}</span>
              </div>
              <div class="hero-spec-thumb">
                <img src="${s.featuredCard.thumb}" alt="${escapeHtml(s.featuredCard.name)}"/>
              </div>
              <div class="hero-spec-body">
                <div class="hero-spec-name">${escapeHtml(s.featuredCard.name)}</div>
                <div class="hero-spec-meta">
                  <span>${escapeHtml(s.featuredCard.carrier)}</span>
                  <strong>${escapeHtml(s.featuredCard.metricVal)}</strong>
                </div>
              </div>
              <div class="hero-spec-foot">
                <span>View Full Technical Matrix</span>
                <span class="arrow-shift">→</span>
              </div>
            </a>
          ` : ''}
        </div>
      </div>
    `).join('');

    let current = 0;
    let isPaused = false;
    let isHovered = false;
    let isTabHidden = document.hidden;
    let timer = null;
    const SLIDE_INTERVAL = 5200;
    const slides = qsa('.hero-slide', heroMount);
    const dots = qsa('.hero-dot');
    const heroSection = qs('#heroSection');
    const progressFill = qs('#heroProgressFill');
    const pauseBtn = qs('#heroPauseToggle');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const restartProgressBar = () => {
      if (!progressFill) return;
      progressFill.classList.remove('running', 'paused');
      void progressFill.offsetWidth;
      if (!isPaused && !isHovered && !isTabHidden && !prefersReducedMotion) {
        progressFill.classList.add('running');
      }
    };

    const scheduleNext = () => {
      clearTimeout(timer);
      if (isPaused || isHovered || isTabHidden || prefersReducedMotion) return;
      timer = setTimeout(() => goTo(current + 1), SLIDE_INTERVAL);
    };

    const goTo = (idx, instant = false) => {
      current = (idx + slides.length) % slides.length;
      if (instant) {
        heroMount.style.transitionDuration = '0ms';
      } else {
        heroMount.style.transitionDuration = '';
      }
      heroMount.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle('active', active);
        d.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      restartProgressBar();
      scheduleNext();
    };

    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    qs('#heroPrev')?.addEventListener('click', () => goTo(current - 1));
    qs('#heroNext')?.addEventListener('click', () => goTo(current + 1));

    // Play / Pause button
    pauseBtn?.addEventListener('click', () => {
      isPaused = !isPaused;
      pauseBtn.textContent = isPaused ? '▶' : '❚❚';
      pauseBtn.setAttribute('aria-label', isPaused ? 'Resume Slideshow' : 'Pause Slideshow');
      if (isPaused) {
        clearTimeout(timer);
        progressFill?.classList.add('paused');
      } else {
        restartProgressBar();
        scheduleNext();
      }
    });

    // Pause on hover & when browser tab is hidden (Sonner invisible edge-case rule)
    heroSection?.addEventListener('mouseenter', () => {
      isHovered = true;
      clearTimeout(timer);
      progressFill?.classList.add('paused');
    });
    heroSection?.addEventListener('mouseleave', () => {
      isHovered = false;
      if (!isPaused && !isTabHidden) {
        restartProgressBar();
        scheduleNext();
      }
    });
    document.addEventListener('visibilitychange', () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        clearTimeout(timer);
        progressFill?.classList.add('paused');
      } else if (!isPaused && !isHovered) {
        restartProgressBar();
        scheduleNext();
      }
    });

    // Velocity-aware swipe navigation with multi-touch protection (Emil Gesture Standard: velocity > 0.11)
    let touchStartX = 0;
    let touchStartTime = 0;
    let isSwiping = false;
    heroSection?.addEventListener('touchstart', (e) => {
      if (isSwiping || e.touches.length > 1) return;
      isSwiping = true;
      touchStartX = e.changedTouches[0].clientX;
      touchStartTime = performance.now();
    }, { passive: true });
    heroSection?.addEventListener('touchend', (e) => {
      if (!isSwiping) return;
      isSwiping = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dt = Math.max(1, performance.now() - touchStartTime);
      const velocity = Math.abs(dx) / dt;
      if (Math.abs(dx) >= 45 || velocity > 0.11) {
        goTo(dx < 0 ? current + 1 : current - 1);
      }
    }, { passive: true });

    // Keyboard arrow support when near top of homepage (instant response)
    document.addEventListener('keydown', (e) => {
      if (window.scrollY > 500 || qs('.modal-backdrop.open')) return;
      if (e.key === 'ArrowRight') goTo(current + 1);
      if (e.key === 'ArrowLeft') goTo(current - 1);
    });

    // Start slideshow cleanly
    goTo(0);

    // 2. Product Series 2x3 Bento Grid
    const seriesGrid = qs('#seriesCardsGrid');
    if (seriesGrid) {
      seriesGrid.innerHTML = DATA.series.map((s) => `
        <a href="products.html?series=${s.id}" class="series-card reveal">
          <div>
            <div class="series-card-thumb">
              <img src="${s.image}" alt="${escapeHtml(s.name)}" loading="lazy"/>
            </div>
            <div class="series-card-code">${s.code} • ${s.count}</div>
            <h3>${escapeHtml(s.name)}</h3>
            <p>${escapeHtml(s.subtitle)}</p>
          </div>
          <div class="series-card-foot">
            <span>Explore Series</span>
            <span>→</span>
          </div>
        </a>
      `).join('');
    }

    // 3. Interactive World Customer Distribution Map (15 Markets)
    const mapPinsMount = qs('#worldMapPins');
    if (mapPinsMount) {
      mapPinsMount.innerHTML = DATA.markets.map((m, idx) => `
        <button type="button" class="map-pin-btn ${idx === 6 ? 'active' : ''}" data-market-idx="${idx}" style="left:${m.x}%;top:${m.y}%;" aria-label="${escapeHtml(m.name)}">
          <span class="map-pin-dot"></span>
          <span class="map-pin-label">${escapeHtml(m.name)}</span>
        </button>
      `).join('');

      let activeMarketIdx = -1;
      const titleEl = qs('#mapMarketTitle');
      const detailEl = qs('#mapMarketDetail');
      const infoWrap = titleEl ? titleEl.parentElement : null;

      const updateMarketBar = (idx) => {
        const m = DATA.markets[idx];
        if (!m || idx === activeMarketIdx) return;
        activeMarketIdx = idx;
        qsa('.map-pin-btn', mapPinsMount).forEach((b, i) => b.classList.toggle('active', i === idx));
        if (infoWrap) {
          infoWrap.classList.add('is-swapping');
          clearTimeout(infoWrap._swapTimer);
          infoWrap._swapTimer = setTimeout(() => {
            if (titleEl) titleEl.textContent = `${m.name} — ${m.region}`;
            if (detailEl) detailEl.textContent = `${m.clients} • Primary Demand: ${m.flagship}`;
            infoWrap.classList.remove('is-swapping');
          }, 95);
        } else {
          if (titleEl) titleEl.textContent = `${m.name} — ${m.region}`;
          if (detailEl) detailEl.textContent = `${m.clients} • Primary Demand: ${m.flagship}`;
        }
      };
      updateMarketBar(6); // Default highlight Germany

      qsa('.map-pin-btn', mapPinsMount).forEach((btn) => {
        const idx = parseInt(btn.dataset.marketIdx, 10);
        btn.addEventListener('mouseenter', () => updateMarketBar(idx));
        btn.addEventListener('click', () => updateMarketBar(idx));
      });
    }

    // 4. Homepage News Bento Grid (1 Featured Left + 2 Stacked Right)
    const newsMount = qs('#homeNewsBento');
    if (newsMount) {
      const top3 = DATA.news.slice(0, 3);
      newsMount.innerHTML = `
        <article class="news-card featured reveal" data-article-id="${top3[0].id}">
          <img class="news-card-img" src="${top3[0].image}" alt="${escapeHtml(top3[0].title)}"/>
          <div class="news-card-overlay"></div>
          <div class="news-card-body">
            <span class="news-pill">${escapeHtml(top3[0].tag)}</span>
            <h3>${escapeHtml(top3[0].title)}</h3>
            <p style="color:rgba(241,245,249,0.78);font-size:0.92rem;margin:0 0 14px;">${escapeHtml(top3[0].excerpt)}</p>
            <div class="news-meta">
              <span>${top3[0].date}</span> • <span>${top3[0].readTime}</span> • <span style="color:var(--gold-bright);font-weight:700;">Read Case Study →</span>
            </div>
          </div>
        </article>
        <div class="news-right-stack">
          ${top3.slice(1).map((n) => `
            <article class="news-card reveal" data-article-id="${n.id}">
              <img class="news-card-img" src="${n.image}" alt="${escapeHtml(n.title)}"/>
              <div class="news-card-overlay"></div>
              <div class="news-card-body">
                <span class="news-pill">${escapeHtml(n.tag)}</span>
                <h3>${escapeHtml(n.title)}</h3>
                <div class="news-meta">
                  <span>${n.date}</span> • <span>${n.readTime}</span> • <span style="color:var(--gold-bright);font-weight:700;">Read More →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
      bindArticleClicks(newsMount);
    }
  }

  function bindArticleClicks(root = document) {
    qsa('[data-article-id]', root).forEach((card) => {
      card.addEventListener('click', () => {
        const art = DATA.news.find((n) => n.id === card.dataset.articleId);
        if (!art) return;
        openReaderModal(`
          <span class="news-pill">${escapeHtml(art.tag)}</span>
          <h2 class="section-title" style="font-size:2.1rem;margin-bottom:10px;">${escapeHtml(art.title)}</h2>
          <div style="color:var(--ink-muted);font-size:0.85rem;margin-bottom:20px;">${art.date} • ${art.readTime} • WG Jackpower Editorial Desk</div>
          <img src="${art.image}" alt="${escapeHtml(art.title)}" style="width:100%;border-radius:14px;margin-bottom:22px;max-height:320px;object-fit:cover;"/>
          ${art.body.map((p) => `<p style="color:var(--ink-body);line-height:1.75;margin:0 0 14px;">${escapeHtml(p)}</p>`).join('')}
          <div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <strong style="font-size:0.9rem;">Interested in fleet ROI figures for your region?</strong>
            <button type="button" class="btn btn-gold btn-sm" data-open-modal="inquiryModal" data-product="${escapeHtml(art.tag)} Fleet Consultation">Consult WG Engineers</button>
          </div>
        `);
      });
    });
  }

  /* ---------- Products Catalog Page ---------- */
  function initProductsPage() {
    const accMount = qs('#categoryAccordion');
    const gridMount = qs('#catalogProductsGrid');
    if (!accMount || !gridMount) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      series: params.get('series') || 'all',
      machine: params.get('machine') || 'all',
      category: params.get('category') || 'all',
      search: ''
    };

    // Build 28-Category Expandable Accordion
    accMount.innerHTML = `
      <div class="cat-group">
        <button type="button" class="cat-trigger ${state.category === 'all' && state.series === 'all' ? 'active' : ''}" data-cat="all">
          <span>All Attachment Categories (28)</span>
          <span class="mono" style="font-size:0.72rem;">ALL</span>
        </button>
      </div>
      ${DATA.categories.map((c, idx) => `
        <div class="cat-group ${idx < 3 ? 'open' : ''}">
          <button type="button" class="cat-trigger ${state.category === c.name ? 'active' : ''}" data-cat="${escapeHtml(c.name)}" data-has-subs="${c.subs.length > 0}">
            <span>${escapeHtml(c.name)}</span>
            <span>${c.subs.length ? '+' : '›'}</span>
          </button>
          ${c.subs.length ? `
            <div class="cat-sublist">
              ${c.subs.map((sub) => `
                <button type="button" class="cat-sub-btn" data-cat="${escapeHtml(c.name)}" data-sub="${escapeHtml(sub)}">${escapeHtml(sub)}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `).join('')}
    `;

    // Wire accordion clicks
    qsa('.cat-trigger', accMount).forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.cat-group');
        if (btn.dataset.hasSubs === 'true') group.classList.toggle('open');
        state.category = btn.dataset.cat;
        state.series = 'all';
        state.machine = 'all';
        qsa('.cat-trigger, .cat-sub-btn', accMount).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        syncPills();
        renderCatalog();
      });
    });

    qsa('.cat-sub-btn', accMount).forEach((subBtn) => {
      subBtn.addEventListener('click', () => {
        state.category = subBtn.dataset.cat;
        state.series = 'all';
        state.machine = 'all';
        qsa('.cat-trigger, .cat-sub-btn', accMount).forEach((b) => b.classList.remove('active'));
        subBtn.classList.add('active');
        syncPills();
        renderCatalog();
      });
    });

    // Machine & Series Pills
    const pills = qsa('[data-filter-type]');
    function syncPills() {
      pills.forEach((p) => {
        const type = p.dataset.filterType;
        const val = p.dataset.filterVal;
        const active =
          (type === 'all' && state.series === 'all' && state.machine === 'all' && state.category === 'all') ||
          (type === 'machine' && state.machine === val) ||
          (type === 'series' && state.series === val);
        p.classList.toggle('active', active);
      });
    }

    pills.forEach((p) => {
      p.addEventListener('click', () => {
        const type = p.dataset.filterType;
        const val = p.dataset.filterVal;
        state.category = 'all';
        if (type === 'all') {
          state.series = 'all';
          state.machine = 'all';
        } else if (type === 'machine') {
          state.machine = val;
          state.series = 'all';
        } else if (type === 'series') {
          state.series = val;
          state.machine = 'all';
        }
        syncPills();
        renderCatalog();
      });
    });

    qs('#catalogSearch')?.addEventListener('input', (e) => {
      state.search = e.target.value.trim().toLowerCase();
      renderCatalog();
    });

    function renderCatalog() {
      const items = DATA.products.filter((p) => {
        if (state.series !== 'all' && p.series !== state.series) return false;
        if (state.machine !== 'all' && p.machine !== state.machine) return false;
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (state.search && !`${p.model} ${p.title} ${p.category} ${p.carrier}`.toLowerCase().includes(state.search)) return false;
        return true;
      });

      const heading = qs('#catalogHeading');
      if (heading) {
        if (state.category !== 'all') heading.textContent = `${state.category} (${items.length})`;
        else if (state.machine !== 'all') heading.textContent = `${state.machine === 'skid-steer' ? 'Skid Steer Loader' : 'Excavator'} Attachments (${items.length})`;
        else if (state.series !== 'all') {
          const sObj = DATA.series.find((s) => s.id === state.series);
          heading.textContent = `${sObj ? sObj.name : state.series} (${items.length})`;
        } else heading.textContent = `All WG Jackpower Products (${items.length})`;
      }

      if (!items.length) {
        gridMount.innerHTML = `
          <div style="grid-column:1/-1;background:#fff;border:1px solid var(--border-light);border-radius:16px;padding:48px 28px;text-align:center;">
            <h3 style="font-family:var(--font-display);font-size:1.8rem;text-transform:uppercase;margin:0 0 10px;">Custom OEM Attachment Available</h3>
            <p style="color:var(--ink-body);max-width:520px;margin:0 auto 22px;">We engineer custom configurations for this category across 1–80 ton carriers. Request full dimensional drawings directly from our factory.</p>
            <button type="button" class="btn btn-gold" data-open-modal="inquiryModal" data-product="${escapeHtml(state.category !== 'all' ? state.category : 'Custom Attachment')}">Request Custom Spec Sheet</button>
          </div>
        `;
        return;
      }

      gridMount.innerHTML = items.map((p) => `
        <article class="product-card">
          <a href="product-detail.html?id=${p.id}" class="product-thumb">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy"/>
            <div class="product-cert-strip">
              <span class="micro-tag">WG JACKPOWER</span>
              <span class="micro-tag" style="background:#E5A00D;color:#0B0F17;">CE / TÜV</span>
            </div>
          </a>
          <div class="product-body">
            <div class="product-cat-label">${escapeHtml(p.category)}</div>
            <h3 class="product-title"><a href="product-detail.html?id=${p.id}">${escapeHtml(p.title)}</a></h3>
            <div class="product-specs-mini">
              <div><span>Model</span><strong>${escapeHtml(p.model)}</strong></div>
              <div><span>Carrier</span><strong>${escapeHtml(p.carrier)}</strong></div>
            </div>
            <div class="product-card-actions">
              <a href="product-detail.html?id=${p.id}" class="btn btn-outline-dark btn-sm">Specs</a>
              <button type="button" class="btn btn-gold btn-sm" data-open-modal="inquiryModal" data-product="${escapeHtml(p.model + ' — ' + p.title)}">Inquire</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    syncPills();
    renderCatalog();
  }

  /* ---------- Product Detail Page ---------- */
  function initProductDetailPage() {
    const mount = qs('#productDetailRoot');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'jp-sv85';
    const prod = DATA.products.find((p) => p.id === id) || DATA.products[0];

    document.title = `${prod.model} | ${prod.title} — WG Jackpower`;
    qs('#detailBreadcrumbTitle').textContent = prod.title;
    qs('#detailBreadcrumbCat').textContent = prod.category;
    qs('#detailMainImg').src = prod.image;
    qs('#detailMainImg').alt = prod.title;
    qs('#detailTitle').textContent = prod.title;
    qs('#detailSummary').textContent = prod.summary;
    qs('#detailModel').textContent = prod.model;
    qs('#detailCarrier').textContent = prod.carrier;
    qs('#detailPressure').textContent = prod.pressure;
    qs('#detailWeight').textContent = prod.weight;
    qs('#detailInquireBtn').dataset.product = `${prod.model} — ${prod.title}`;

    // Gallery Thumbs
    const thumbsMount = qs('#detailThumbs');
    const gallery = prod.gallery && prod.gallery.length ? prod.gallery : [prod.image];
    thumbsMount.innerHTML = gallery.map((src, i) => `
      <button type="button" class="gallery-thumb ${i === 0 ? 'active' : ''}" data-src="${src}">
        <img src="${src}" alt="${escapeHtml(prod.model)} view ${i + 1}"/>
      </button>
    `).join('');
    qsa('.gallery-thumb', thumbsMount).forEach((btn) => {
      btn.addEventListener('click', () => {
        qs('#detailMainImg').src = btn.dataset.src;
        qsa('.gallery-thumb', thumbsMount).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // 20-Row Multi-Model Comparison Table
    const headRow = qs('#svSpecHead');
    const bodyRows = qs('#svSpecBody');
    if (headRow && bodyRows) {
      headRow.innerHTML = `<th>Technical Specification</th>` + DATA.svSpecColumns.map((col) =>
        `<th class="${col === prod.model || (prod.model.indexOf('JP-SV') === -1 && col === 'JP-SV85') ? 'highlight-col' : ''}">${col}</th>`
      ).join('');
      bodyRows.innerHTML = DATA.svSpecRows.map((row) =>
        `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
      ).join('');
    }

    // 6 Technical Advantages
    const advMount = qs('#svAdvantagesGrid');
    if (advMount) {
      advMount.innerHTML = DATA.svAdvantages.map((a) => `
        <div class="advantage-card">
          <div class="advantage-num">${a.num}</div>
          <h4>${escapeHtml(a.title)}</h4>
          <p>${escapeHtml(a.desc)}</p>
        </div>
      `).join('');
    }

    // Related Products (6 items)
    const relMount = qs('#relatedProductsGrid');
    if (relMount) {
      const related = DATA.products.filter((p) => p.id !== prod.id).slice(0, 6);
      relMount.innerHTML = related.map((p) => `
        <article class="product-card">
          <a href="product-detail.html?id=${p.id}" class="product-thumb">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy"/>
          </a>
          <div class="product-body">
            <div class="product-cat-label">${escapeHtml(p.category)}</div>
            <h3 class="product-title"><a href="product-detail.html?id=${p.id}">${escapeHtml(p.title)}</a></h3>
            <div class="product-card-actions">
              <a href="product-detail.html?id=${p.id}" class="btn btn-outline-dark btn-sm">Specs</a>
              <button type="button" class="btn btn-gold btn-sm" data-open-modal="inquiryModal" data-product="${escapeHtml(p.model)}">Inquire</button>
            </div>
          </div>
        </article>
      `).join('');
    }
  }

  /* ---------- About Us Interactive Timeline ---------- */
  function initAboutPage() {
    const tabsMount = qs('#historyTabs');
    const panelMount = qs('#historyPanel');
    if (!tabsMount || !panelMount) return;

    const renderYear = (idx) => {
      const h = DATA.history[idx];
      qsa('.timeline-year-btn', tabsMount).forEach((b, i) => b.classList.toggle('active', i === idx));
      panelMount.innerHTML = `
        <span class="eyebrow">Milestone • ${escapeHtml(h.year)}</span>
        <h3 style="font-family:var(--font-display);font-size:2rem;text-transform:uppercase;margin:10px 0 12px;">${escapeHtml(h.title)}</h3>
        <p style="color:var(--ink-body);font-size:1.02rem;max-width:780px;margin:0;">${escapeHtml(h.desc)}</p>
      `;
    };

    tabsMount.innerHTML = DATA.history.map((h, i) =>
      `<button type="button" class="timeline-year-btn ${i === 0 ? 'active' : ''}" data-idx="${i}">${escapeHtml(h.year)}</button>`
    ).join('');

    qsa('.timeline-year-btn', tabsMount).forEach((btn) => {
      btn.addEventListener('click', () => renderYear(parseInt(btn.dataset.idx, 10)));
    });
    renderYear(0);
  }

  /* ---------- Service / Global Dealer Directory Page ---------- */
  function initServicePage() {
    const tabsMount = qs('#dealerRegionTabs');
    const gridMount = qs('#dealersGrid');
    if (!tabsMount || !gridMount) return;

    const regions = ['All Regions', 'Europe', 'North America', 'Oceania', 'Asia', 'South America', 'CIS / Russian Speaking', 'Africa'];
    let activeRegion = 'All Regions';

    const renderDealers = () => {
      const list = activeRegion === 'All Regions'
        ? DATA.dealers
        : DATA.dealers.filter((d) => d.region === activeRegion);

      gridMount.innerHTML = list.map((d) => `
        <div class="dealer-card">
          <span class="eyebrow" style="font-size:0.68rem;">${escapeHtml(d.region)}</span>
          <h3 style="font-family:var(--font-display);font-size:1.5rem;text-transform:uppercase;margin:8px 0 4px;">${escapeHtml(d.company)}</h3>
          <div style="font-weight:700;font-size:0.86rem;color:var(--gold-deep);margin-bottom:10px;">${escapeHtml(d.country)} — ${escapeHtml(d.city)}</div>
          <p style="font-size:0.86rem;color:var(--ink-body);margin:0 0 14px;"><strong>Focus:</strong> ${escapeHtml(d.specialty)}</p>
          <div class="mono" style="font-size:0.82rem;color:var(--ink-dark);margin-bottom:14px;">Tel: ${escapeHtml(d.phone)}</div>
          <button type="button" class="btn btn-outline-dark btn-sm" data-open-modal="inquiryModal" data-product="Regional Inquiry — ${escapeHtml(d.country)}">Connect with Desk</button>
        </div>
      `).join('');
    };

    tabsMount.innerHTML = regions.map((r) =>
      `<button type="button" class="filter-pill ${r === activeRegion ? 'active' : ''}" data-region="${escapeHtml(r)}">${escapeHtml(r)}</button>`
    ).join('');

    qsa('.filter-pill', tabsMount).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegion = btn.dataset.region;
        qsa('.filter-pill', tabsMount).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDealers();
      });
    });

    renderDealers();
  }

  /* ---------- News Hub Page ---------- */
  function initNewsPage() {
    const gridMount = qs('#newsCatalogGrid');
    const tabsMount = qs('#newsFilterTabs');
    if (!gridMount || !tabsMount) return;

    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get('cat') || 'All';
    const cats = ['All', 'Solutions', 'Industry Insights', 'Company News'];

    const renderNews = () => {
      const items = activeCat === 'All' ? DATA.news : DATA.news.filter((n) => n.category === activeCat);
      gridMount.innerHTML = items.map((n) => `
        <article class="product-card" style="cursor:pointer;" data-article-id="${n.id}">
          <div class="product-thumb">
            <img src="${n.image}" alt="${escapeHtml(n.title)}" loading="lazy"/>
            <div class="product-cert-strip">
              <span class="micro-tag" style="background:#E5A00D;color:#0B0F17;">${escapeHtml(n.tag)}</span>
            </div>
          </div>
          <div class="product-body">
            <div class="product-cat-label">${escapeHtml(n.date)} • ${escapeHtml(n.readTime)}</div>
            <h3 class="product-title">${escapeHtml(n.title)}</h3>
            <p style="font-size:0.86rem;color:var(--ink-body);margin:0 0 18px;">${escapeHtml(n.excerpt)}</p>
            <div style="margin-top:auto;font-weight:700;font-size:0.82rem;color:var(--gold-deep);text-transform:uppercase;letter-spacing:0.06em;">Read Full Article →</div>
          </div>
        </article>
      `).join('');
      bindArticleClicks(gridMount);
    };

    tabsMount.innerHTML = cats.map((c) =>
      `<button type="button" class="filter-pill ${c === activeCat ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join('');

    qsa('.filter-pill', tabsMount).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        qsa('.filter-pill', tabsMount).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderNews();
      });
    });

    renderNews();
  }

  /* ---------- Videos Showcase Page ---------- */
  function initVideosPage() {
    const sideMount = qs('#videoCatSidebar');
    const gridMount = qs('#videosGrid');
    if (!sideMount || !gridMount) return;

    const cats = ['All Videos', 'Pile Driver / Vibro Hammer', 'Hydraulic Breaker', 'Hydraulic Shear / Crusher', 'Earth Auger', 'Quick Hitch', 'Hydraulic Grapple', 'Excavator Bucket', 'Drum Cutter', 'Hydraulic Compactor'];
    let activeCat = 'All Videos';

    const renderVideos = () => {
      const list = activeCat === 'All Videos' ? DATA.videos : DATA.videos.filter((v) => v.category === activeCat);
      gridMount.innerHTML = list.map((v) => `
        <article class="video-card" data-vid="${v.id}">
          <div class="video-thumb">
            <img src="${v.thumb}" alt="${escapeHtml(v.title)}" loading="lazy"/>
            <div class="play-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
            </div>
            <span class="video-duration">${escapeHtml(v.duration)}</span>
          </div>
          <div class="product-body">
            <div class="product-cat-label">${escapeHtml(v.category)} • ${escapeHtml(v.carrier)}</div>
            <h3 class="product-title">${escapeHtml(v.title)}</h3>
            <p style="font-size:0.84rem;color:var(--ink-body);margin:0;">${escapeHtml(v.summary)}</p>
          </div>
        </article>
      `).join('');

      qsa('.video-card', gridMount).forEach((card) => {
        card.addEventListener('click', () => {
          const v = DATA.videos.find((x) => x.id === card.dataset.vid);
          if (!v) return;
          openReaderModal(`
            <span class="eyebrow">${escapeHtml(v.category)} • ${escapeHtml(v.carrier)}</span>
            <h2 class="section-title" style="font-size:1.9rem;margin-bottom:14px;">${escapeHtml(v.title)}</h2>
            <div style="position:relative;border-radius:14px;overflow:hidden;background:#0B0F17;margin-bottom:18px;">
              <img src="${v.thumb}" alt="${escapeHtml(v.title)}" style="width:100%;max-height:360px;object-fit:cover;opacity:0.9;"/>
              <div style="position:absolute;bottom:16px;left:16px;right:16px;background:rgba(11,15,23,0.88);border:1px solid rgba(229,160,13,0.4);padding:12px 16px;border-radius:10px;display:flex;align-items:center;justify-content:space-between;color:#fff;font-family:var(--font-mono);font-size:0.78rem;">
                <span>▶ FIELD TELEMETRY REEL • ${escapeHtml(v.duration)}</span>
                <span style="color:var(--gold-bright);">HD 4K ARCHIVE</span>
              </div>
            </div>
            <p style="color:var(--ink-body);margin:0 0 18px;">${escapeHtml(v.summary)}</p>
            <button type="button" class="btn btn-gold btn-sm" data-open-modal="inquiryModal" data-product="${escapeHtml(v.title)}">Request Full Test Footage & Quote</button>
          `);
        });
      });
    };

    sideMount.innerHTML = cats.map((c) => `
      <div class="cat-group">
        <button type="button" class="cat-trigger ${c === activeCat ? 'active' : ''}" data-vcat="${escapeHtml(c)}">
          <span>${escapeHtml(c)}</span><span>›</span>
        </button>
      </div>
    `).join('');

    qsa('.cat-trigger', sideMount).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.vcat;
        qsa('.cat-trigger', sideMount).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderVideos();
      });
    });

    renderVideos();
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooterAndModals();
    initHomePage();
    initProductsPage();
    initProductDetailPage();
    initAboutPage();
    initServicePage();
    initNewsPage();
    initVideosPage();
    initRevealAndCounters();
  });
})();
