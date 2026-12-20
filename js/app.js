// Shared application logic for all IndEx pages
(function () {
  const CART_KEY = "index_cart_v1";
  const BANNER_KEY = "index_banner_closed_v1";
  const SITE_CONFIG = window.INDEX_CONFIG || {
    brandName: "IndEx",
    domain: "https://indextextile.com",
    supportEmail: "support@indextextile.com",
    phoneDisplay: "+91 98765 43210",
    whatsappNumber: "919876543210",
    operatingHours: "Mon - Sat: 9:00 AM - 6:00 PM IST"
  };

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

  // 2. Accessible Courses Dropdown (JS-Controlled Hover w/ 120ms Close Delay + Click + Keyboard)
  const coursesDropdownBtn = document.getElementById("courses-dropdown-btn");
  const coursesDropdownMenu = document.getElementById("courses-dropdown-menu");
  if (coursesDropdownBtn && coursesDropdownMenu) {
    const dropdownWrap = coursesDropdownBtn.parentElement;
    let dropdownCloseTimer = null;

    const closeDropdown = () => {
      clearTimeout(dropdownCloseTimer);
      coursesDropdownMenu.classList.add("opacity-0", "invisible");
      coursesDropdownMenu.classList.remove("opacity-100", "visible");
      coursesDropdownBtn.setAttribute("aria-expanded", "false");
    };
    const openDropdown = () => {
      clearTimeout(dropdownCloseTimer);
      coursesDropdownMenu.classList.remove("opacity-0", "invisible");
      coursesDropdownMenu.classList.add("opacity-100", "visible");
      coursesDropdownBtn.setAttribute("aria-expanded", "true");
    };
    const scheduleCloseDropdown = () => {
      clearTimeout(dropdownCloseTimer);
      dropdownCloseTimer = setTimeout(closeDropdown, 120);
    };

    if (dropdownWrap) {
      dropdownWrap.addEventListener("mouseenter", openDropdown);
      dropdownWrap.addEventListener("mouseleave", scheduleCloseDropdown);
    }

    coursesDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = coursesDropdownBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) closeDropdown();
      else openDropdown();
    });

    document.addEventListener("click", (e) => {
      if (!coursesDropdownMenu.contains(e.target) && !coursesDropdownBtn.contains(e.target)) {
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

  // 3a. Expandable Mobile Courses Sub-Menu
  const mobileCoursesBtn = document.getElementById("mobile-courses-btn");
  const mobileCoursesList = document.getElementById("mobile-courses-list");
  if (mobileCoursesBtn && mobileCoursesList) {
    mobileCoursesBtn.addEventListener("click", () => {
      const isHidden = mobileCoursesList.classList.toggle("hidden");
      mobileCoursesBtn.setAttribute("aria-expanded", String(!isHidden));
      const icon = mobileCoursesBtn.querySelector(".material-symbols-outlined");
      if (icon) icon.classList.toggle("rotate-180", !isHidden);
      syncNavPills(false);
    });
  }

  // 3b. Tab Pill Glide Navigation (Primary Desktop & Mobile Nav only)
  const NAV_PREV_KEY = "index_nav_prev_key";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getActiveNavKey() {
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "tools.html") return "tools";
    if (path === "about.html") return "about";
    if (path === "contact.html") return "contact";
    if (path.startsWith("course-")) return "courses";
    return "home";
  }

  function positionPill(track, key, animate) {
    const indicator = track.querySelector(".nav-pill-indicator");
    const target = track.querySelector(`[data-nav-key="${key}"]`);
    if (!indicator || !target || track.offsetParent === null) return false;

    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const x = targetRect.left - trackRect.left;
    const y = targetRect.top - trackRect.top;
    const w = targetRect.width;
    const h = targetRect.height;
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
  document.querySelectorAll('.nav-pill-track a[data-nav-key], #courses-dropdown-menu a, #mobile-courses-list a').forEach((link) => {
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

  // 4. Hydrate Centralized Site Contact Config (window.INDEX_CONFIG)
  document.querySelectorAll("[data-site-email]").forEach((el) => {
    if (el.tagName === "A") el.href = `mailto:${SITE_CONFIG.supportEmail}`;
    if (el.dataset.siteEmail !== "href-only") el.textContent = SITE_CONFIG.supportEmail;
  });

  document.querySelectorAll("[data-site-phone]").forEach((el) => {
    const telHref = "tel:" + SITE_CONFIG.phoneDisplay.replace(/\s+/g, "");
    if (el.tagName === "A") el.href = telHref;
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  document.querySelectorAll("[data-site-whatsapp]").forEach((el) => {
    if (el.tagName === "A") el.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  });

  document.querySelectorAll("[data-site-phone-inline]").forEach((el) => {
    el.textContent = `${SITE_CONFIG.phoneDisplay} • Immediate Support`;
  });

  document.querySelectorAll("[data-site-hours]").forEach((el) => {
    el.textContent = SITE_CONFIG.operatingHours;
  });

  // 4b. Screen-Reader Live Region Announcer
  let srAnnouncer = document.getElementById("sr-announcer");
  if (!srAnnouncer) {
    srAnnouncer = document.createElement("div");
    srAnnouncer.id = "sr-announcer";
    srAnnouncer.className = "sr-only";
    srAnnouncer.setAttribute("aria-live", "polite");
    srAnnouncer.setAttribute("aria-atomic", "true");
    document.body.appendChild(srAnnouncer);
  }

  let srTimer = null;
  window.announceSR = function (message) {
    if (!srAnnouncer || !message) return;
    srAnnouncer.textContent = "";
    clearTimeout(srTimer);
    srTimer = setTimeout(() => {
      srAnnouncer.textContent = String(message);
    }, 30);
  };

  // 4c. Reusable Accessible Dialog Controller (Focus Trap, Scroll Lock, Focus Restore)
  const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled]):not([type='hidden'])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])"
  ].join(", ");

  const dialogStack = [];
  const dialogTriggers = new WeakMap();

  function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden"
    );
  }

  window.openDialog = function (dialogEl, triggerEl) {
    if (!dialogEl) return;
    const isAlreadyOpen = dialogStack.includes(dialogEl);
    if (!isAlreadyOpen) {
      dialogTriggers.set(dialogEl, triggerEl || document.activeElement);
      dialogStack.push(dialogEl);
    }
    dialogEl.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");

    requestAnimationFrame(() => {
      const focusables = getFocusableElements(dialogEl);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        if (!dialogEl.hasAttribute("tabindex")) dialogEl.setAttribute("tabindex", "-1");
        dialogEl.focus();
      }
    });
  };

  window.closeDialog = function (dialogEl) {
    if (!dialogEl || dialogEl.classList.contains("hidden")) return;
    dialogEl.classList.add("hidden");

    const idx = dialogStack.indexOf(dialogEl);
    if (idx !== -1) dialogStack.splice(idx, 1);

    if (dialogStack.length === 0) {
      document.body.classList.remove("overflow-hidden");
    }

    const trigger = dialogTriggers.get(dialogEl);
    dialogTriggers.delete(dialogEl);
    if (trigger && typeof trigger.focus === "function" && document.contains(trigger)) {
      trigger.focus();
    }
  };

  document.addEventListener("keydown", (e) => {
    if (dialogStack.length === 0) return;
    const activeDialog = dialogStack[dialogStack.length - 1];

    if (e.key === "Escape") {
      e.preventDefault();
      window.closeDialog(activeDialog);
      return;
    }

    if (e.key === "Tab") {
      const focusables = getFocusableElements(activeDialog);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !activeDialog.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !activeDialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  // 5. Shopping Cart Drawer (Persisted in localStorage)
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }
  window.INDEX_GET_CART = getCart;

  function syncAddCartButtons(cart) {
    const idsInCart = new Set(cart.map((item) => item.id));
    document.querySelectorAll("[data-add-cart]").forEach((btn) => {
      const labelSpan = btn.querySelector("span:not(.material-symbols-outlined)");
      if (!btn.dataset.originalLabel) {
        btn.dataset.originalLabel = (labelSpan ? labelSpan.textContent : btn.textContent).trim();
      }
      const inCart = idsInCart.has(btn.dataset.courseId);
      const nextText = inCart ? "In Cart ✓" : btn.dataset.originalLabel;
      if (labelSpan) labelSpan.textContent = nextText;
      else btn.textContent = nextText;
      btn.setAttribute("aria-pressed", String(inCart));
    });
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
    syncAddCartButtons(cart);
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
          <div class="flex items-start justify-between gap-3 p-3 border border-border rounded-lg bg-surface-subtle">
            <div class="min-w-0">
              <p class="text-sm font-bold text-on-surface leading-snug">${escapeHtml(item.title)}</p>
              <p class="text-xs text-muted mt-0.5">${escapeHtml(item.instructor || "IndEx Faculty")}</p>
              <p class="text-sm font-bold text-primary mt-1">${formatINR(item.price)}</p>
            </div>
            <button type="button" class="remove-cart-item text-xs text-muted hover:text-error font-medium shrink-0 px-2 py-1" data-id="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.title)}">
              Remove
            </button>
          </div>
        `;
      })
      .join("");

    subtotalEl.textContent = formatINR(total);

    itemsEl.querySelectorAll(".remove-cart-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const currentCart = getCart();
        const removed = currentCart.find((c) => c.id === btn.dataset.id);
        const nextCart = currentCart.filter((c) => c.id !== btn.dataset.id);
        saveCart(nextCart);
        if (removed) {
          window.announceSR(`Removed ${removed.title} from cart`);
        }
        const closeBtn = document.getElementById("cart-close-btn");
        if (nextCart.length === 0 && closeBtn) closeBtn.focus();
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

  const cartDrawer = document.getElementById("cart-drawer");

  function openCartDrawer(triggerEl) {
    if (!cartDrawer) return;
    renderCartUI();
    window.openDialog(cartDrawer, triggerEl);
  }

  function closeCartDrawer() {
    if (cartDrawer) window.closeDialog(cartDrawer);
  }

  document.querySelectorAll("[data-open-cart]").forEach((btn) => {
    btn.addEventListener("click", () => openCartDrawer(btn));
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
      window.announceSR(`Added ${title} to cart`);
    } else {
      window.announceSR(`${title} is already in your cart`);
    }
    openCartDrawer(addBtn);
  });

  renderCartUI();

  // 6. Student Portal Modal (Honest Early-Access Waitlist — No Password Collection)
  const authModal = document.getElementById("auth-modal");
  const authCloseBtn = document.getElementById("auth-close-btn");
  const authForm = document.getElementById("auth-form");
  const portalEmailInput = document.getElementById("portal-notify-email");
  const authFeedback = document.getElementById("auth-feedback");
  const portalMailtoLink = document.getElementById("portal-mailto-link");

  function openAuthModal(_mode, triggerEl) {
    if (!authModal) return;
    if (authFeedback) authFeedback.classList.add("hidden");
    if (portalMailtoLink) portalMailtoLink.classList.add("hidden");
    window.openDialog(authModal, triggerEl);
  }

  function closeAuthModal() {
    if (authModal) window.closeDialog(authModal);
  }

  document.querySelectorAll("[data-open-auth]").forEach((btn) => {
    btn.addEventListener("click", () => openAuthModal(btn.dataset.openAuth, btn));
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
      const email = portalEmailInput ? portalEmailInput.value.trim() : "";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (authFeedback) {
          authFeedback.classList.remove("hidden");
          authFeedback.textContent = "Please enter a valid email address to request cohort portal access.";
        }
        return;
      }

      if (authFeedback) {
        authFeedback.classList.remove("hidden");
        authFeedback.textContent = `Request prepared for ${email}. Click "Send Access Request" below or contact admissions directly.`;
      }
      if (portalMailtoLink) {
        const subject = `[${SITE_CONFIG.brandName} Student Portal] Cohort Access Request`;
        const body = `Hi ${SITE_CONFIG.brandName} team,\n\nPlease notify me when live cohort LMS portal access opens.\nEmail: ${email}`;
        portalMailtoLink.href = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        portalMailtoLink.classList.remove("hidden");
      }
      window.announceSR("Student portal access request prepared.");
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
      body: `Need help choosing a textile course or accessing study sheets? Reach our instructors ${SITE_CONFIG.operatingHours} at ${SITE_CONFIG.supportEmail} or visit the Contact page.`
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
      window.openDialog(infoModal, link);
    });
  });

  if (infoCloseBtn) {
    infoCloseBtn.addEventListener("click", () => window.closeDialog(infoModal));
  }
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) window.closeDialog(infoModal);
    });
  }

  // 8. Global Search Bar Handler (Routes directly to best-matching course page or learning areas)
  const COURSE_SEARCH_INDEX = [
    { url: "course-cad.html", keywords: "cad design dobby jacquard weave draft peg plan loom" },
    { url: "course-weaving.html", keywords: "weaving airjet rapier shuttle loom weft stops efficiency nozzle" },
    { url: "course-fibres.html", keywords: "fibres fiber yarn count ne nm tex denier spinning uster twist cotton polyester" },
    { url: "course-costing.html", keywords: "costing gsm analysis fabric teardown reed denting epi ppi export quotation" },
    { url: "course-planning.html", keywords: "production planning warping sizing beam scheduling allocation mill" },
    { url: "course-quality.html", keywords: "processing wet dyeing defects quality qa 4-point inspection iso aql" }
  ];

  document.querySelectorAll(".global-search-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (mobileMenu && !mobileMenu.classList.contains("hidden") && mobileMenuBtn) {
        mobileMenu.classList.add("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = "menu";
      }
      const input = form.querySelector("input");
      const query = input ? input.value.trim().toLowerCase() : "";

      if (query) {
        if (query.includes("calculator") || query.includes("converter") || query.includes("tool")) {
          window.location.href = "tools.html";
          return;
        }
        const terms = query.split(/\s+/).filter(Boolean);
        let bestMatch = null;
        let bestScore = 0;
        COURSE_SEARCH_INDEX.forEach((entry) => {
          const score = terms.reduce((acc, term) => acc + (entry.keywords.includes(term) ? 1 : 0), 0);
          if (score > bestScore) {
            bestScore = score;
            bestMatch = entry;
          }
        });
        if (bestMatch) {
          sessionStorage.setItem(NAV_PREV_KEY, getActiveNavKey());
          window.location.href = bestMatch.url;
          return;
        }
      }

      const learningAreas = document.getElementById("learning-areas");
      if (learningAreas) {
        learningAreas.scrollIntoView({ behavior: "smooth" });
        window.announceSR("Showing all six IndEx course domains.");
      } else {
        window.location.href = "index.html#learning-areas";
      }
    });
  });
  // 9. Smooth Image Reveal (zero-flicker cached check + decode() + error fallback)
  function revealImage(img) {
    img.classList.add("is-loaded");
    const frame = img.closest(".img-frame");
    if (frame) frame.classList.add("is-loaded");
  }

  function decodeAndReveal(img) {
    if (typeof img.decode === "function") {
      img.decode().catch(() => {}).then(() => revealImage(img));
    } else {
      revealImage(img);
    }
  }

  function initSmoothImages() {
    document.querySelectorAll("img.img-smooth").forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        revealImage(img);
        return;
      }
      img.addEventListener("load", () => decodeAndReveal(img), { once: true });
      img.addEventListener("error", () => revealImage(img), { once: true });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSmoothImages);
  } else {
    initSmoothImages();
  }
})();
