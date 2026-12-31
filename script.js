(() => {
  const STORAGE_KEY = "sunflower_gift_draft_v1";

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  const defaultConfig = clone(window.GIFT_CONFIG || {});

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...clone(defaultConfig),
          ...parsed,
          hero: { ...defaultConfig.hero, ...(parsed.hero || {}) },
          editorial: { ...defaultConfig.editorial, ...(parsed.editorial || {}) },
          firstQuote: { ...defaultConfig.firstQuote, ...(parsed.firstQuote || {}) },
          interlude: { ...defaultConfig.interlude, ...(parsed.interlude || {}) },
          letter: { ...defaultConfig.letter, ...(parsed.letter || {}) },
          photos: Array.isArray(parsed.photos) ? parsed.photos : clone(defaultConfig.photos),
        };
      }
    } catch {
      // Ignore storage errors and fall back to default config
    }
    return clone(defaultConfig);
  }

  let state = loadConfig();

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      showToast("Storage full — try smaller photos or export config.js.");
      return false;
    }
  }

  /* ==================== AMBIENT GOLDEN SUN DUST ==================== */
  function createSunDust() {
    const container = document.getElementById("sun-dust");
    if (!container) return;
    const count = 18;
    for (let i = 0; i < count; i += 1) {
      const speck = document.createElement("span");
      speck.className = "sun-dust__speck";
      const size = 4 + Math.random() * 9;
      speck.style.width = `${size}px`;
      speck.style.height = `${size}px`;
      speck.style.left = `${Math.random() * 100}%`;
      speck.style.top = `${Math.random() * 100}%`;
      speck.style.setProperty("--dur", `${11 + Math.random() * 12}s`);
      speck.style.setProperty("--delay", `${-Math.random() * 12}s`);
      speck.style.setProperty("--dx", `${(Math.random() - 0.5) * 44}px`);
      speck.style.setProperty("--dy", `${-18 - Math.random() * 34}px`);
      container.appendChild(speck);
    }
  }

  /* ==================== RENDER GIFT PAGE ==================== */
  const el = (id) => document.getElementById(id);

  function renderPage() {
    document.title = state.pageTitle || "Collected Sunshine";

    if (el("hero-eyebrow")) el("hero-eyebrow").textContent = state.hero.eyebrow || "";
    if (el("hero-title")) el("hero-title").textContent = state.hero.title || "";
    if (el("hero-subtitle")) el("hero-subtitle").textContent = state.hero.subtitle || "";
    if (el("hero-scroll-hint")) el("hero-scroll-hint").textContent = state.hero.scrollHint || "scroll gently downward";

    renderPhotos();

    if (el("first-quote-text")) el("first-quote-text").textContent = state.firstQuote.text || "";
    if (el("first-quote-note")) el("first-quote-note").textContent = state.firstQuote.note || "";

    if (el("editorial-eyebrow")) el("editorial-eyebrow").textContent = state.editorial.eyebrow || "";
    if (el("editorial-heading")) el("editorial-heading").textContent = state.editorial.heading || "";
    if (el("editorial-intro")) el("editorial-intro").textContent = state.editorial.intro || "";

    const notesList = el("notes-list");
    if (notesList) {
      notesList.innerHTML = "";
      (state.editorial.notes || []).forEach((note) => {
        const card = document.createElement("article");
        card.className = "note-item reveal";
        const heading = document.createElement("h3");
        heading.className = "note-item__title";
        const num = document.createElement("span");
        num.className = "note-item__number";
        num.textContent = note.number || "";
        heading.append(num, document.createTextNode(note.title || ""));
        const body = document.createElement("p");
        body.className = "note-item__body";
        body.textContent = note.body || "";
        card.append(heading, body);
        notesList.appendChild(card);
      });
    }

    if (el("interlude-eyebrow")) el("interlude-eyebrow").textContent = state.interlude.eyebrow || "";
    if (el("interlude-text")) el("interlude-text").textContent = state.interlude.text || "";

    if (el("envelope-label")) el("envelope-label").textContent = state.letter.envelopeLabel || "For You";
    if (el("envelope-sublabel")) el("envelope-sublabel").textContent = state.letter.envelopeSublabel || "tap the sunflower seal to open";
    if (el("letter-date")) el("letter-date").textContent = state.letter.date || "";
    if (el("letter-heading")) el("letter-heading").textContent = state.letter.greeting || "";
    if (el("letter-closing")) el("letter-closing").textContent = state.letter.closing || "";
    if (el("letter-signature")) el("letter-signature").textContent = state.letter.signature || "";
    if (el("letter-ps")) {
      el("letter-ps").textContent = state.letter.postscript || "";
      el("letter-ps").hidden = !state.letter.postscript;
    }

    const letterBody = el("letter-body");
    if (letterBody) {
      letterBody.innerHTML = "";
      (state.letter.paragraphs || []).forEach((text) => {
        if (!text.trim()) return;
        const p = document.createElement("p");
        p.textContent = text;
        letterBody.appendChild(p);
      });
    }

    observeReveals();
  }

  function renderPhotos() {
    const collage = el("photo-collage");
    if (!collage) return;
    collage.innerHTML = "";

    const photos = state.photos || [];
    collage.className = "photo-collage";
    if (photos.length === 1) collage.classList.add("count-1");
    else if (photos.length === 2) collage.classList.add("count-2");
    else if (photos.length === 3) collage.classList.add("count-3");
    else if (photos.length > 4) collage.classList.add("count-many");

    photos.forEach((photo, index) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid";
      fig.setAttribute("role", "listitem");
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("aria-label", `Open photo: ${photo.caption || photo.alt || index + 1}`);
      const tilt = typeof photo.tilt === "number" ? photo.tilt : (index % 2 === 0 ? -2 : 2);
      fig.style.setProperty("--tilt", `${tilt}deg`);

      const tapePos = photo.tape || "center";
      if (tapePos !== "none") {
        const tape = document.createElement("span");
        tape.className = `polaroid__tape polaroid__tape--${tapePos}`;
        tape.setAttribute("aria-hidden", "true");
        fig.appendChild(tape);
      }

      const media = document.createElement("div");
      media.className = "polaroid__media";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.caption || "Memory photo";
      img.loading = index < 4 ? "eager" : "lazy";
      media.appendChild(img);

      const meta = document.createElement("figcaption");
      meta.className = "polaroid__meta";
      if (photo.caption) {
        const cap = document.createElement("span");
        cap.className = "polaroid__caption";
        cap.textContent = photo.caption;
        meta.appendChild(cap);
      }
      if (photo.date) {
        const date = document.createElement("span");
        date.className = "polaroid__date";
        date.textContent = photo.date;
        meta.appendChild(date);
      }

      fig.append(media, meta);
      fig.addEventListener("click", () => openLightbox(index));
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(index);
        }
      });
      collage.appendChild(fig);
    });
  }

  /* ==================== SCROLL REVEAL & BOTANICAL PROGRESS ==================== */
  let revealObserver = null;
  function observeReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );
    }
    items.forEach((item) => {
      if (!item.classList.contains("is-visible")) {
        revealObserver.observe(item);
      }
    });
  }

  function bindScrollEffects() {
    const stemFill = el("scroll-stem-fill");
    const stemBloom = el("scroll-stem-bloom");
    const leftFlora = document.querySelector(".hero__flora--left");
    const rightFlora = document.querySelector(".hero__flora--right");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, y / max));

        if (stemFill) stemFill.style.height = `${pct * 100}%`;
        if (stemBloom) {
          stemBloom.style.top = `${pct * 100}%`;
          stemBloom.style.transform = `translate(-50%, -50%) rotate(${pct * 180}deg)`;
        }

        if (!reduced && y < window.innerHeight * 1.3) {
          if (leftFlora) leftFlora.style.transform = `translateY(${y * 0.11}px) rotate(${-18 + y * 0.01}deg)`;
          if (rightFlora) rightFlora.style.transform = `scaleX(-1) translateY(${y * -0.08}px) rotate(${-14 - y * 0.01}deg)`;
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ==================== LIGHTBOX ==================== */
  let currentPhotoIndex = 0;
  const lightbox = el("lightbox");
  const lightboxImg = el("lightbox-img");
  const lightboxCaption = el("lightbox-caption");
  const lightboxDate = el("lightbox-date");

  function updateLightboxView() {
    const photos = state.photos || [];
    if (!photos.length) return;
    currentPhotoIndex = (currentPhotoIndex + photos.length) % photos.length;
    const item = photos[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.caption || "Memory photo";
    lightboxCaption.textContent = item.caption || "";
    lightboxDate.textContent = item.date || "";
    el("lightbox-prev").style.visibility = photos.length > 1 ? "visible" : "hidden";
    el("lightbox-next").style.visibility = photos.length > 1 ? "visible" : "hidden";
  }

  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    if (editorDrawer.hidden) {
      document.body.style.overflow = "";
    }
  }

  function bindLightbox() {
    document.querySelectorAll("[data-close-lightbox]").forEach((node) => {
      node.addEventListener("click", closeLightbox);
    });
    el("lightbox-prev")?.addEventListener("click", () => {
      currentPhotoIndex -= 1;
      updateLightboxView();
    });
    el("lightbox-next")?.addEventListener("click", () => {
      currentPhotoIndex += 1;
      updateLightboxView();
    });
    window.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        currentPhotoIndex -= 1;
        updateLightboxView();
      }
      if (e.key === "ArrowRight") {
        currentPhotoIndex += 1;
        updateLightboxView();
      }
    });
  }

  /* ==================== INTERACTIVE ENVELOPE & LETTER ==================== */
  function spawnPetalBurst() {
    const burst = el("petal-burst");
    if (!burst || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    burst.innerHTML = "";
    const count = 22;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "burst-petal";
      petal.style.left = `${8 + Math.random() * 84}%`;
      petal.style.top = `${-6 + Math.random() * 14}%`;
      petal.style.setProperty("--fall-dur", `${3.1 + Math.random() * 2.2}s`);
      petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 180}px`);
      petal.style.setProperty("--spin", `${180 + Math.random() * 360}deg`);
      petal.style.animationDelay = `${Math.random() * 0.75}s`;
      const scale = 0.65 + Math.random() * 0.65;
      petal.style.width = `${12 * scale}px`;
      petal.style.height = `${22 * scale}px`;
      burst.appendChild(petal);
    }
    setTimeout(() => {
      burst.innerHTML = "";
    }, 6200);
  }

  function bindEnvelope() {
    const envBtn = el("envelope-btn");
    const paper = el("letter-paper");
    const refoldBtn = el("refold-btn");

    if (!envBtn || !paper) return;

    envBtn.addEventListener("click", () => {
      if (envBtn.classList.contains("is-opening")) return;
      envBtn.classList.add("is-opening");
      envBtn.setAttribute("aria-expanded", "true");
      spawnPetalBurst();

      setTimeout(() => {
        envBtn.classList.add("is-opened");
        paper.hidden = false;
        paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 650);
    });

    refoldBtn?.addEventListener("click", () => {
      paper.hidden = true;
      envBtn.classList.remove("is-opened", "is-opening");
      envBtn.setAttribute("aria-expanded", "false");
      envBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ==================== DISCREET EDIT STUDIO ==================== */
  const editorDrawer = el("editor-drawer");
  const editorOverlay = el("editor-overlay");
  const editorToast = el("editor-toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!editorToast) return;
    editorToast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      editorToast.textContent = "";
    }, 3200);
  }

  function openEditor() {
    editorDrawer.hidden = false;
    editorOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    renderEditorPhotos();
    populateTextInputs();
  }

  function closeEditor() {
    editorDrawer.hidden = true;
    editorOverlay.hidden = true;
    if (lightbox.hidden) {
      document.body.style.overflow = "";
    }
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const maxDim = 1100;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderEditorPhotos() {
    const list = el("editor-photos-list");
    if (!list) return;
    list.innerHTML = "";

    (state.photos || []).forEach((photo, idx) => {
      const card = document.createElement("div");
      card.className = "editor-photo-card";

      const top = document.createElement("div");
      top.className = "editor-photo-card__top";

      const thumb = document.createElement("img");
      thumb.className = "editor-photo-card__thumb";
      thumb.src = photo.src;
      thumb.alt = "";

      const rightCol = document.createElement("div");
      rightCol.style.flex = "1";
      rightCol.style.display = "flex";
      rightCol.style.flexDirection = "column";
      rightCol.style.gap = "0.45rem";

      const actions = document.createElement("div");
      actions.className = "editor-photo-card__actions";

      const uploadLabel = document.createElement("label");
      uploadLabel.className = "mini-btn mini-btn--upload";
      uploadLabel.textContent = "Replace photo";
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*";
      fileInput.hidden = true;
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file);
          state.photos[idx].src = dataUrl;
          thumb.src = dataUrl;
          saveDraft();
          renderPhotos();
          showToast("Photo updated!");
        } catch {
          showToast("Could not load that image.");
        }
      });
      uploadLabel.appendChild(fileInput);

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "mini-btn";
      upBtn.textContent = "↑";
      upBtn.title = "Move earlier";
      upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", () => {
        if (idx === 0) return;
        [state.photos[idx - 1], state.photos[idx]] = [state.photos[idx], state.photos[idx - 1]];
        saveDraft();
        renderPhotos();
        renderEditorPhotos();
      });

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "mini-btn";
      downBtn.textContent = "↓";
      downBtn.title = "Move later";
      downBtn.disabled = idx === state.photos.length - 1;
      downBtn.addEventListener("click", () => {
        if (idx >= state.photos.length - 1) return;
        [state.photos[idx + 1], state.photos[idx]] = [state.photos[idx], state.photos[idx + 1]];
        saveDraft();
        renderPhotos();
        renderEditorPhotos();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-btn mini-btn--danger";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        state.photos.splice(idx, 1);
        saveDraft();
        renderPhotos();
        renderEditorPhotos();
        showToast("Photo removed.");
      });

      actions.append(uploadLabel, upBtn, downBtn, delBtn);

      const urlField = document.createElement("label");
      urlField.className = "editor-field";
      const urlSpan = document.createElement("span");
      urlSpan.textContent = "Or image path / URL";
      const urlInput = document.createElement("input");
      urlInput.type = "text";
      urlInput.value = photo.src.startsWith("data:") ? "(uploaded photo)" : photo.src;
      urlInput.addEventListener("change", () => {
        const val = urlInput.value.trim();
        if (!val || val === "(uploaded photo)") return;
        state.photos[idx].src = val;
        thumb.src = val;
        saveDraft();
        renderPhotos();
      });
      urlField.append(urlSpan, urlInput);

      rightCol.append(actions, urlField);
      top.append(thumb, rightCol);

      const capField = document.createElement("label");
      capField.className = "editor-field";
      const capSpan = document.createElement("span");
      capSpan.textContent = "Caption";
      const capInput = document.createElement("input");
      capInput.type = "text";
      capInput.value = photo.caption || "";
      capInput.addEventListener("input", () => {
        state.photos[idx].caption = capInput.value;
        saveDraft();
        renderPhotos();
      });
      capField.append(capSpan, capInput);

      const dateField = document.createElement("label");
      dateField.className = "editor-field";
      const dateSpan = document.createElement("span");
      dateSpan.textContent = "Small label / date";
      const dateInput = document.createElement("input");
      dateInput.type = "text";
      dateInput.value = photo.date || "";
      dateInput.addEventListener("input", () => {
        state.photos[idx].date = dateInput.value;
        saveDraft();
        renderPhotos();
      });
      dateField.append(dateSpan, dateInput);

      card.append(top, capField, dateField);
      list.appendChild(card);
    });
  }

  function populateTextInputs() {
    el("input-hero-eyebrow").value = state.hero.eyebrow || "";
    el("input-hero-title").value = state.hero.title || "";
    el("input-hero-subtitle").value = state.hero.subtitle || "";
    el("input-envelope-label").value = state.letter.envelopeLabel || "";
    el("input-letter-date").value = state.letter.date || "";
    el("input-letter-greeting").value = state.letter.greeting || "";
    el("input-letter-paragraphs").value = (state.letter.paragraphs || []).join("\n\n");
    el("input-letter-closing").value = state.letter.closing || "";
    el("input-letter-signature").value = state.letter.signature || "";
    el("input-letter-ps").value = state.letter.postscript || "";
  }

  function generateConfigFileText() {
    return `/**
 * Edit this file to personalize your sunflower gift website!
 * You can also open the site with ?edit=1 (or click the tiny pencil button)
 * to preview new photos, captions, and letter text, then download this file.
 */
window.GIFT_CONFIG = ${JSON.stringify(state, null, 2)};
`;
  }

  function bindEditor() {
    el("edit-toggle-btn")?.addEventListener("click", openEditor);
    el("editor-close-btn")?.addEventListener("click", closeEditor);
    editorOverlay?.addEventListener("click", closeEditor);

    document.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".editor-tab").forEach((t) => {
          const active = t.dataset.tab === target;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".editor-panel").forEach((p) => {
          const active = p.dataset.panel === target;
          p.classList.toggle("is-active", active);
          p.hidden = !active;
        });
      });
    });

    el("add-photo-btn")?.addEventListener("click", () => {
      const n = state.photos.length + 1;
      const tilts = [-2.2, 2.0, -1.5, 1.8];
      const tapes = ["center", "left", "right"];
      state.photos.push({
        id: `photo-${Date.now()}`,
        src: "images/photo-1.jpg",
        alt: `Memory ${n}`,
        caption: "a new sunny memory",
        date: "new moment",
        tilt: tilts[n % tilts.length],
        tape: tapes[n % tapes.length],
      });
      saveDraft();
      renderPhotos();
      renderEditorPhotos();
      showToast("Added! Click Replace photo to upload yours.");
    });

    const bindText = (id, setter) => {
      el(id)?.addEventListener("input", (e) => {
        setter(e.target.value);
        saveDraft();
        renderPage();
      });
    };

    bindText("input-hero-eyebrow", (v) => (state.hero.eyebrow = v));
    bindText("input-hero-title", (v) => (state.hero.title = v));
    bindText("input-hero-subtitle", (v) => (state.hero.subtitle = v));
    bindText("input-envelope-label", (v) => (state.letter.envelopeLabel = v));
    bindText("input-letter-date", (v) => (state.letter.date = v));
    bindText("input-letter-greeting", (v) => (state.letter.greeting = v));
    bindText("input-letter-paragraphs", (v) => {
      state.letter.paragraphs = v.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    });
    bindText("input-letter-closing", (v) => (state.letter.closing = v));
    bindText("input-letter-signature", (v) => (state.letter.signature = v));
    bindText("input-letter-ps", (v) => (state.letter.postscript = v));

    el("download-config-btn")?.addEventListener("click", () => {
      const blob = new Blob([generateConfigFileText()], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "config.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded config.js!");
    });

    el("copy-config-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(generateConfigFileText());
        showToast("Copied config.js to clipboard!");
      } catch {
        showToast("Copy blocked — use Download config.js.");
      }
    });

    el("reset-defaults-btn")?.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = clone(defaultConfig);
      renderPage();
      renderEditorPhotos();
      populateTextInputs();
      showToast("Reset to default site content.");
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("edit") === "1") {
      openEditor();
    }
  }

  /* ==================== INIT ==================== */
  createSunDust();
  renderPage();
  bindScrollEffects();
  bindLightbox();
  bindEnvelope();
  bindEditor();
})();
