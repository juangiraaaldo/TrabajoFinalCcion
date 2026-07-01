/* =========================================================
   Competencia de Comunicación — script.js (Vanilla JS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Navbar: sombra al hacer scroll ---------- */
  const navbar = document.querySelector(".navbar-comm");
  if (navbar) {
    const handleNavScroll = () => {
      if (window.scrollY > 8) {
        navbar.style.boxShadow = "0 4px 18px -10px rgba(20,40,25,.25)";
      } else {
        navbar.style.boxShadow = "0 1px 0 rgba(0,0,0,.06)";
      }
    };
    window.addEventListener("scroll", handleNavScroll);
    handleNavScroll();
  }

  /* ---------- Cerrar el menú hamburguesa al elegir un enlace (mobile) ---------- */
  const navCollapse = document.getElementById("navbarComm");
  if (navCollapse) {
    navCollapse.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
          bsCollapse.hide();
        }
      });
    });
  }

  /* ---------- Botón "volver arriba" ---------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 480) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Animación al hacer scroll (reveal) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Filtro de categorías en Evidencias ---------- */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const galleryItems = document.querySelectorAll(".gallery-item");
  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("btn-primary", "active"));
        filterButtons.forEach((b) => b.classList.add("btn-outline-secondary"));
        btn.classList.remove("btn-outline-secondary");
        btn.classList.add("btn-primary", "active");

        const filter = btn.getAttribute("data-filter");
        galleryItems.forEach((item) => {
          const cat = item.getAttribute("data-category");
          if (filter === "todos" || cat === filter) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });
  }

  /* ---------- Marcar año actual en el footer ---------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
