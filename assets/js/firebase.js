// Firebase views / likes (loaded as a module by partials/firebase.html).
// Documents: views/<key> { views: n }, likes/<key> { likes: n }; <key> is the data key with "/" → "-".
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, increment, onSnapshot } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const cfgEl = document.getElementById("firebase-config");
const app = initializeApp(JSON.parse(cfgEl.textContent));
const db = getFirestore(app);
const docId = (k) => k.replaceAll("/", "-");
const fmt = new Intl.NumberFormat(document.documentElement.lang || undefined);
// localStorage uses the same "-" form, so earlier visits / likes are still recognised.
const viewKey = cfgEl.dataset.views && docId(cfgEl.dataset.views);
const likeKey = cfgEl.dataset.likes && docId(cfgEl.dataset.likes);

// +1 (or create) a counter document. Sign-in is anonymous; Firestore rules decide who may write.
const bump = async (col, key, by) => {
  const ref = doc(db, col, docId(key));
  (await getDoc(ref)).exists() ? await updateDoc(ref, { [col]: increment(by) }) : await setDoc(ref, { [col]: Math.max(by, 0) });
};

const likeButtons = [...document.querySelectorAll("[data-fb-like]")];
const showLiked = (on) => likeButtons.forEach((b) => b.setAttribute("aria-pressed", on));

signInAnonymously(getAuth(app))
  .then(() => {
    // Live counters
    for (const el of document.querySelectorAll("[data-fb][data-fb-key]")) {
      const col = el.dataset.fb;
      onSnapshot(doc(db, col, docId(el.dataset.fbKey)), (s) => {
        el.textContent = fmt.format(s.exists() ? s.data()[col] : 0);
        el.removeAttribute("data-loading");
      }, (e) => console.error("firebase:", e.message));
    }
    // One view per browser per page
    if (viewKey && !localStorage.getItem(viewKey)) bump("views", viewKey, 1).then(() => localStorage.setItem(viewKey, "1"), (e) => console.error("firebase view:", e.message));
    // Like toggle, remembered in localStorage
    if (likeKey) {
      let liked = !!localStorage.getItem(likeKey);
      showLiked(liked);
      likeButtons.forEach((b) => b.addEventListener("click", async () => {
        liked = !liked;
        showLiked(liked);
        liked ? localStorage.setItem(likeKey, "1") : localStorage.removeItem(likeKey);
        try { await bump("likes", likeKey, liked ? 1 : -1); }
        catch (e) {
          liked = !liked;
          showLiked(liked);
          liked ? localStorage.setItem(likeKey, "1") : localStorage.removeItem(likeKey);
          console.error("firebase like:", e.message);
        }
      }));
    }
  })
  .catch((e) => console.error("firebase sign-in:", e.message));
