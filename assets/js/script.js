/* ==========================================================================
   TMU TECHNOLOGIES — SITE SCRIPT
   Modular vanilla JS. Each block owns one responsibility.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. PRELOADER
     ------------------------------------------------------------------------ */
  window.addEventListener("load", function () {
    var preloader = document.querySelector(".tmu-preloader");
    if (preloader) {
      setTimeout(function () {
        preloader.classList.add("hidden");
      }, 250);
    }
  });

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR — transparent over hero, solid on scroll
     ------------------------------------------------------------------------ */
  var navbar = document.querySelector(".tmu-navbar");
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }
  handleNavScroll();
  window.addEventListener("scroll", handleNavScroll, { passive: true });

  /* Close mobile menu on link click (Bootstrap collapse) */
  var navCollapse = document.getElementById("tmuNavbarContent");
  if (navCollapse) {
    var navLinks = navCollapse.querySelectorAll(".nav-link");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navCollapse.classList.contains("show") && window.bootstrap) {
          var collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
          collapseInstance.hide();
        }
      });
    });
  }

  /* Mark active nav link based on current page */
  (function setActiveNav() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".tmu-nav .nav-link").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === current || (current === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  })();

  /* ------------------------------------------------------------------------
     2. SCROLL-REVEAL — IntersectionObserver fade/slide-up
     ------------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     3. ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  var counters = document.querySelectorAll("[data-counter]");
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-counter"));
    var duration = 1600;
    var start = null;
    var decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals"), 10) : 0;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
      var value = eased * target;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString();
      }
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     4. BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 500) {
          backToTop.classList.add("show");
        } else {
          backToTop.classList.remove("show");
        }
      },
      { passive: true }
    );
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     5. CONTACT FORM — client-side validation + simulated submit
     ------------------------------------------------------------------------ */
  var contactForm = document.getElementById("tmuContactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("formStatus");

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        if (status) {
          status.textContent = "Please complete all required fields before sending.";
          status.className = "form-status show error";
        }
        return;
      }

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

      /* No backend is wired up — this simulates a successful handoff.
         Replace with a real endpoint (e.g. Cloudflare Pages Functions) in production. */
      setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        contactForm.classList.remove("was-validated");
        if (status) {
          status.textContent = "Message received. A TMU Technologies specialist will respond within one business day.";
          status.className = "form-status show success";
        }
      }, 900);
    });
  }

  /* ------------------------------------------------------------------------
     6. CAREERS — filter openings by department
     ------------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll("[data-job-filter]");
  var jobCards = document.querySelectorAll("[data-job-dept]");
  if (filterButtons.length && jobCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
          b.classList.remove("btn-gradient");
          b.classList.add("btn-outline-brand");
        });
        btn.classList.add("btn-gradient");
        btn.classList.remove("btn-outline-brand");

        var filter = btn.getAttribute("data-job-filter");
        jobCards.forEach(function (card) {
          if (filter === "all" || card.getAttribute("data-job-dept") === filter) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. CURRENT YEAR — footer copyright
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
