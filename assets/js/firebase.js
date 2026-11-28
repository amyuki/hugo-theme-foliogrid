// Firebase views / likes (loaded as a module by partials/firebase.html).
// Documents: views/<key> { views: n }, likes/<key> { likes: n }; <key> is the data key with "/" → "-".
// Counts are read with one Firestore REST request (rules allow public reads), so they show without the SDK.
// The SDK and anonymous sign-in load only when something must be written: a first view, or a like click.
const SDK = "https://www.gstatic.com/firebasejs/9.23.0/";
const cfgEl = document.getElementById("firebase-config");
const cfg = JSON.parse(cfgEl.textContent);
const docId = (k) => k.replaceAll("/", "-");
const fmt = new Intl.NumberFormat(document.documentElement.lang || undefined);
// localStorage uses the same "-" form, so earlier visits / likes are still recognised.
const viewKey = cfgEl.dataset.views && docId(cfgEl.dataset.views);
const likeKey = cfgEl.dataset.likes && docId(cfgEl.dataset.likes);

// Counters on the page, keyed "<collection>/<docId>". Shown value = stored count + this visit's changes.
const els = [...document.querySelectorAll("[data-fb][data-fb-key]")];
const path = (el) => `${el.dataset.fb}/${docId(el.dataset.fbKey)}`;
const counts = new Map();
const delta = new Map();
const paint = () => els.forEach((el) => {
  const k = path(el);
  if (counts.has(k) || delta.has(k)) el.textContent = fmt.format(Math.max(0, (counts.get(k) ?? 0) + (delta.get(k) ?? 0)));
});
const adjust = (k, by) => { delta.set(k, (delta.get(k) ?? 0) + by); paint(); };

// Last counts this browser saw: shown at once on a repeat visit, then refreshed by the read below.
const CACHE = "fg-counts";
const cache = (() => { try { return JSON.parse(localStorage.getItem(CACHE)) || {}; } catch { return {}; } })();
els.forEach((el) => { const k = path(el); if (k in cache) counts.set(k, cache[k]); });
paint();

// 1. Read every count on the page in one request.
const root = `projects/${cfg.projectId}/databases/(default)/documents`;
const names = [...new Set(els.map((el) => `${root}/${path(el)}`))];
if (names.length) {
  fetch(`https://firestore.googleapis.com/v1/${root}:batchGet?key=${cfg.apiKey}`, {
    method: "POST",
    body: JSON.stringify({ documents: names }), // sent as text/plain: a "simple" request, so no CORS preflight
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((rows) => {
      for (const row of rows) {
        const name = row.found?.name ?? row.missing;
        if (!name) continue;
        const k = name.slice(root.length + 1);
        const f = row.found?.fields?.[k.split("/")[0]];
        counts.set(k, cache[k] = Number(f?.integerValue ?? f?.doubleValue ?? 0));
      }
      paint();
      try { localStorage.setItem(CACHE, JSON.stringify(cache)); } catch {}
    })
    .catch((e) => console.error("firebase read:", e.message));
}

// 2. Writes: load the SDK and sign in anonymously once, on first need.
let sdk;
const loadSdk = () => (sdk ??= (async () => {
  const [{ initializeApp }, fs, auth] = await Promise.all([
    import(`${SDK}firebase-app.js`), import(`${SDK}firebase-firestore.js`), import(`${SDK}firebase-auth.js`),
  ]);
  const app = initializeApp(cfg);
  await auth.signInAnonymously(auth.getAuth(app));
  return { db: fs.getFirestore(app), ...fs };
})());

// +1 / -1 (or create) a counter document; Firestore rules decide what is allowed.
const bump = async (col, key, by) => {
  const { db, doc, getDoc, setDoc, updateDoc, increment } = await loadSdk();
  const ref = doc(db, col, key);
  (await getDoc(ref)).exists() ? await updateDoc(ref, { [col]: increment(by) }) : await setDoc(ref, { [col]: Math.max(by, 0) });
};

// One view per browser per page
if (viewKey && !localStorage.getItem(viewKey)) {
  bump("views", viewKey, 1).then(() => { localStorage.setItem(viewKey, "1"); adjust(`views/${viewKey}`, 1); },
    (e) => console.error("firebase view:", e.message));
}

// Like toggle, remembered in localStorage; the count updates at once and rolls back on failure.
const likeButtons = [...document.querySelectorAll("[data-fb-like]")];
if (likeKey && likeButtons.length) {
  let liked = !!localStorage.getItem(likeKey);
  const show = () => likeButtons.forEach((b) => b.setAttribute("aria-pressed", liked));
  const save = () => (liked ? localStorage.setItem(likeKey, "1") : localStorage.removeItem(likeKey));
  show();
  likeButtons.forEach((b) => b.addEventListener("click", async () => {
    liked = !liked;
    const by = liked ? 1 : -1;
    show(); save(); adjust(`likes/${likeKey}`, by);
    try { await bump("likes", likeKey, by); }
    catch (e) {
      liked = !liked;
      show(); save(); adjust(`likes/${likeKey}`, -by);
      console.error("firebase like:", e.message);
    }
  }));
}
