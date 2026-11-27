// Send the visitor to the translation matching their stored choice or browser language (see partials/language-redirect.html).
(() => {
  const c = window.FolioGridLanguageRedirect;
  if (!c) return;
  const norm = (t) => (typeof t === "string" ? t.trim().toLowerCase().replace(/_/g, "-") : "");
  const tags = (t) => [...new Set([norm(t.lang), norm(t.code)].filter(Boolean))];
  const list = c.translations.filter((t) => t.url && tags(t).length);
  const current = list.find((t) => t.lang === c.current);

  // Best match: exact tag, then drop subtags (zh-hant-tw → zh-hant → zh), then any translation with the same base language.
  const find = (lang) => {
    let t = norm(lang);
    const base = t.split("-")[0];
    for (; t; t = t.includes("-") ? t.slice(0, t.lastIndexOf("-")) : "") {
      const hit = list.find((x) => tags(x).includes(t));
      if (hit) return hit;
    }
    return base ? list.find((x) => tags(x).some((y) => y.split("-")[0] === base)) : undefined;
  };
  const go = (t) => {
    if (!t || t === current) return;
    const url = new URL(t.url, location.origin);
    if (url.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "")) location.replace(url.href);
  };

  let store;
  try { store = localStorage; } catch {}
  // Remember an explicit choice made in the language switcher.
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[hreflang]");
    const t = a && list.find((x) => tags(x).includes(norm(a.hreflang)));
    if (t) try { store?.setItem(c.storageKey, tags(t).at(-1)); } catch {}
  });

  const stored = c.useStored && store?.getItem(c.storageKey);
  if (stored) return go(find(stored));
  if (c.homeOnly && !c.isHome) return;
  for (const l of [...(navigator.languages || []), navigator.language, c.fallback]) {
    const t = find(l);
    if (t) return go(t);
  }
})();
