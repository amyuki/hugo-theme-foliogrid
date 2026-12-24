+++
title = "Shortcodes & UI Components"
date = 2026-07-25T09:00:00Z
lastmod = 2026-07-28T10:00:00Z
description = "Alerts, admonitions, accordions, tabs, timelines, steps, stats, feature grids, buttons, badges and more."
tags = ["Showcase", "Shortcodes", "UI"]
series = ["FolioGrid Showcase"]
series_order = 1
heroStyle = "background"
featureimage = "/images/desk.jpg"
+++

{{< lead >}}
FolioGrid ships with 48 shortcodes styled to match the magazine grid. This page demonstrates the core UI, layout and editorial components — using the `background` hero style.
{{< /lead >}}

## Alerts & Admonitions

### Alert shortcode

{{< alert >}}
**Heads up!** This is the default alert shortcode using the `triangle-exclamation` icon.
{{< /alert >}}

{{< alert icon="circle-info" >}}
You can pass any bundled icon name, such as `circle-info`, `lightbulb`, `fire` or `check`.
{{< /alert >}}

{{< alert icon="lightbulb" cardColor="#1f2937" iconColor="#fbbf24" textColor="#f9fafb" >}}
Custom colours are supported via `cardColor`, `iconColor` and `textColor`.
{{< /alert >}}

### GitHub-style admonitions

FolioGrid's blockquote render hook turns standard Markdown alerts into styled admonitions — including collapsible ones with `+` (open) or `-` (closed).

> [!NOTE]
> Useful information that readers should know, even when skimming content.

> [!TIP]
> Set `enableSearch = true` and add `"JSON"` to `[outputs] home` to enable instant Fuse.js search.

> [!WARNING]
> Changing Tailwind utility classes inside the theme requires rebuilding `assets/css/compiled/main.css`.

> [!CAUTION]
> Keep `unsafe = true` in `[markup.goldmark.renderer]` if your posts embed raw HTML inside shortcodes.

> [!INFO]+ Collapsible admonition (expanded by default)
> Add a `+` right after `[!TYPE]` to make an admonition collapsible and open by default.

> [!QUESTION]- Collapsible admonition (collapsed by default)
> Add a `-` right after `[!TYPE]` to start it closed until clicked.

## Feature Grid

{{< feature-grid columns="3" >}}
  {{< feature icon="wand-magic-sparkles" title="Magazine Blocks" url="/" label="See homepage" >}}
  Assemble your front page from boxed grids, overlay cards, lists, banners and 2/3 + 1/3 column rows.
  {{< /feature >}}
  {{< feature icon="moon" title="Dark Mode" >}}
  Auto-switches with system preference or lets readers toggle light and dark mode in the header.
  {{< /feature >}}
  {{< feature icon="search" title="Fuse.js Search" >}}
  Client-side fuzzy search over your titles, sections, tags and summaries with keyboard shortcuts.
  {{< /feature >}}
{{< /feature-grid >}}

## Stats

{{< stats columns="3" >}}
  {{< stat value="48" label="Shortcodes" >}}
  Ready-to-use editorial, layout, media and data components.
  {{< /stat >}}
  {{< stat value="8" label="Homepage Blocks" >}}
  Mix grids, lists, overlays, banners and column rows freely.
  {{< /stat >}}
  {{< stat value="0" label="Node.js Required" >}}
  Precompiled Tailwind CSS 4 ships directly with the theme.
  {{< /stat >}}
{{< /stats >}}

## Tabs

Tabs with the same `group` attribute stay synchronised across the page.

{{< tabs group="install" default="Git Submodule" >}}
  {{< tab label="Git Submodule" icon="code" >}}
Add FolioGrid as a Git submodule:

```shell
git submodule add -b main https://github.com/amyuki/hugo-theme-foliogrid.git themes/hugo-theme-foliogrid
```
  {{< /tab >}}
  {{< tab label="Hugo Modules" icon="globe" >}}
Import FolioGrid as a Hugo module in `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = "github.com/amyuki/hugo-theme-foliogrid"
```
  {{< /tab >}}
  {{< tab label="Manual Zip" icon="download" >}}
Download the latest release archive from GitHub, extract it into `themes/hugo-theme-foliogrid`, and set `theme = "hugo-theme-foliogrid"`.
  {{< /tab >}}
{{< /tabs >}}

## Accordions

{{< accordion mode="collapse" >}}
  {{< accordionItem title="Does FolioGrid work with Blowfish configs?" icon="circle-question" open="true" >}}
Yes. FolioGrid reads Blowfish's parameter names (`article.*`, `list.*`, `header.*`, `footer.*`, `homepage.*`, `author.*`), so migrating is mostly a matter of switching `theme`.
  {{< /accordionItem >}}
  {{< accordionItem title="Can I customise colours and CJK fonts?" icon="wand-magic-sparkles" >}}
Set `colorScheme = "<name>"` and override CSS variables in `assets/css/schemes/<name>.css`. For CJK typography, set `cjkFont = "Noto Serif TC"` (or any Google Font).
  {{< /accordionItem >}}
  {{< accordionItem title="How does the sidebar work on articles?" icon="list" >}}
On article pages that have a Table of Contents, the sidebar automatically displays the sticky scrollable TOC. On list pages and pages without a TOC, it shows your configured sidebar widgets.
  {{< /accordionItem >}}
{{< /accordion >}}

## Steps

{{< steps >}}
  {{< step number="1" title="Install the theme" >}}
  Add FolioGrid via Git submodule or Hugo Modules and set `theme = "hugo-theme-foliogrid"`.
  {{< /step >}}
  {{< step number="2" title="Configure your homepage blocks" >}}
  Define `[[params.homepage.sections]]` entries using `grid-boxed-3`, `columns`, `grid-overlay-3`, `grid-3` or `banners`.
  {{< /step >}}
  {{< step number="3" title="Publish your site" >}}
  Run `hugo` — no Node.js or PostCSS build step is required.
  {{< /step >}}
{{< /steps >}}

## Timeline

{{< timeline >}}
  {{< timelineItem icon="star" header="Theme Architecture" badge="Step 1" subheader="Tailwind CSS 4 + Hugo 0.158+" md="true" >}}
  Built around semantic CSS variables (`--c-bg`, `--c-head`, `--c-accent`) and a precompiled stylesheet.
  {{< /timelineItem >}}
  {{< timelineItem icon="code" header="Blowfish Compatibility" badge="Step 2" subheader="Familiar params & 48 shortcodes" md="true" >}}
  Drop-in support for Blowfish front matter, partials and shortcodes with an editorial magazine aesthetic.
  {{< /timelineItem >}}
  {{< timelineItem icon="globe" header="Multilingual & SEO Ready" badge="Step 3" subheader="EN · 繁體中文 · 简体中文 · llms.txt" md="true" >}}
  Includes Open Graph, Twitter cards, schema.org JSON-LD, sitemap, RSS and optional `/llms.txt`.
  {{< /timelineItem >}}
{{< /timeline >}}

## Buttons, Badges, Keywords & Swatches

### Buttons & CTA

{{< buttons align="start" >}}
  {{< button pageRef="/features/diagrams-charts-math" icon="code" >}}Next: Diagrams & Math{{< /button >}}
  {{< button href="https://github.com/amyuki/hugo-theme-foliogrid" target="_blank" icon="github" >}}GitHub Repo{{< /button >}}
  {{< button href="https://github.com/amyuki/hugo-theme-foliogrid/releases/latest" target="_blank" icon="download" version="latest" repo="https://github.com/amyuki/hugo-theme-foliogrid" >}}Download{{< /button >}}
{{< /buttons >}}

### Badges & Inline Icons

Inline badges {{< badge >}}New{{< /badge >}} {{< badge >}}v1.0{{< /badge >}} {{< badge >}}Hugo 0.158+{{< /badge >}} and inline icons {{< icon "star" >}} {{< icon "heart" >}} {{< icon "mug-hot" >}} work right inside body copy.

### Keyword List

{{< keywordList >}}
  {{< keyword icon="code" >}}Hugo{{< /keyword >}}
  {{< keyword icon="wand-magic-sparkles" >}}Tailwind CSS 4{{< /keyword >}}
  {{< keyword icon="moon" >}}Dark Mode{{< /keyword >}}
  {{< keyword icon="search" >}}Fuse.js{{< /keyword >}}
{{< /keywordList >}}

### Colour Swatches

{{< swatches "#161616" "#e8055f" "#f5f5f5" >}}

### Text Direction (RTL / LTR)

{{< rtl >}}
مرحباً بكم في FolioGrid — دعم كامل للنصوص من اليمين إلى اليسار.
{{< /rtl >}}

{{< ltr >}}
Standard left-to-right text can be explicitly scoped alongside RTL blocks.
{{< /ltr >}}
