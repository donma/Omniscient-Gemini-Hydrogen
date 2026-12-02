/**
 * Template 021: Local Farm (山霧谷小農)
 * Main interactive behaviors: Left mobile drawer, FAQ accordion, Filter tabs, Form feedback.
 */
(function () {
  "use strict";

  // 1. Left Mobile Navigation Drawer
  const hamburger = document.getElementById("hamburgerBtn");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerCloseBtn");

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    if (hamburger) hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (hamburger) hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (hamburger) hamburger.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  if (drawer) {
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 3. Portfolio / Blog Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const filterTargets = document.querySelectorAll("[data-category]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      filterTargets.forEach(function (el) {
        if (target === "all" || el.getAttribute("data-category") === target) {
          el.style.display = "";
        } else {
          el.style.display = "none";
        }
      });
    });
  });

  // 4. Demo Form Submission Feedback (Booking & Contact)
  const demoForms = document.querySelectorAll("form[data-demo-form]");
  demoForms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const feedback = form.querySelector(".form-feedback");
      if (feedback) {
        feedback.classList.add("visible");
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  });
})();
