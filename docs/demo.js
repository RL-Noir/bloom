// Bloom demo site interactions — smooth scroll, live token readouts,
// amplitude controls, chapter nav. None of this ships with the library.
//
// This is a classic (non-module) script on purpose: docs/index.html should
// stay openable directly as a file:// page, and type="module" scripts are
// blocked entirely under file:// by most browsers' CORS rules. Lenis is
// loaded via a plain <script> tag above rather than an ES import for the
// same reason.
(function () {
  "use strict";

  // Lenis is driven manually from inside tick() below, so it shares a
  // single requestAnimationFrame loop with the rest of the page's
  // per-frame work (ruler, readouts) instead of running its own
  // separate rAF callback.
  const lenis = new Lenis({
    anchors: true, // auto-handles any real <a href="#id"> links
  });

  const probeRoot = document.getElementById("probe-root");
  const probeScope = document.getElementById("probe-scope");
  const vpWidthEl = document.getElementById("vp-width");
  const fluidValEl = document.getElementById("fluid-val");
  const scopeFluidEl = document.getElementById("scope-fluid-val");
  const marker = document.getElementById("ruler-marker");
  const scopeText = document.getElementById("scope-target-text");
  const scopePixelReadout = document.getElementById("scope-pixel-readout");
  const scopeAmplitudeVal = document.getElementById("scope-amplitude-val");
  const amplitudeInput = document.getElementById("amplitude-input");
  const resizableBox = document.querySelector(".resizable-box.fluid-scope");
  const presetButtons = Array.prototype.slice.call(document.querySelectorAll(".amplitude-preset"));
  const ch2FluidDisplay = document.getElementById("ch2-fluid-display");
  const ch2Result = document.getElementById("ch2-result");
  const readouts = Array.prototype.slice.call(document.querySelectorAll("[data-measure]"));
  const spaceRows = Array.prototype.slice.call(document.querySelectorAll(".space-frow"));

  // Chapter snap navigation (hero imprint links)
  document.querySelectorAll(".hero-imprint .v[data-chapter]").forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.getElementById(link.getAttribute("data-chapter"));
      if (target) {
        lenis.scrollTo(target, { offset: -32 });
      }
    });
  });

  function applyAmplitude(rawValue) {
    let val = parseFloat(rawValue);
    if (isNaN(val)) return;
    val = Math.max(0, Math.min(3, val));
    resizableBox.style.setProperty("--amp", val);
    scopeAmplitudeVal.textContent = val.toFixed(2);
    amplitudeInput.value = val;
  }

  if (amplitudeInput && resizableBox) {
    amplitudeInput.addEventListener("input", () => {
      applyAmplitude(amplitudeInput.value);
    });
  }

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyAmplitude(btn.getAttribute("data-amp"));
    });
  });

  function tick(time) {
    lenis.raf(time);

    const vw = window.innerWidth;
    vpWidthEl.textContent = vw;
    const rootFluid = probeRoot.getBoundingClientRect().width / 1000;
    fluidValEl.textContent = rootFluid.toFixed(3);
    const pct = Math.max(0, Math.min(100, ((vw - 320) / (1440 - 320)) * 100));
    marker.style.left = pct + "%";
    marker.setAttribute("data-val", rootFluid.toFixed(3));

    if (ch2FluidDisplay && ch2Result) {
      ch2FluidDisplay.textContent = rootFluid.toFixed(3);
      const result = 2 * 16 + 3 * 16 * rootFluid;
      ch2Result.textContent = result.toFixed(1) + "px";
    }

    const scopeFluid = probeScope.getBoundingClientRect().width / 1000;
    scopeFluidEl.textContent = scopeFluid.toFixed(3);
    if (scopeText && scopePixelReadout) {
      scopePixelReadout.textContent =
        parseFloat(window.getComputedStyle(scopeText).fontSize).toFixed(1) + "px";
    }

    readouts.forEach((el) => {
      const target = document.querySelector(el.getAttribute("data-measure"));
      if (target) {
        el.textContent = parseFloat(window.getComputedStyle(target).fontSize).toFixed(1) + "px";
      }
    });

    spaceRows.forEach((row) => {
      const fill = row.querySelector(".space-ffill");
      const readout = row.querySelector("[data-measure-space]");
      if (fill && readout) {
        readout.textContent = fill.getBoundingClientRect().width.toFixed(1) + "px";
      }
    });

    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);

  document.getElementById("footer-time").textContent = "Built by RNDM: " + new Date().getFullYear();

  // Floating nav — click to scroll
  const navItems = Array.prototype.slice.call(
    document.querySelectorAll(".chapter-nav-item[data-target]"),
  );
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-target"));
      if (target) {
        lenis.scrollTo(target, { offset: -32 });
      }
    });
  });

  // Active state on scroll
  const chapters = Array.prototype.slice.call(document.querySelectorAll(".sheet section[id]"));
  function updateActiveNav() {
    const scrollY = window.scrollY + window.innerHeight * 0.25;
    let active = null;
    chapters.forEach((sec) => {
      if (sec.getBoundingClientRect().top + window.scrollY <= scrollY) {
        active = sec.id;
      }
    });
    navItems.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-target") === active);
    });
  }
  lenis.on("scroll", updateActiveNav);
  updateActiveNav();
})();
