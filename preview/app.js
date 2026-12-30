(() => {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motionPaused = prefersReduced;

  // 1. Hero Showcase Cycling & Chapter Strip
  const heroScenes = [
    {
      img: "assets/img/fade_eames.jpg",
      label: "SHEET FADE  /  EAMES HOUSE · 78% B&W",
      alt: "PDFade lossless 78% sheet fade with crisp architectural redlines",
    },
    {
      img: "assets/img/layers_dropdown.jpg",
      label: "ISO 32000 LAYERS  /  DISCIPLINE CONTROL",
      alt: "PDFade compressed native ISO 32000 PDF layers dropdown",
    },
    {
      img: "assets/img/autocount_crissy.jpg",
      label: "VISUAL AUTO-COUNT  /  ON-DEVICE TAKEOFF",
      alt: "PDFade on-device Visual Auto-Count matching fixtures across a civil plan",
    },
    {
      img: "assets/img/photopins_fw.jpg",
      label: "PHOTO PINS & DIFF  /  PLACEWRIGHT BRIDGE",
      alt: "PDFade Site Photo Pins with viewing cones on Fallingwater plan",
    },
  ];

  const heroImg = document.getElementById("heroStageImg");
  const heroLabel = document.getElementById("heroStageLabel");
  const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));
  let heroIdx = 0;

  function setHeroScene(i) {
    heroIdx = ((i % heroScenes.length) + heroScenes.length) % heroScenes.length;
    const sc = heroScenes[heroIdx];
    if (heroImg) {
      heroImg.src = sc.img;
      heroImg.alt = sc.alt;
    }
    if (heroLabel) heroLabel.textContent = sc.label;
    chapterBtns.forEach((b, idx) => b.classList.toggle("is-active", idx === heroIdx));
  }

  chapterBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      setHeroScene(idx);
      const target = btn.dataset.jump;
      if (target) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 2. Interactive Live Sheet Fade Sandbox (Section 01)
  const fadeRange = document.getElementById("fadeRange");
  const fadePctOut = document.getElementById("fadePctOut");
  const fadeBaseImg = document.getElementById("fadeBaseImg");
  const bwToggleBtn = document.getElementById("bwToggleBtn");
  const fadePresetBtns = Array.from(document.querySelectorAll("[data-fade-preset]"));
  let bwOn = true;

  function applyLiveFade() {
    if (!fadeRange || !fadeBaseImg) return;
    const pct = Number(fadeRange.value || 0);
    const opacity = Math.max(0.05, 1 - pct / 100);
    fadeBaseImg.style.opacity = opacity.toFixed(2);
    fadeBaseImg.style.filter = bwOn ? "grayscale(100%) contrast(1.04)" : "none";
    if (fadePctOut) fadePctOut.textContent = `${pct}%`;
    if (bwToggleBtn) {
      bwToggleBtn.classList.toggle("is-on", bwOn);
      bwToggleBtn.setAttribute("aria-pressed", bwOn ? "true" : "false");
    }
    fadePresetBtns.forEach((b) => {
      const targetPct = Number(b.dataset.fadePreset);
      const targetBw = b.dataset.fadeBw !== "false";
      b.classList.toggle("is-active", pct === targetPct && bwOn === targetBw);
    });
  }

  if (fadeRange) fadeRange.addEventListener("input", applyLiveFade);
  if (bwToggleBtn) {
    bwToggleBtn.addEventListener("click", () => {
      bwOn = !bwOn;
      applyLiveFade();
    });
  }
  fadePresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (fadeRange) fadeRange.value = btn.dataset.fadePreset;
      bwOn = btn.dataset.fadeBw !== "false";
      applyLiveFade();
    });
  });
  applyLiveFade();

  // 3. Generic PlaceWright-Style Interactive Tabbed Showcases
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const imgEl = group.querySelector("[data-tab-img]");
    const tabs = Array.from(group.querySelectorAll(".pw-tab"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        if (imgEl && tab.dataset.src) {
          imgEl.src = tab.dataset.src;
          if (tab.dataset.alt) imgEl.alt = tab.dataset.alt;
        }
      });
    });
  });

  // 4. Multi-Device Pairing Switcher (Section 06)
  const deviceViews = {
    markup: {
      phone: "assets/img/phone_pen_popover.jpg",
      tablet: "assets/img/tablet_instruments.jpg",
      caption: "2-Top / 2-Bottom Phone Editor with hovering Pen, Line, Eraser & 3 custom presets alongside the icon-first Tablet studio.",
    },
    layers: {
      phone: "assets/img/phone_layers.jpg",
      tablet: "assets/img/tablet_layers.jpg",
      caption: "Same native ISO 32000 PDF layer stack on phone and tablet — toggle, lock, fade, and reorder disciplines without losing vector fidelity.",
    },
    field: {
      phone: "assets/img/phone_totals_csv.jpg",
      tablet: "assets/img/tablet_photopins_card.jpg",
      caption: "Quantity counts, running takeoff totals, and numbered Site Photo Pins with directional viewing cones embedded directly inside the PDF.",
    },
    library: {
      phone: "assets/img/phone_home.jpg",
      tablet: "assets/img/home_dark.jpg",
      caption: "Library-first workspace on every device — local files stay on your disk, with optional sync through your own iCloud Drive or Google Drive.",
    },
  };

  const phoneImg = document.getElementById("devicePhoneImg");
  const tabletImg = document.getElementById("deviceTabletImg");
  const deviceCap = document.getElementById("deviceCaption");
  const deviceBtns = Array.from(document.querySelectorAll("[data-device-view]"));

  deviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = deviceViews[btn.dataset.deviceView];
      if (!view) return;
      deviceBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (phoneImg) phoneImg.src = view.phone;
      if (tabletImg) tabletImg.src = view.tablet;
      if (deviceCap) deviceCap.textContent = view.caption;
    });
  });

  // 5. Use Cases by Practice Role Switcher (Tied to real people & pain points)
  const roles = {
    architect: {
      tag: "JORDAN SANTOS · PROJECT ARCHITECT (MAC + IPAD)",
      title: "Stop juggling Windows virtual machines just to coordinate a tender set.",
      body: "Jordan runs her entire practice on a MacBook and an iPad Pro, but every consultant sends dense CAD exports and multi-discipline PDFs. Before PDFade, she either paid for a Windows VM to run a legacy PDF suite or gave up real layers on her iPad.",
      bullets: [
        "Fades heavy black-line consultant sheets to 76% B&W so her redlines read immediately.",
        "Keeps ARCH, STRUCT, MEP, and Studio Private Notes on native ISO 32000 layers — hard-locked against accidental strokes.",
        "Compares Revision 2 in Blue-vs-Red Diff, carries open clouds forward in one tap, and issues permanently redacted Client Copies.",
      ],
      img: "assets/img/revdiff_carryover.jpg",
      videoKey: "V5",
    },
    director: {
      tag: "AVA · DESIGN DIRECTOR (IPAD PRO + APPLE PENCIL)",
      title: "Mark up elevations like trace paper — not office clipart.",
      body: "Ava refuses to spend her mornings hunting through three rows of 2005-era toolbar ribbons. She wants to sit down with a stylus, pull a real drafting triangle to scale, and send unmistakable redlines back to the team in ten minutes.",
      bullets: [
        "Collapses every menu bar in one tap and sketches straight from the floating Petal Pen Menu.",
        "Keeps three studio ink presets (redline, dimension blue, ghost callout) parked one tap away.",
        "Drafts directly over CAD imports with a calibrated Set Square, Protractor snap, and Scale Grid.",
      ],
      img: "assets/img/petal_retract.jpg",
      videoKey: "V1",
    },
    qs: {
      tag: "MARCO · ESTIMATOR / QUANTITY SURVEYOR (WINDOWS)",
      title: "Count the whole floor in seconds — on the exact same file Jordan marked up.",
      body: "Marco works on Windows and hates re-exporting drawings into separate estimating software every time a revision drops — or discovering that saving a PDF reset his site plan from meters back to millimeters.",
      bullets: [
        "Calibrates mixed units per sheet (meters on site plans, millimeters on details) that persist across every reopen.",
        "Boxes one fixture or bollard symbol to auto-count identical and 90°-rotated matches completely offline.",
        "Exports a clean Takeoff Schedule CSV — linear runs, polygon areas, and counts — straight to his local folder.",
      ],
      img: "assets/img/totals_csv.jpg",
      videoKey: "V3",
    },
    engineer: {
      tag: "RICO · SITE ENGINEER (PHONE + TABLET, OFFLINE)",
      title: "End the WhatsApp site-photo mystery forever.",
      body: "Rico walks concrete slabs and mechanical basements where there is zero cell reception. A folder of forty unnamed phone photos helps nobody on Monday morning — and crippled read-only mobile viewers won’t let him mark what he sees.",
      bullets: [
        "Runs the full PDFade engine on his phone with a thumb-first layout tuned for one-handed site walks.",
        "Drops numbered Site Photo Pins directly on the plan with directional viewing cones and Open / Fixed / Verified status.",
        "Embeds photos inside the standard PDF so they open cleanly in PlaceWright Studio and generate a printable Appendix.",
      ],
      img: "assets/img/photopins_fw.jpg",
      videoKey: "V4",
    },
    sole: {
      tag: "SOLO PRACTITIONER (MAC, IPAD & PHONE)",
      title: "Big-firm technical capability without $400-a-year seat lock-in.",
      body: "When you are the principal, project architect, and site inspector all at once, you can’t afford a bloated desktop suite that traps you at one desk — or a sketch app that leaves you redoing work before client issue.",
      bullets: [
        "Opens consultant DXF/DWG files straight into scaled vector PDFs without maintaining a separate CAD viewer.",
        "Syncs quietly through your own iCloud Drive or Google Drive — zero vendor servers, zero monthly account hoops.",
        "Keeps every drawing readable and exportable with zero watermarks forever, even without an active plan.",
      ],
      img: "assets/img/home_dark.jpg",
      videoKey: "V0",
    },
    manager: {
      tag: "STUDIO MANAGER (MIXED MAC + WINDOWS OFFICE)",
      title: "Stop supporting two broken workflows for one office.",
      body: "Half the office runs MacBooks and iPads; the estimators and engineers run Windows desktops. PDFade puts everyone on the exact same native ISO 32000 PDF engine so files never break crossing operating systems.",
      bullets: [
        "Untouched reference PDFs remain byte-identical (SHA-256 preserved) — zero accidental file corruption.",
        "Clear separation between reversible Editable Consultant PDFs and stripped, permanently redacted Flattened Client Copies.",
        "Distributed cleanly through official platform stores with zero proprietary cloud lock-in.",
      ],
      img: "assets/img/smart_export.jpg",
      videoKey: "V5",
    },
  };

  const roleBtns = Array.from(document.querySelectorAll("[data-role]"));
  const roleTag = document.getElementById("roleTag");
  const roleTitle = document.getElementById("roleTitle");
  const roleBody = document.getElementById("roleBody");
  const roleBullets = document.getElementById("roleBullets");
  const roleImg = document.getElementById("roleImg");
  const roleVideoBtn = document.getElementById("roleVideoBtn");

  function setRole(key) {
    const r = roles[key];
    if (!r) return;
    roleBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.role === key));
    if (roleTag) roleTag.textContent = r.tag;
    if (roleTitle) roleTitle.textContent = r.title;
    if (roleBody) roleBody.textContent = r.body;
    if (roleImg) roleImg.src = r.img;
    if (roleVideoBtn) roleVideoBtn.dataset.playVideo = r.videoKey;
    if (roleBullets) {
      roleBullets.innerHTML = r.bullets.map((b) => `<li>${b}</li>`).join("");
    }
  }
  roleBtns.forEach((btn) => btn.addEventListener("click", () => setRole(btn.dataset.role)));
  setRole("architect");

  // 6. Motion Pause Toggle (PlaceWright bottom-right pill + hero pause button)
  const motionPill = document.getElementById("motionPill");
  const heroPauseBtn = document.getElementById("heroPauseBtn");

  function syncMotionUI() {
    if (motionPill) {
      motionPill.textContent = motionPaused ? "▶  Resume motion" : "II  Pause motion";
      motionPill.setAttribute("aria-pressed", motionPaused ? "true" : "false");
    }
    if (heroPauseBtn) {
      heroPauseBtn.textContent = motionPaused ? "▶" : "II";
      heroPauseBtn.setAttribute("aria-label", motionPaused ? "Resume showcase" : "Pause showcase");
    }
  }

  function toggleMotion() {
    motionPaused = !motionPaused;
    syncMotionUI();
  }
  if (motionPill) motionPill.addEventListener("click", toggleMotion);
  if (heroPauseBtn) heroPauseBtn.addEventListener("click", toggleMotion);
  syncMotionUI();

  window.setInterval(() => {
    if (!motionPaused) setHeroScene(heroIdx + 1);
  }, 4600);

  // 7. Video Theater Modal (wired to local release/demo-videos/ MP4s)
  const videoCatalog = {
    V0: {
      title: "V0 · PDFade by PlaceWright — Hero Store Trailer (1:07)",
      src: "../release/demo-videos/V0_PDFade_Store_Trailer_16x9.mp4",
      poster: "assets/img/fade_eames.jpg",
    },
    V1: {
      title: "V1 · Tutorial 1 — CAD Import, Sheet Fade & Drafting Instruments (0:52)",
      src: "../release/demo-videos/V1_Tutorial_Fade_Instruments_CAD_16x9.mp4",
      poster: "assets/img/instruments_grid.jpg",
    },
    V2: {
      title: "V2 · Tutorial 2 — Native ISO 32000 Layers, RevClouds & Copy (0:52)",
      src: "../release/demo-videos/V2_Tutorial_Native_Layers_RevClouds_Copy_16x9.mp4",
      poster: "assets/img/layers_dropdown.jpg",
    },
    V3: {
      title: "V3 · Tutorial 3 — Calibrated Dimensions, Takeoffs & Visual Auto-Count (0:50)",
      src: "../release/demo-videos/V3_Tutorial_Dimensions_Takeoffs_AutoCount_16x9.mp4",
      poster: "assets/img/autocount_crissy.jpg",
    },
    V4: {
      title: "V4 · Tutorial 4 — Site Photo Pins, Rev Diff & Smart Export (1:00)",
      src: "../release/demo-videos/V4_Tutorial_PhotoPins_RevDiff_SmartExport_16x9.mp4",
      poster: "assets/img/photopins_fw.jpg",
    },
    V5: {
      title: "V5 · Complete 2-Voice Studio Walkthrough — CAD to Client Issue (2:26)",
      src: "../release/demo-videos/V5_Full_Walkthrough_Complete_Studio_Workflow_16x9.mp4",
      poster: "assets/img/smart_export.jpg",
    },
    Reel_01: {
      title: "Reel 01 · Pro AEC Fade Across All 5 Platforms (0:32)",
      src: "../release/demo-videos/Reel_01_Pro_AEC_Fade_All_Devices_9x16.mp4",
      poster: "assets/img/phone_pen_popover.jpg",
    },
    Reel_02: {
      title: "Reel 02 · CAD Import & Drafting Instruments (0:21)",
      src: "../release/demo-videos/Reel_02_Instruments_CAD_To_Scaled_PDF_9x16.mp4",
      poster: "assets/img/tablet_instruments.jpg",
    },
    Reel_03: {
      title: "Reel 03 · ISO 32000 Layers & Flattened Client Copy (0:26)",
      src: "../release/demo-videos/Reel_03_ISO32000_Layers_Strip_Client_Copy_9x16.mp4",
      poster: "assets/img/phone_layers.jpg",
    },
    Reel_04: {
      title: "Reel 04 · On-Device Visual Auto-Count & Takeoff CSV (0:24)",
      src: "../release/demo-videos/Reel_04_Visual_AutoCount_Takeoff_CSV_9x16.mp4",
      poster: "assets/img/phone_totals_csv.jpg",
    },
    Reel_05: {
      title: "Reel 05 · Site Photo Pins & PlaceWright Bridge (0:26)",
      src: "../release/demo-videos/Reel_05_Site_Photo_Pins_PlaceWright_9x16.mp4",
      poster: "assets/img/tablet_photopins_card.jpg",
    },
    Reel_06: {
      title: "Reel 06 · Blue-vs-Red Rev Diff & Zero Vendor Cloud (0:33)",
      src: "../release/demo-videos/Reel_06_RevDiff_Zero_Vendor_Cloud_9x16.mp4",
      poster: "assets/img/revdiff_carryover.jpg",
    },
  };

  const modal = document.getElementById("videoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalVideo = document.getElementById("modalVideo");
  const modalFallback = document.getElementById("modalFallback");
  const modalClose = document.getElementById("modalClose");

  function openVideo(key) {
    const item = videoCatalog[key] || videoCatalog.V0;
    if (!modal || !modalVideo) return;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalFallback) modalFallback.classList.remove("is-visible");
    modalVideo.style.display = "block";
    modalVideo.poster = item.poster || "";
    modalVideo.src = item.src;
    modal.classList.add("is-open");
    modalVideo.play().catch(() => {});
  }

  function closeVideo() {
    if (!modal || !modalVideo) return;
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modal.classList.remove("is-open");
  }

  if (modalVideo) {
    modalVideo.addEventListener("error", () => {
      modalVideo.style.display = "none";
      if (modalFallback) modalFallback.classList.add("is-visible");
    });
  }
  if (modalClose) modalClose.addEventListener("click", closeVideo);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeVideo();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) closeVideo();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play-video]");
    if (!btn) return;
    openVideo(btn.dataset.playVideo);
  });
})();
