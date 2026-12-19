// Shared application logic for all IndEx pages
(function () {
  const CART_KEY = "index_cart_v1";
  const LANG_KEY = "index_lang_v1";
  const BANNER_KEY = "index_banner_closed_v1";

  // 1. Announcement Bar Dismissal
  const announcementBar = document.getElementById("announcement-bar");
  const closeAnnouncementBtn = document.getElementById("close-announcement");
  if (announcementBar) {
    if (sessionStorage.getItem(BANNER_KEY) === "true") {
      announcementBar.classList.add("hidden");
    }
    if (closeAnnouncementBtn) {
      closeAnnouncementBtn.addEventListener("click", () => {
        announcementBar.classList.add("hidden");
        sessionStorage.setItem(BANNER_KEY, "true");
      });
    }
  }

  // 2. Accessible Courses Dropdown (Desktop Click + Keyboard + Outside Click)
  const coursesDropdownBtn = document.getElementById("courses-dropdown-btn");
  const coursesDropdownMenu = document.getElementById("courses-dropdown-menu");
  if (coursesDropdownBtn && coursesDropdownMenu) {
    const closeDropdown = () => {
      coursesDropdownMenu.classList.add("opacity-0", "invisible");
      coursesDropdownMenu.classList.remove("opacity-100", "visible");
      coursesDropdownBtn.setAttribute("aria-expanded", "false");
    };
    const openDropdown = () => {
      coursesDropdownMenu.classList.remove("opacity-0", "invisible");
      coursesDropdownMenu.classList.add("opacity-100", "visible");
      coursesDropdownBtn.setAttribute("aria-expanded", "true");
    };

    coursesDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = coursesDropdownBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) closeDropdown();
      else openDropdown();
    });

    document.addEventListener("click", (e) => {
      if (!coursesDropdownMenu.contains(e.target) && e.target !== coursesDropdownBtn) {
        closeDropdown();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDropdown();
    });

    coursesDropdownMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDropdown);
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
      const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
      if (icon) icon.textContent = isHidden ? "menu" : "close";
      if (!isHidden) {
        syncNavPills(false);
      }
    });
  }

  // 3b. Tab Pill Glide Navigation (Primary Desktop & Mobile Nav only)
  const NAV_PREV_KEY = "index_nav_prev_key";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getActiveNavKey() {
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "about.html") return "about";
    if (path === "contact.html") return "contact";
    if (path.startsWith("course-")) return "courses";
    if (window.location.hash === "#catalog") return "courses";
    return "home";
  }

  function positionPill(track, key, animate) {
    const indicator = track.querySelector(".nav-pill-indicator");
    const target = track.querySelector(`[data-nav-key="${key}"]`);
    if (!indicator || !target || track.offsetParent === null) return false;

    const x = target.offsetLeft;
    const y = target.offsetTop;
    const w = target.offsetWidth;
    const h = target.offsetHeight;
    const shouldAnimate = animate && !reducedMotionQuery.matches;

    if (!shouldAnimate) {
      indicator.classList.add("is-instant");
    } else {
      indicator.classList.remove("is-instant");
    }

    indicator.style.width = `${w}px`;
    indicator.style.height = `${h}px`;
    indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    indicator.classList.add("is-ready");

    if (!shouldAnimate) {
      void indicator.offsetWidth;
      indicator.classList.remove("is-instant");
    }
    return true;
  }

  function setActiveNavClasses(activeKey) {
    document.querySelectorAll(".nav-pill-track").forEach((track) => {
      track.querySelectorAll("[data-nav-key]").forEach((item) => {
        const isActive = item.dataset.navKey === activeKey;
        item.classList.toggle("is-active", isActive);
        if (item.tagName === "A") {
          if (isActive) item.setAttribute("aria-current", "page");
          else item.removeAttribute("aria-current");
        }
      });
    });
  }

  function syncNavPills(animate, fromKey) {
    const activeKey = getActiveNavKey();
    setActiveNavClasses(activeKey);

    document.querySelectorAll(".nav-pill-track").forEach((track) => {
      if (fromKey && fromKey !== activeKey && !reducedMotionQuery.matches) {
        if (positionPill(track, fromKey, false)) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              positionPill(track, activeKey, true);
            });
          });
          return;
        }
      }
      positionPill(track, activeKey, animate);
    });
  }

  // Initial load: glide from previous page's nav item if navigating across pages
  const prevNavKey = sessionStorage.getItem(NAV_PREV_KEY);
  sessionStorage.removeItem(NAV_PREV_KEY);
  syncNavPills(false, prevNavKey);

  // Reposition after fonts finish loading so pill width matches final webfont metrics
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncNavPills(false);
    });
  }

  // Record current active key before navigating to another page, and glide on in-page clicks
  document.querySelectorAll('.nav-pill-track a[data-nav-key], #courses-dropdown-menu a').forEach((link) => {
    link.addEventListener("click", () => {
      const currentKey = getActiveNavKey();
      sessionStorage.setItem(NAV_PREV_KEY, currentKey);
      const targetKey = link.dataset.navKey || "courses";
      if (link.getAttribute("href")?.startsWith("#")) {
        setActiveNavClasses(targetKey);
        document.querySelectorAll(".nav-pill-track").forEach((track) => {
          positionPill(track, targetKey, true);
        });
      }
      if (mobileMenu && !mobileMenu.classList.contains("hidden") && mobileMenuBtn) {
        mobileMenu.classList.add("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = "menu";
      }
    });
  });

  window.addEventListener("hashchange", () => syncNavPills(true));
  window.addEventListener("popstate", () => syncNavPills(true));
  window.addEventListener("pageshow", () => {
    const bfPrev = sessionStorage.getItem(NAV_PREV_KEY);
    sessionStorage.removeItem(NAV_PREV_KEY);
    syncNavPills(Boolean(bfPrev), bfPrev);
  });

  let navResizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(navResizeTimer);
    navResizeTimer = setTimeout(() => syncNavPills(false), 60);
  });

  // 4. Synchronized Language Switchers (Header + Footer)
  const langBtn = document.getElementById("lang-btn");
  const langMenu = document.getElementById("lang-menu");
  const footerLangBtn = document.getElementById("footer-lang-btn");
  const footerLangMenu = document.getElementById("footer-lang-menu");
  const footerLangLabel = document.getElementById("footer-lang-label");
  const langLabel = document.getElementById("lang-label");

  const LANG_CODES = {
    English: "en",
    "Español": "es",
    "Français": "fr",
    Deutsch: "de"
  };

  function applyLanguage(lang) {
    if (!lang) return;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = LANG_CODES[lang] || "en";
    if (langLabel) langLabel.textContent = lang;
    if (footerLangLabel) footerLangLabel.textContent = lang;
    document.querySelectorAll(".lang-option").forEach((opt) => {
      const isActive = opt.dataset.lang === lang;
      opt.classList.toggle("font-bold", isActive);
      opt.classList.toggle("text-[#6D28D2]", isActive);
    });
  }

  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang) applyLanguage(savedLang);

  function bindLangDropdown(btn, menu) {
    if (!btn || !menu) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willShow = menu.classList.contains("hidden");
      if (langMenu) langMenu.classList.add("hidden");
      if (footerLangMenu) footerLangMenu.classList.add("hidden");
      if (willShow) {
        menu.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  bindLangDropdown(langBtn, langMenu);
  bindLangDropdown(footerLangBtn, footerLangMenu);

  document.querySelectorAll(".lang-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.dataset.lang);
      if (langMenu) langMenu.classList.add("hidden");
      if (footerLangMenu) footerLangMenu.classList.add("hidden");
      if (langBtn) langBtn.setAttribute("aria-expanded", "false");
      if (footerLangBtn) footerLangBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", () => {
    if (langMenu) langMenu.classList.add("hidden");
    if (footerLangMenu) footerLangMenu.classList.add("hidden");
  });

  // 5. Shopping Cart Drawer (Persisted in localStorage)
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartUI();
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function renderCartUI() {
    const cart = getCart();
    const badge = document.getElementById("cart-count-badge");
    const itemsEl = document.getElementById("cart-items");
    const emptyEl = document.getElementById("cart-empty");
    const subtotalEl = document.getElementById("cart-subtotal");
    const footerEl = document.getElementById("cart-drawer-footer");

    if (badge) {
      badge.textContent = String(cart.length);
      badge.classList.toggle("hidden", cart.length === 0);
    }

    if (!itemsEl || !emptyEl || !subtotalEl || !footerEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      footerEl.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    footerEl.classList.remove("hidden");

    let total = 0;
    itemsEl.innerHTML = cart
      .map((item) => {
        total += Number(item.price) || 0;
        return `
          <div class="flex items-start justify-between gap-3 p-3 border border-[#D1D7DC] rounded-lg bg-[#F7F9FA]">
            <div class="min-w-0">
              <p class="text-sm font-bold text-[#1C1D1F] leading-snug">${escapeHtml(item.title)}</p>
              <p class="text-xs text-[#6A6F73] mt-0.5">${escapeHtml(item.instructor || "IndEx Faculty")}</p>
              <p class="text-sm font-bold text-[#6D28D2] mt-1">${formatINR(item.price)}</p>
            </div>
            <button type="button" class="remove-cart-item text-xs text-[#6A6F73] hover:text-[#BA1A1A] font-medium shrink-0 px-2 py-1" data-id="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.title)}">
              Remove
            </button>
          </div>
        `;
      })
      .join("");

    subtotalEl.textContent = formatINR(total);

    itemsEl.querySelectorAll(".remove-cart-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCart = getCart().filter((c) => c.id !== btn.dataset.id);
        saveCart(nextCart);
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    drawer.classList.remove("hidden");
    renderCartUI();
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (drawer) drawer.classList.add("hidden");
  }

  document.querySelectorAll("[data-open-cart]").forEach((btn) => {
    btn.addEventListener("click", openCartDrawer);
  });

  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartBackdrop = document.getElementById("cart-backdrop");
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (!addBtn) return;
    e.preventDefault();
    e.stopPropagation();

    const id = addBtn.dataset.courseId;
    const title = addBtn.dataset.courseTitle;
    const price = Number(addBtn.dataset.coursePrice || 0);
    const instructor = addBtn.dataset.courseInstructor || "IndEx Faculty";

    const cart = getCart();
    if (!cart.some((item) => item.id === id)) {
      cart.push({ id, title, price, instructor });
      saveCart(cart);
    }
    openCartDrawer();
  });

  renderCartUI();

  // 6. Auth Modal (Log in / Sign up)
  const authModal = document.getElementById("auth-modal");
  const authCloseBtn = document.getElementById("auth-close-btn");
  const authTitle = document.getElementById("auth-modal-title");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authNameGroup = document.getElementById("auth-name-group");
  const authNameInput = document.getElementById("auth-name");
  const authForm = document.getElementById("auth-form");
  const authFeedback = document.getElementById("auth-feedback");

  function openAuthModal(mode) {
    if (!authModal) return;
    const isSignup = mode === "signup";
    if (authTitle) authTitle.textContent = isSignup ? "Create your IndEx account" : "Log in to IndEx";
    if (authSubmitBtn) authSubmitBtn.textContent = isSignup ? "Sign up" : "Log in";
    if (authNameGroup) authNameGroup.classList.toggle("hidden", !isSignup);
    if (authNameInput) authNameInput.required = isSignup;
    if (authFeedback) authFeedback.classList.add("hidden");
    authModal.classList.remove("hidden");
  }

  function closeAuthModal() {
    if (authModal) authModal.classList.add("hidden");
  }

  document.querySelectorAll("[data-open-auth]").forEach((btn) => {
    btn.addEventListener("click", () => openAuthModal(btn.dataset.openAuth));
  });

  if (authCloseBtn) authCloseBtn.addEventListener("click", closeAuthModal);
  if (authModal) {
    authModal.addEventListener("click", (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }

  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (authFeedback) {
        authFeedback.classList.remove("hidden");
        authFeedback.textContent = "Account portal demo: authentication backend is not connected yet. Use the Contact page to request course enrollment.";
      }
    });
  }

  // 7. Legal / Support Info Modal (Terms, Privacy, Help)
  const infoModal = document.getElementById("info-modal");
  const infoTitle = document.getElementById("info-modal-title");
  const infoBody = document.getElementById("info-modal-body");
  const infoCloseBtn = document.getElementById("info-close-btn");

  const INFO_COPY = {
    help: {
      title: "Help & Support",
      body: "Need help choosing a textile course or accessing study sheets? Reach our instructors Monday–Saturday, 9:00 AM–6:00 PM IST at support@indextextile.com or visit the Contact page."
    },
    terms: {
      title: "Terms of Service",
      body: "All IndEx courses include single-learner lifetime access to recorded modules, downloadable costing sheets, and industrial CAD worksheets. Course materials may not be redistributed commercially."
    },
    privacy: {
      title: "Privacy Policy",
      body: "IndEx collects only the contact details you submit in our inquiry forms to respond to admissions and technical training questions. We never sell or share learner data with third-party marketers."
    }
  };

  document.querySelectorAll("[data-open-info]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const key = link.dataset.openInfo;
      const content = INFO_COPY[key];
      if (!content || !infoModal) return;
      if (infoTitle) infoTitle.textContent = content.title;
      if (infoBody) infoBody.textContent = content.body;
      infoModal.classList.remove("hidden");
    });
  });

  if (infoCloseBtn) {
    infoCloseBtn.addEventListener("click", () => infoModal.classList.add("hidden"));
  }
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) infoModal.classList.add("hidden");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCartDrawer();
      closeAuthModal();
      if (infoModal) infoModal.classList.add("hidden");
    }
  });

  // 8. Global Search Bar Handler (Filters on index.html or navigates to index.html?q=...#catalog)
  document.querySelectorAll(".global-search-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const query = input ? input.value.trim() : "";
      if (typeof window.applyCatalogFilter === "function") {
        window.applyCatalogFilter("all", query);
        const catalogEl = document.getElementById("catalog");
        if (catalogEl) catalogEl.scrollIntoView({ behavior: "smooth" });
      } else {
        const target = query
          ? `index.html?q=${encodeURIComponent(query)}#catalog`
          : "index.html#catalog";
        window.location.href = target;
      }
    });
  });
})();
