(() => {
  const root = document.documentElement;
  const on = (sel, fn) => document.querySelectorAll(sel).forEach((el) => el.addEventListener("click", fn));

  // Appearance (localStorage key: "appearance")
  on("[data-appearance-toggle]", () => {
    localStorage.setItem("appearance", root.classList.toggle("dark") ? "dark" : "light");
  });

  // Small-screen menu (drawer / fullscreen / dropdown)
  // Focus moves into the menu when it opens and back to the opener when it closes.
  let opener;
  const setMenu = (open) => {
    const was = root.classList.contains("drawer-open");
    root.classList.toggle("drawer-open", open);
    document.querySelectorAll("[data-drawer-open]").forEach((b) => b.setAttribute("aria-expanded", open));
    if (open && !was) {
      opener = document.activeElement;
      const btn = document.querySelector("[data-drawer] [data-drawer-close]");
      // The drawer is still hidden in this frame (visibility transition): retry for a few frames.
      let n = 0;
      const f = () => { if (!btn || !root.classList.contains("drawer-open")) return; btn.focus(); if (document.activeElement !== btn && n++ < 30) requestAnimationFrame(f); };
      f();
    } else if (!open && was) opener?.focus();
  };
  on("[data-drawer-open]", () => setMenu(!root.classList.contains("drawer-open")));
  on("[data-drawer-close],[data-drawer-backdrop]", () => setMenu(false));

  // Scroll state: .scrolled shrinks / fills fixed headers, .scrolled-far shows the scroll-to-top button.
  // Hysteresis (on past 64px, off under 8px): the shrinking sticky header moves the page up 24px and scroll
  // anchoring shifts scrollY by the same amount, so a single threshold would flip the class back and forth.
  const onScroll = () => {
    const on = root.classList.contains("scrolled");
    if (!on && scrollY > 64) root.classList.add("scrolled");
    else if (on && scrollY < 8) root.classList.remove("scrolled");
    root.classList.toggle("scrolled-far", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  on("[data-scroll-top]", (e) => {
    e.preventDefault();
    scrollTo({ top: 0 });
  });

  // Search overlay (Fuse.js over index.json)
  const box = document.getElementById("search-overlay");
  let fuse;
  const close = () => box && box.classList.add("hidden");
  const open = async () => {
    if (!box) return;
    box.classList.remove("hidden");
    const input = document.getElementById("search-input");
    input.focus();
    if (!fuse) {
      const data = await (await fetch(box.dataset.index)).json();
      fuse = new Fuse(data, { keys: ["title", "tags", "summary"], threshold: 0.3, ignoreLocation: true });
      input.dispatchEvent(new Event("input"));
    }
  };
  if (box) {
    const input = document.getElementById("search-input");
    const out = document.getElementById("search-results");
    // Screen readers: announce the result count once typing pauses (the "no results" line is announced the same way)
    const status = document.getElementById("search-status");
    let statusTimer;
    const announce = (n) => {
      clearTimeout(statusTimer);
      status.textContent = "";
      if (n < 0) return;
      statusTimer = setTimeout(() => (status.textContent = n ? status.dataset.resultsCount.replace("%d", n) : out.dataset.empty), 350);
    };
    on("[data-search-open]", open);
    on("[data-search-close]", close);
    box.addEventListener("click", (e) => e.target === box && close());
    input.addEventListener("input", () => {
      if (!fuse) return;
      const q = input.value.trim();
      out.replaceChildren();
      if (!q) return announce(-1);
      const hits = fuse.search(q, { limit: 12 });
      announce(hits.length);
      if (!hits.length) {
        const li = document.createElement("li");
        li.className = "px-5 py-6 text-muted";
        li.textContent = out.dataset.empty;
        return out.append(li);
      }
      for (const { item } of hits) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = item.permalink;
        a.className = "block px-5 py-4 border-b border-line hover:bg-line";
        const t = document.createElement("div");
        t.className = "fg-post-title text-base";
        t.textContent = item.title;
        const m = document.createElement("div");
        m.className = "fg-meta mt-1";
        m.textContent = item.date;
        const s = document.createElement("p");
        s.className = "fg-excerpt line-clamp-2";
        s.textContent = item.summary;
        a.append(t, m, s);
        li.append(a);
        out.append(li);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      close();
      setMenu(false);
    } else if (e.key === "/" && box && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      open();
    }
  });
})();

// ---- Article page (M2) ----
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Reading progress (article.showReadingProgress)
  const bar = document.getElementById("reading-progress");
  if (bar) {
    const upd = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    };
    addEventListener("scroll", upd, { passive: true });
    upd();
  }

  // Smart TOC (params.smartTOC / smartTOCHideUnfocusedChildren): highlight the heading in view
  const tocs = $$("[data-toc][data-smart]");
  const heads = $$(".article-content :is(h1,h2,h3,h4,h5,h6)[id]");
  if (tocs.length && heads.length) {
    const update = () => {
      let cur = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top <= innerHeight * 0.33) cur = h;
      for (const toc of tocs) {
        const links = $$("a", toc);
        for (const a of links) a.classList.toggle("active", decodeURIComponent(a.hash.slice(1)) === cur.id);
        if (toc.hasAttribute("data-collapse")) {
          for (const ul of $$("li ul", toc)) ul.hidden = !ul.parentElement.querySelector("a.active");
        }
      }
    };
    addEventListener("scroll", update, { passive: true });
    update();
  }

  // Zen mode (article.showZenMode)
  for (const b of $$("[data-zen-toggle]")) {
    b.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("zen-mode");
      b.title = on ? b.dataset.titleOn : b.dataset.titleOff;
      document.getElementById("single_header")?.scrollIntoView();
    });
  }

  // Code copy (params.enableCodeCopy). Skips line-number spans (they are user-select:none).
  const copyLabel = document.body.dataset.codeCopy;
  if (copyLabel && $$(".highlight-wrapper").length) {
    // A changed button label is not announced, so "Copied" also goes to a live region (emptied first, so a repeat speaks)
    const live = document.createElement("div");
    live.className = "sr-only";
    live.setAttribute("role", "status");
    document.body.append(live);
    let liveTimer;
    const announce = (t) => {
      clearTimeout(liveTimer);
      live.textContent = "";
      liveTimer = setTimeout(() => {
        live.textContent = t;
        liveTimer = setTimeout(() => (live.textContent = ""), 2000);
      }, 50);
    };
    for (const w of $$(".highlight-wrapper")) {
      const code = w.querySelector("pre code") || w.querySelector("pre");
      if (!code) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "copy-button";
      b.textContent = copyLabel;
      b.addEventListener("click", async () => {
        const skip = new Set($$("span", code).filter((s) => getComputedStyle(s).userSelect === "none"));
        const walk = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
        let text = "";
        for (let n; (n = walk.nextNode()); ) {
          let p = n.parentElement, hidden = false;
          for (; p && p !== code; p = p.parentElement) if (skip.has(p)) { hidden = true; break; }
          if (!hidden) text += n.data;
        }
        try {
          await navigator.clipboard.writeText(text);
          b.textContent = document.body.dataset.codeCopied;
          announce(b.textContent);
        } catch {
          b.textContent = "✕";
        }
        setTimeout(() => (b.textContent = copyLabel), 2000);
      });
      w.prepend(b);
    }
  }

  // Reply by email (replyByEmail): address is base64-encoded to deter scrapers
  for (const a of $$("[data-email]")) {
    a.href = `mailto:${atob(a.dataset.email)}` + (a.dataset.subject ? `?subject=${encodeURIComponent(a.dataset.subject)}` : "");
  }

  // Image zoom (medium-zoom, unless params.disableImageZoom)
  if (window.mediumZoom) mediumZoom($$(".article-content img:not(.nozoom, .gallery img, .fg-pic img)"), { margin: 24, background: "rgba(0,0,0,0.85)" });
})();

// ---- Shortcodes (M5) ----
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // accordion mode="collapse": opening one item closes its siblings ("toggle" doesn't bubble, so capture)
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.open || !d.matches?.("[data-accordion=collapse] > details")) return;
    for (const o of d.parentElement.children) if (o !== d) o.open = false;
  }, true);

  // tabs: containers sharing data-tab-group switch together by label
  const activate = (box, label) => {
    const btns = $$(".tab__button", box);
    const i = btns.findIndex((b) => b.dataset.tabLabel === label);
    if (i < 0) return;
    btns.forEach((b, j) => { b.classList.toggle("tab--active", i === j); b.setAttribute("aria-selected", i === j); });
    $$(".tab__panel", box).forEach((p, j) => p.classList.toggle("tab--active", i === j));
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".tab__button");
    if (!b) return;
    const box = b.closest(".tab__container"), g = box.dataset.tabGroup;
    for (const c of g ? $$(`.tab__container[data-tab-group="${CSS.escape(g)}"]`) : [box]) activate(c, b.dataset.tabLabel);
  });

  // carousel: fade between slides, auto-advance every data-interval ms
  for (const c of $$("[data-carousel]")) {
    const parts = ["[data-slide]", "[data-carousel-dot]", "[data-caption]"].map((s) => $$(s, c));
    const n = parts[0].length;
    if (n < 2) continue;
    let cur = 0, timer;
    const go = (i) => {
      cur = (i + n) % n;
      for (const list of parts) list.forEach((el, j) => el.classList.toggle("is-active", j === cur));
      clearInterval(timer);
      if (!still) timer = setInterval(() => go(cur + 1), +c.dataset.interval || 2000);
    };
    c.querySelector("[data-carousel-prev]").onclick = () => go(cur - 1);
    c.querySelector("[data-carousel-next]").onclick = () => go(cur + 1);
    parts[1].forEach((d, j) => (d.onclick = () => go(j)));
    go(0);
  }

  // Gallery lightbox: zoom in, ←/→ (or swipe, or the side buttons) to step through the gallery, Esc / backdrop to close
  const galleries = $$(".gallery");
  if (galleries.length) {
    const g0 = galleries[0].dataset;
    const lb = document.createElement("div");
    lb.className = "fg-lightbox";
    lb.setAttribute("role", "dialog");
    lb.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure><span class="fg-lb-count"></span>
      <button type="button" class="fg-lb-prev">&lsaquo;</button><button type="button" class="fg-lb-next">&rsaquo;</button><button type="button" class="fg-lb-close">&times;</button>`;
    const [img, cap, count, prev, next, closeBtn] = ["img", "figcaption", ".fg-lb-count", ".fg-lb-prev", ".fg-lb-next", ".fg-lb-close"].map((s) => lb.querySelector(s));
    prev.ariaLabel = g0.lbPrev; next.ariaLabel = g0.lbNext; closeBtn.ariaLabel = closeBtn.title = g0.lbClose;
    document.body.append(lb);
    let list = [], cur = 0;
    const show = (i) => {
      cur = (i + list.length) % list.length;
      const el = list[cur];
      img.classList.add("is-loading");
      const src = el.dataset.zoomSrc || el.currentSrc || el.src;
      const pre = new Image();
      pre.onload = pre.onerror = () => { img.src = src; img.alt = el.alt; img.classList.remove("is-loading"); };
      pre.src = src;
      cap.textContent = el.closest("figure")?.querySelector("figcaption")?.textContent.trim() || el.alt || "";
      count.textContent = `${cur + 1} / ${list.length}`;
      prev.hidden = next.hidden = list.length < 2;
    };
    const root = document.documentElement;
    const close = () => { lb.classList.remove("open"); root.style.overflow = ""; };
    for (const g of galleries) {
      const imgs = $$("img", g);
      imgs.forEach((el, i) => el.addEventListener("click", () => {
        list = imgs; show(i);
        root.style.overflow = "hidden";
        lb.classList.add("open");
        closeBtn.focus({ preventScroll: true });
      }));
    }
    prev.onclick = () => show(cur - 1);
    next.onclick = () => show(cur + 1);
    closeBtn.onclick = close;
    lb.addEventListener("click", (e) => (e.target === lb || e.target === img) && close());
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x0;
      if (x0 !== null && Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Repository cards: refresh the build-time numbers / description from the live API
  const fmt = new Intl.NumberFormat(document.documentElement.lang || undefined);
  for (const card of $$("[data-repo-api]")) {
    fetch(card.dataset.repoApi)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        for (const el of $$("[data-field]", card)) {
          const v = data[el.dataset.field];
          if (typeof v === "number") el.textContent = fmt.format(v);
          else if (typeof v === "string" && v && !v.includes("\n")) el.textContent = v; // skip multi-line markdown (Hugging Face cards)
        }
      })
      .catch((e) => console.warn("repo card refresh failed:", card.dataset.repoApi, e));
  }

  // typeit: type each line; breakLines keeps them stacked, otherwise each is erased before the next
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const el of $$("[data-typeit]")) {
    const o = JSON.parse(el.dataset.typeit);
    const lines = [...o.strings];
    if (o.randomLines) lines.sort(() => Math.random() - 0.5);
    if (still) { el.innerHTML = lines.join(o.breakLines ? "<br>" : " "); continue; }
    const wait = () => sleep(o.lifeLike ? o.speed * (0.4 + Math.random() * 1.2) : o.speed);
    const run = async () => {
      await sleep(o.startDelay);
      do {
        el.textContent = "";
        for (const [i, line] of lines.entries()) {
          const t = document.createTextNode("");
          if (i && o.breakLines) el.append(document.createElement("br"));
          el.append(t);
          for (const ch of line) { t.data += ch; await wait(); }
          if (!o.breakLines && (o.loop || i < lines.length - 1)) {
            await sleep(1500);
            while (t.data) { t.data = t.data.slice(0, -1); await sleep(o.speed / 2); }
            el.textContent = "";
          }
        }
        if (o.loop) await sleep(1500);
      } while (o.loop);
    };
    if (!o.waitUntilVisible) { run(); continue; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } });
    io.observe(el);
  }
})();
