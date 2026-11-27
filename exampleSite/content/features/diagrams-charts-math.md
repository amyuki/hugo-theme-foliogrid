+++
title = "Diagrams, Charts, Math & Code"
date = 2026-07-26T09:00:00Z
lastmod = 2026-07-28T11:00:00Z
description = "Mermaid diagrams, Chart.js visualisations, KaTeX mathematical typesetting, TypeIt animations and code blocks with copy buttons."
tags = ["Showcase", "Diagrams", "Math", "Code"]
series = ["FolioGrid Showcase"]
series_order = 2
heroStyle = "big"
featureimage = "/images/gadget.jpg"
+++

{{< katex >}}

{{< lead >}}
Heavy third-party libraries (Mermaid, Chart.js, KaTeX) are bundled with the theme and loaded only on pages that use their shortcodes. This page also demonstrates the `big` article hero style.
{{< /lead >}}

## Mermaid Diagrams

### Flowchart

{{< mermaid >}}
flowchart LR
  A[Markdown Content] --> B[Hugo Build]
  B --> C{Shortcodes Used?}
  C -->|Yes| D[Load Page-Specific JS/CSS]
  C -->|No| E[Zero Extra Assets]
  D --> F[Static HTML Output]
  E --> F
{{< /mermaid >}}

### Sequence Diagram

{{< mermaid >}}
sequenceDiagram
  participant Reader
  participant Browser
  participant FuseJS as Fuse.js Index
  Reader->>Browser: Press "/" or click Search
  Browser->>FuseJS: Fetch /index.json (once)
  Reader->>Browser: Type query
  FuseJS-->>Browser: Ranked matching posts
  Browser-->>Reader: Instant search results
{{< /mermaid >}}

## Chart.js Charts

### Bar Chart

{{< chart >}}
type: 'bar',
data: {
  labels: ['Travel', 'Food', 'Design', 'Technology', 'Culture'],
  datasets: [{
    label: 'Published Articles',
    data: [4, 3, 3, 3, 3],
    backgroundColor: ['#161616', '#e8055f', '#4b5563', '#0ea5e9', '#10b981'],
    borderWidth: 0
  }]
},
options: {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: true, text: 'Example Site Posts by Category' }
  },
  scales: {
    y: { beginAtZero: true, ticks: { stepSize: 1 } }
  }
}
{{< /chart >}}

### Doughnut Chart

{{< chart >}}
type: 'doughnut',
data: {
  labels: ['HTML & Templates', 'Tailwind CSS 4', 'Bundled Libs', 'Icons'],
  datasets: [{
    data: [40, 25, 20, 15],
    backgroundColor: ['#161616', '#e8055f', '#6b7280', '#d1d5db'],
    borderWidth: 0
  }]
},
options: {
  responsive: true,
  plugins: {
    legend: { position: 'bottom' }
  }
}
{{< /chart >}}

## KaTeX Mathematics

Include the `katex` shortcode once on the page to enable inline and display LaTeX rendering.

Inline math works seamlessly in prose: Euler's identity is \\( e^{i\pi} + 1 = 0 \\), and the golden ratio is \\( \varphi = \frac{1 + \sqrt{5}}{2} \\).

Display equations are centred on their own line:

$$
f(x) = \int_{-\infty}^{\infty} \hat{f}(\xi)\, e^{2\pi i \xi x}\, d\xi
$$

$$
\nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}, \qquad \nabla \times \mathbf{B} = \mu_0 \mathbf{J} + \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}
$$

## TypeIt Typewriter Effect

{{< typeit tag="h3" speed="65" lifeLike="true" breakLines="false" loop="true" >}}
Minimalist magazine grids for Hugo.
Drop-in Blowfish configuration compatibility.
Built with Tailwind CSS 4 — zero Node.js needed.
{{< /typeit >}}

## Syntax-Highlighted Code & Copy Button

Every fenced code block gets Chroma syntax highlighting and a one-click copy button in the top-right corner.

```toml
[params.homepage]
  layout = "magazine"

  [[params.homepage.sections]]
    type = "grid-overlay-3"
    categories = ["food"]
    band = "light"
    header = "boxed"
    title = "Food"
```

```css
:root {
  --c-accent: #e8055f;
  --c-btn: #e8055f;
}

.dark, .band-dark {
  --c-accent: #fb468e;
}
```
