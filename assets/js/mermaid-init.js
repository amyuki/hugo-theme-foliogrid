// Render .mermaid blocks with a monochrome theme; re-render when the dark class on <html> changes.
(() => {
  const root = document.documentElement;
  const nodes = [...document.querySelectorAll("pre.mermaid")];
  nodes.forEach((n) => (n.dataset.graph = n.textContent));
  const render = () => {
    const dark = root.classList.contains("dark");
    mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral", fontFamily: getComputedStyle(document.body).fontFamily });
    nodes.forEach((n) => { n.removeAttribute("data-processed"); n.textContent = n.dataset.graph; });
    mermaid.run({ nodes });
  };
  let dark = root.classList.contains("dark");
  new MutationObserver(() => dark !== root.classList.contains("dark") && ((dark = !dark), render())).observe(root, { attributeFilter: ["class"] });
  render();
})();
