/* Ivan Quezon — portfolio interactions (no dependencies) */
(() => {
  "use strict";

  const doc = document;
  const header = doc.querySelector("[data-header]");
  const navToggle = doc.querySelector("[data-nav-toggle]");
  const nav = doc.getElementById("site-nav");
  const toast = doc.querySelector("[data-toast]");
  let toastTimer;

  /* Header state --------------------------------------------------------- */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile navigation ---------------------------------------------------- */
  const setNav = (open) => {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNav(!isOpen);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNav(false);
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });

    doc.addEventListener("click", (event) => {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !event.target.closest(".site-header")
      ) {
        setNav(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) setNav(false);
    });
  }

  /* Toast ---------------------------------------------------------------- */
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  };

  /* Copy-to-clipboard ---------------------------------------------------- */
  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall through to legacy path */
    }
    try {
      const helper = doc.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      doc.body.appendChild(helper);
      helper.select();
      const ok = doc.execCommand("copy");
      helper.remove();
      return ok;
    } catch (error) {
      return false;
    }
  };

  doc.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy") || "";
      const ok = await copyText(value);
      const original = button.getAttribute("data-label") || button.textContent;
      if (ok) {
        showToast("Email address copied");
        button.textContent = "Copied";
        window.setTimeout(() => {
          button.textContent = original;
        }, 2000);
      } else {
        showToast("Couldn't copy automatically — select the address instead");
      }
    });
  });

  /* Filterable grids ----------------------------------------------------- */
  doc.querySelectorAll("[data-filter-scope]").forEach((scope) => {
    const bar = scope.querySelector("[data-filter-bar]");
    const grid = scope.querySelector("[data-filter-grid]");
    const countEl = scope.querySelector("[data-filter-count]");
    if (!bar || !grid) return;

    const buttons = Array.from(bar.querySelectorAll("[data-filter]"));
    const items = Array.from(grid.querySelectorAll("[data-group]"));
    const noun = grid.getAttribute("data-count-noun") || "projects";
    const singular = grid.getAttribute("data-count-singular") || noun.replace(/s$/, "");

    const apply = (filter) => {
      let visible = 0;
      items.forEach((item) => {
        const groups = (item.getAttribute("data-group") || "").split(/\s+/);
        const match = filter === "all" || groups.includes(filter);
        item.hidden = !match;
        if (match) visible += 1;
      });

      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === filter));
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${items.length} ${
          items.length === 1 ? singular : noun
        }`;
      }
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        apply(button.getAttribute("data-filter") || "all");
      });
    });
  });
})();
