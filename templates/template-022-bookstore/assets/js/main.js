/* ==========================================================================
   Template 022 — Bookstore Interactive Scripts (紙頁書房)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Right Mobile Drawer Navigation
  const openBtn = document.querySelector("[data-drawer-open]");
  const closeBtn = document.querySelector("[data-drawer-close]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const backdrop = document.querySelector("[data-drawer-backdrop]");

  function setDrawerState(isOpen) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    if (openBtn) openBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (openBtn) {
    openBtn.addEventListener("click", () => setDrawerState(true));
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", () => setDrawerState(false));
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => setDrawerState(false));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerState(false);
  });

  // 2. Knowledge Hub Search & Topic Filter (index.html & services.html)
  const hubSearchForm = document.querySelector("[data-hub-search-form]");
  const hubSearchInput = document.querySelector("[data-hub-search-input]");
  const hubFeedback = document.querySelector("[data-hub-feedback]");
  const topicPills = document.querySelectorAll("[data-topic-filter]");
  const shelfCards = document.querySelectorAll("[data-shelf-topic]");

  function applyShelfFilter(keyword, topicKey) {
    if (!shelfCards.length) return;
    let matchCount = 0;
    const normalized = (keyword || "").trim().toLowerCase();

    shelfCards.forEach((card) => {
      const cardTopic = (card.getAttribute("data-shelf-topic") || "").toLowerCase();
      const cardText = (card.textContent || "").toLowerCase();
      const matchesTopic = !topicKey || topicKey === "all" || cardTopic.includes(topicKey.toLowerCase());
      const matchesQuery = !normalized || cardText.includes(normalized);
      const isMatch = matchesTopic && matchesQuery;

      card.classList.toggle("is-highlighted", isMatch && (Boolean(normalized) || (topicKey && topicKey !== "all")));
      card.style.display = isMatch ? "" : "none";
      if (isMatch) matchCount += 1;
    });

    if (hubFeedback) {
      if (matchCount === 0) {
        hubFeedback.textContent = "目前館藏索引無完全相符書架，請改試「建築」、「設計」或「獨立出版」關鍵字。";
      } else if (normalized || (topicKey && topicKey !== "all")) {
        hubFeedback.textContent = `已為您篩選出 ${matchCount} 個相關知識主題書架。`;
      } else {
        hubFeedback.textContent = "顯示全部 6 個館藏主題書架，點擊任一書架可檢視策展導讀書單。";
      }
    }
  }

  if (hubSearchForm && hubSearchInput) {
    hubSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyShelfFilter(hubSearchInput.value, "all");
      const target = document.getElementById("topic-shelves");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  topicPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      topicPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const topic = pill.getAttribute("data-topic-filter") || "all";
      if (hubSearchInput) hubSearchInput.value = "";
      applyShelfFilter("", topic);
    });
  });

  // 3. FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // 4. Static Form Fake-Submit Handler (Booking, Contact, Newsletter)
  const interactiveForms = document.querySelectorAll("[data-static-form]");
  interactiveForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = form.parentElement.querySelector("[data-form-feedback]");
      if (feedback) {
        feedback.classList.add("show");
      }
      form.reset();
    });
  });
});
