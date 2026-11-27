(() => {
  const root = document.documentElement;
  const on = (sel, fn) => document.querySelectorAll(sel).forEach((el) => el.addEventListener("click", fn));

  // Appearance (localStorage key: "appearance")
  on("[data-appearance-toggle]", () => {
    localStorage.setItem("appearance", root.classList.toggle("dark") ? "dark" : "light");
  });

  // Small-screen menu (drawer / fullscreen / dropdown)
  const setMenu = (open) => {
    root.classList.toggle("drawer-open", open);
    document.querySelectorAll("[data-drawer-open]").forEach((b) => b.setAttribute("aria-expanded", open));
  };
  on("[data-drawer-open]", () => setMenu(!root.classList.contains("drawer-open")));
  on("[data-drawer-close],[data-drawer-backdrop]", () => setMenu(false));

  // Scroll state: .scrolled shrinks / fills fixed headers, .scrolled-far shows the scroll-to-top button
  const onScroll = () => {
    root.classList.toggle("scrolled", scrollY > 8);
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
    on("[data-search-open]", open);
    on("[data-search-close]", close);
    box.addEventListener("click", (e) => e.target === box && close());
    input.addEventListener("input", () => {
      if (!fuse) return;
      const q = input.value.trim();
      out.replaceChildren();
      if (!q) return;
      const hits = fuse.search(q, { limit: 12 });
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
  if (copyLabel) {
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
    a.href = `mailto:${atob(a.dataset.email)}?subject=${encodeURIComponent(a.dataset.subject)}`;
  }

  // Image zoom (medium-zoom, unless params.disableImageZoom)
  if (window.mediumZoom) mediumZoom($$(".article-content img:not(.nozoom)"), { margin: 24, background: "rgba(0,0,0,0.85)" });
})();
