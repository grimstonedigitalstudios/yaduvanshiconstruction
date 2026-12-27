/* Yaduvanshi Construction — Minimal Frontend Interactivity */

(function () {
  "use strict";

  const header = document.getElementById("header");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const unitCards = document.querySelectorAll(".unit-card");
  const enquireButtons = document.querySelectorAll("[data-enquire]");
  const interestInput = document.getElementById("interest");
  const enquiryForm = document.getElementById("enquiry-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header scroll state
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Mobile menu toggle
  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // Unit category filter
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selected = button.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      unitCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.hidden = !shouldShow;
      });
    });
  });

  // Pre-fill enquiry form from project/unit buttons
  enquireButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const topic = button.getAttribute("data-enquire") || "";
      if (interestInput) {
        interestInput.value = topic;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      window.setTimeout(function () {
        if (interestInput) {
          interestInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Frontend-only enquiry form validation & confirmation
  if (enquiryForm && formStatus) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const fullName = enquiryForm.fullName.value.trim();
      const phone = enquiryForm.phone.value.trim();
      const digitsOnly = phone.replace(/\D/g, "");

      formStatus.classList.remove("is-error", "is-success");

      if (!fullName) {
        formStatus.textContent = "Please enter your full name before submitting.";
        formStatus.classList.add("is-error");
        enquiryForm.fullName.focus();
        return;
      }

      if (digitsOnly.length < 10) {
        formStatus.textContent = "Please enter a valid 10-digit phone number.";
        formStatus.classList.add("is-error");
        enquiryForm.phone.focus();
        return;
      }

      const interest = enquiryForm.interest.value.trim();
      const subjectLabel = interest ? " for " + interest : "";

      formStatus.textContent =
        "Thank you, " +
        fullName +
        ". Your enquiry" +
        subjectLabel +
        " has been recorded in this frontend preview. (Contact phone update pending: 84XXXXXXX2.)";
      formStatus.classList.add("is-success");
      enquiryForm.reset();
    });
  }

  // Subtle reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
