// Route maps made by the gpx shortcode; settings come from the script tag in partials/vendor.html. Leaflet is fetched only when a map is about to scroll into view.
(() => {
  const { js, css, tiles, zoom, attribution, start, finish } = document.currentScript.dataset;
  let ready;
  // noConflict: the theme's minified bundle has its own global called L
  const leaflet = () => ready ||= new Promise((ok, fail) => {
    document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: css }));
    document.head.append(Object.assign(document.createElement("script"), { src: js, onload: () => ok(window.leaflet.noConflict()), onerror: fail }));
  });
  const draw = async (el) => {
    const L = await leaflet();
    const line = JSON.parse(el.dataset.gpx);
    const accent = getComputedStyle(el).getPropertyValue("--c-btn").trim() || "#050505";
    const map = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false }); // one finger keeps scrolling the page
    L.tileLayer(tiles, { maxZoom: +zoom, attribution }).addTo(map);
    L.polyline(line, { color: "#fff", weight: 8, opacity: 0.85 }).addTo(map);
    const route = L.polyline(line, { color: accent, weight: 4 }).addTo(map);
    const dot = (p, fillColor, label) => L.circleMarker(p, { radius: 7, color: "#fff", weight: 2, fillColor, fillOpacity: 1 }).bindTooltip(label).addTo(map);
    dot(line.at(-1), "#050505", finish);
    dot(line[0], "#1f9d55", start);
    map.fitBounds(route.getBounds(), { padding: [28, 28] });
  };
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { seen.unobserve(e.target); draw(e.target); }
  }), { rootMargin: "400px" });
  document.querySelectorAll("[data-gpx]").forEach((el) => seen.observe(el));
})();
