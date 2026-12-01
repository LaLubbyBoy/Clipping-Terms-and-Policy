/**
 * LALUBBYCLIPPER — Official Legal Portal Scripts
 * Pure Vanilla JavaScript (zero external dependencies).
 * Handles:
 *  1. Direct URL hash routing (#terms, #privacy, #contact, and subsection anchors)
 *  2. Smooth scrolling with sticky-header offset compensation
 *  3. Scroll-spy active state for top navigation and legal ToC links
 *  4. Accessible mobile navigation drawer and mobile ToC toggles
 *  5. Copy-to-clipboard utilities for direct legal URLs and contact email
 *  6. Dynamic copyright year and Back to Top control
 */

(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  var mobileNavDrawer = document.getElementById("mobile-nav-drawer");
  var backToTopBtn = document.getElementById("back-to-top-btn");
  var copyEmailBtn = document.getElementById("copy-email-btn");
  var contactEmailValue = document.getElementById("contact-email-value");
  var currentYearEl = document.getElementById("current-year");
  var toastEl = document.getElementById("toast-message");

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc-link"));
  var trackedSections = ["home", "terms", "privacy", "contact"]
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  var toastTimer = null;

  /* 1. Dynamic Current Year */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Toast Feedback Helper */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  /* 3. Sticky Header Offset & Smooth Scroll */
  function getHeaderOffset() {
    return header ? header.getBoundingClientRect().height + 8 : 76;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToSectionById(id, updateHash) {
    if (!id) return;
    var cleanId = id.replace(/^#/, "");
    var target = document.getElementById(cleanId);
    if (!target) return;

    var offset = getHeaderOffset();
    var targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset;
    var finalTop = Math.max(0, targetTop);

    window.scrollTo({
      top: finalTop,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });

    if (updateHash && window.location.hash !== "#" + cleanId) {
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", "#" + cleanId);
      } else {
        window.location.hash = "#" + cleanId;
      }
    }

    updateActiveNavForId(cleanId);
  }

  /* 4. Handle Initial Hash / Refresh / Query Parameter Routing */
  function handleIncomingRoute() {
    var hash = window.location.hash ? window.location.hash.slice(1) : "";

    if (!hash && window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var sectionParam = params.get("section");
      if (sectionParam === "terms" || sectionParam === "privacy" || sectionParam === "contact") {
        hash = sectionParam;
      }
    }

    if (hash && document.getElementById(hash)) {
      // Delay slightly to ensure layout and fonts are measured accurately
      window.requestAnimationFrame(function () {
        window.setTimeout(function () {
          scrollToSectionById(hash, false);
        }, 40);
      });
    }
  }

  window.addEventListener("load", handleIncomingRoute);
  window.addEventListener("hashchange", function () {
    var hash = window.location.hash ? window.location.hash.slice(1) : "";
    if (hash && document.getElementById(hash)) {
      scrollToSectionById(hash, false);
    }
  });

  /* 5. Mobile Navigation Drawer */
  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuToggle || !mobileNavDrawer) return;
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileNavDrawer.hidden = !isOpen;
  }

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener("click", function () {
      var isCurrentlyOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isCurrentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileNavDrawer.hidden) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
    });
  }

  /* 6. Intercept Internal Anchor Links for Reliable Offset Scrolling */
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var href = link.getAttribute("href");
    if (!href || href === "#") return;

    var targetId = href.slice(1);
    if (!document.getElementById(targetId)) return;

    event.preventDefault();
    setMobileMenuOpen(false);
    scrollToSectionById(targetId, true);
  });

  /* 7. Mobile Table of Contents Expand / Collapse */
  var tocToggles = Array.prototype.slice.call(document.querySelectorAll(".toc-mobile-toggle"));
  tocToggles.forEach(function (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var listId = toggleBtn.getAttribute("aria-controls");
      var listEl = listId ? document.getElementById(listId) : null;
      var panelEl = toggleBtn.closest(".toc-panel");
      if (!listEl) return;

      var isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      var nextState = !isExpanded;

      toggleBtn.setAttribute("aria-expanded", String(nextState));
      toggleBtn.textContent = nextState ? "Hide sections" : "Show sections";
      listEl.classList.toggle("is-open", nextState);
      if (panelEl) {
        panelEl.classList.toggle("is-expanded", nextState);
      }
    });
  });

  /* 8. Scroll-Spy for Active Nav & Sub-section ToC */
  function updateActiveNavForId(activeId) {
    var topSectionId = activeId;
    if (activeId.indexOf("terms-") === 0) {
      topSectionId = "terms";
    } else if (activeId.indexOf("privacy-") === 0) {
      topSectionId = "privacy";
    }

    navLinks.forEach(function (link) {
      var target = link.getAttribute("data-nav-target");
      link.classList.toggle("is-active", target === topSectionId);
    });

    tocLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + activeId);
    });
  }

  var allClauses = Array.prototype.slice.call(document.querySelectorAll(".legal-clause"));

  function onScrollUpdate() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    var offset = getHeaderOffset() + 32;
    var currentSectionId = "home";

    for (var i = 0; i < trackedSections.length; i++) {
      var sec = trackedSections[i];
      if (sec.offsetTop - offset <= scrollY) {
        currentSectionId = sec.id;
      }
    }

    var activeClauseId = "";
    for (var j = 0; j < allClauses.length; j++) {
      var clause = allClauses[j];
      if (clause.offsetTop - offset - 20 <= scrollY) {
        activeClauseId = clause.id;
      }
    }

    navLinks.forEach(function (link) {
      var target = link.getAttribute("data-nav-target");
      link.classList.toggle("is-active", target === currentSectionId);
    });

    tocLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("is-active", Boolean(activeClauseId && href === "#" + activeClauseId));
    });
  }

  var scrollTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(function () {
          onScrollUpdate();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  onScrollUpdate();

  /* 9. Copy Direct Legal URLs & Contact Email */
  function copyTextToClipboard(text, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMessage);
        })
        .catch(function () {
          fallbackCopyText(text, successMessage);
        });
    } else {
      fallbackCopyText(text, successMessage);
    }
  }

  function fallbackCopyText(text, successMessage) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch (_err) {
      showToast("Copy unavailable in this browser.");
    }
    document.body.removeChild(textarea);
  }

  var copyUrlButtons = Array.prototype.slice.call(document.querySelectorAll(".copy-url-btn"));
  copyUrlButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var hash = btn.getAttribute("data-copy-hash") || "#terms";
      var baseUrl = window.location.href.split("#")[0];
      var fullUrl = baseUrl + hash;
      copyTextToClipboard(fullUrl, "Copied direct URL: " + hash);
    });
  });

  if (copyEmailBtn && contactEmailValue) {
    copyEmailBtn.addEventListener("click", function () {
      var emailText = contactEmailValue.textContent ? contactEmailValue.textContent.trim() : "";
      if (emailText) {
        copyTextToClipboard(emailText, "Contact information copied.");
      }
    });
  }

  /* 10. Back to Top Button */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", "#home");
      }
      updateActiveNavForId("home");
    });
  }
})();
