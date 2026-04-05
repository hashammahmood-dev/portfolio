(function () {
  "use strict";

  var header = document.querySelector(".header");
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.querySelector(".nav__menu");
  var navLinks = document.querySelectorAll(".nav__link");
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  var yearEl = document.getElementById("year");
  /** WhatsApp (Pakistan): 0329… → E.164 without + for wa.me */
  var WHATSAPP_PHONE = "923299740087";

  function setHeaderScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function closeMenu() {
    if (!nav || !toggle || !menu) return;
    nav.classList.remove("is-open");
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function openMenu() {
    if (!nav || !toggle || !menu) return;
    nav.classList.add("is-open");
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  function toggleMenu() {
    if (!menu || !menu.classList.contains("is-open")) openMenu();
    else closeMenu();
  }

  if (toggle && menu) {
    toggle.addEventListener("click", toggleMenu);
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) closeMenu();
      });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  window.addEventListener("scroll", setHeaderScrolled, { passive: true });
  setHeaderScrolled();

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var revealEls = document.querySelectorAll("[data-reveal]");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedMotion && revealEls.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (form && formStatus) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formStatus.textContent = "";
      formStatus.classList.remove("is-success", "is-error");

      var name = form.elements.name && form.elements.name.value.trim();
      var email = form.elements.email && form.elements.email.value.trim();
      var message = form.elements.message && form.elements.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.classList.add("is-error");
        return;
      }

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("is-error");
        return;
      }

      var body =
        "Hello, I'm " +
        name +
        ".\n\n" +
        "Email: " +
        email +
        "\n\n" +
        message;
      var url = "https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(body);
      window.open(url, "_blank", "noopener,noreferrer");
      formStatus.textContent = "Opening WhatsApp with your message…";
      formStatus.classList.add("is-success");
      form.reset();
    });
  }
})();
