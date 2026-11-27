// Chart.js defaults in the theme's monochrome palette (read from the CSS tokens).
(() => {
  const css = getComputedStyle(document.documentElement);
  const v = (n) => css.getPropertyValue(n).trim();
  const d = Chart.defaults;
  d.font.family = getComputedStyle(document.body).fontFamily;
  d.font.size = 13;
  d.color = v("--c-body");
  d.borderColor = v("--c-line");
  d.backgroundColor = "rgba(119,119,119,0.35)";
  d.elements.bar.borderColor = v("--c-head");
  d.elements.bar.borderWidth = 1;
  d.elements.line.borderColor = v("--c-head");
  d.elements.point.borderColor = v("--c-head");
  d.elements.arc.backgroundColor = "rgba(119,119,119,0.35)";
  d.elements.arc.borderColor = v("--c-bg");
})();
