(() => {
  const root = document.documentElement;
  const on = (sel, fn) => document.querySelectorAll(sel).forEach((el) => el.addEventListener("click", fn));

  // Appearance (Blowfish localStorage key: "appearance")
  on("[data-appearance-toggle]", () => {
    localStorage.setItem("appearance", root.classList.toggle("dark") ? "dark" : "light");
  });

  // Drawer
  on("[data-drawer-open]", () => root.classList.add("drawer-open"));
  on("[data-drawer-close],[data-drawer-backdrop]", () => root.classList.remove("drawer-open"));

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
      root.classList.remove("drawer-open");
    } else if (e.key === "/" && box && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      open();
    }
  });
})();
