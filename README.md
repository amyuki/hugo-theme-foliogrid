# FolioGrid

[![Minimum Hugo Version](https://img.shields.io/static/v1?label=min-HUGO-version&message=0.146.0&color=blue&logo=hugo)](https://github.com/gohugoio/hugo/releases/tag/v0.146.0)
[![License: MIT](https://img.shields.io/github/license/amyuki/hugo-theme-foliogrid)](https://github.com/amyuki/hugo-theme-foliogrid/blob/main/LICENSE)
[![Latest release](https://img.shields.io/github/v/release/amyuki/hugo-theme-foliogrid)](https://github.com/amyuki/hugo-theme-foliogrid/releases/latest)
[![Release](https://github.com/amyuki/hugo-theme-foliogrid/actions/workflows/release.yml/badge.svg)](https://github.com/amyuki/hugo-theme-foliogrid/actions/workflows/release.yml)

FolioGrid is a minimalist, grid-based magazine and editorial theme for [Hugo](https://gohugo.io), crafted for clarity, speed and structured storytelling. It's built with Tailwind CSS 4 and lays your posts out in configurable magazine blocks: boxed grids, overlay cards, lists and image banners, on light, grey or dark bands.

FolioGrid uses the **same configuration parameters and partial names as [Blowfish](https://github.com/nunocoracao/blowfish)**, so an existing Blowfish site can switch themes with little or no config change.

![FolioGrid screenshot](https://raw.githubusercontent.com/amyuki/hugo-theme-foliogrid/main/images/screenshot.png)

🐛 [Bug reports & issues](https://github.com/amyuki/hugo-theme-foliogrid/issues)

## Features

- Fully responsive layout built with Tailwind CSS 4, no Node.js needed to build your site
- **Magazine homepage** assembled from blocks: `grid-3`, `grid-boxed-3`, `grid-overlay-3`, `list`, `list-2`, `list-reverse`, `banners` and a 2/3 + 1/3 `columns` row
- Blocks pick posts by tags, categories or series, with count and offset; full-width light or dark bands
- Other homepage layouts: page, profile, hero, card, background, landing, or your own custom partial
- Section titles in several styles: modern, minimal, boxed, or none
- Dark mode (forced on/off or auto-switching with user toggle)
- Colour schemes through CSS variables, plus a separate font setting for CJK text
- Six header layouts (basic, fixed, fixed-fill, fixed-fill-blur, fixed-gradient, floating), dropdown menus and three mobile menu styles
- Right or left sidebar with About, term list, tag cloud and recent-post widgets
- Footer with post columns, footer menu and scroll-to-top button
- Article hero styles (basic, big, background, thumbAndBackground), breadcrumbs and reading progress bar
- Scrollable, smart table of contents, heading anchors and code copy buttons
- Series, related articles, multiple authors and author badges
- Zen mode, word count, reading time and "last updated" dates
- Firebase views and likes
- Client-side search powered by Fuse.js
- 48 shortcodes, including:
  - alerts and admonitions, accordions, tabs, carousels and galleries with a lightbox
  - timelines, steps, stats and feature grids
  - GitHub / GitLab / Gitea / Forgejo / Codeberg / Hugging Face repo cards with live star counts
  - Mermaid diagrams, Chart.js charts, KaTeX maths and TypeIt
  - route maps from GPX files, with distance, ascent and an elevation profile
  - YouTube Lite and video embeds, plus buttons and badges
- Image zoom on article images
- SEO and sharing:
  - Open Graph, Twitter cards and schema.org data
  - sitemap, RSS, robots.txt and an optional `llms.txt`
  - sharing links for social networks
- Analytics: Google Analytics, Fathom, Umami and Seline; site verification tags; AdSense
- Buy Me a Coffee and Ko-fi widgets
- Multilingual, with English, Traditional Chinese and Simplified Chinese translations included
- 404 page with a random quote and search

## Installation

> **Note:** Make sure **Git** and **Hugo** (extended not required, 0.146.0 or later) are installed, and that you have created a Hugo site.

### Git submodule

1. From your site's directory:

   ```shell
   git init
   git submodule add -b main https://github.com/amyuki/hugo-theme-foliogrid.git themes/hugo-theme-foliogrid
   ```

2. Set the theme in your site configuration (`hugo.toml`, or `config/_default/hugo.toml`):

   ```toml
   theme = "hugo-theme-foliogrid"
   ```

3. Run `hugo server` and open the address it prints.

To update the theme later, run `git submodule update --remote --merge`.

### Hugo Modules

> **Note:** This method also needs **Go**.

1. Initialise Hugo Modules in your site:

   ```shell
   hugo mod init github.com/<username>/<repo-name>
   ```

2. Add the theme as a module import:

   ```toml
   [module]
     [[module.imports]]
       path = "github.com/amyuki/hugo-theme-foliogrid"
   ```

3. Run `hugo server`. Hugo downloads the theme on first run. Update it with `hugo mod get -u`.

### Manual

Download the zip from the [latest release](https://github.com/amyuki/hugo-theme-foliogrid/releases/latest), extract it into `themes/`, and set `theme = "hugo-theme-foliogrid"`.

## Example site

[`exampleSite/`](exampleSite) is a small English demo with dummy posts and a full magazine homepage config.
Run it from the theme folder:

```shell
cd exampleSite
hugo server --themesDir ../..
```

Its [`hugo.toml`](exampleSite/hugo.toml) is a good starting point for your own configuration.

## Configuration

FolioGrid reads Blowfish's parameter names: `article.*`, `list.*`, `taxonomy.*`, `term.*`, `header.*`, `footer.*`, `homepage.*`, `author.*`, analytics and so on. If you're coming from Blowfish, change `theme` and keep your config. The sections below cover what FolioGrid adds.

### Search

Search needs the JSON output on the home page:

```toml
# hugo.toml
[outputs]
  home = ["HTML", "RSS", "JSON"]   # add "LLMS" to also publish /llms.txt
```

```toml
# params.toml
enableSearch = true
```

### Magazine homepage

`magazine` is the default `homepage.layout`. Each `[[homepage.sections]]` entry is one block:

```toml
[homepage]
  layout = "magazine"

  [[homepage.sections]]           # three latest posts in a category, no title
    type = "grid-boxed-3"
    categories = ["development"]
    header = "none"

  [[homepage.sections]]           # 2/3 + 1/3 row
    type = "columns"
    [[homepage.sections.main]]
      type = "list-reverse"
      categories = ["games"]
      posts = 2
      title = "Game"
      url = "/categories/games/"
    [[homepage.sections.main]]
      type = "list-2"
      categories = ["games"]
      posts = 2
      offset = 2                  # skip the two shown above
      ratio = "none"              # no thumbnails
      title = "More Game"
    [[homepage.sections.side]]
      type = "list"               # no filter = latest posts site-wide
      posts = 5
      ratio = "none"
      title = "Latest"

  [[homepage.sections]]           # white text on images, on a light grey band
    type = "grid-overlay-3"
    tags = ["Reading"]
    band = "light"                # "light" | "dark"
    header = "boxed"
    title = "Read"
    url = "/tags/reading/"

  [[homepage.sections]]           # four image tiles with a title, subtitle and link
    type = "banners"
    [[homepage.sections.items]]
      title = "About"
      subtitle = "Me"
      url = "/about/"
      image = "/images/about.jpg"
```

| Option | Applies to | Meaning |
|---|---|---|
| `type` | all | `grid-3`, `grid-boxed-3`, `grid-overlay-3`, `list`, `list-2`, `list-reverse`, `banners`, `columns` |
| `tags` / `categories` / `series` | post blocks | Terms to pick posts from. Leave all out for the latest posts in `mainSections` |
| `posts`, `offset` | post blocks | How many posts to show, and how many to skip |
| `title`, `url` | all | Block title, and the link behind it |
| `header` | all | `modern aligned` (default), `modern`, `minimal`, `minimal aligned`, `boxed`, `none` |
| `band` | all | Full-width `light` or `dark` background |
| `ratio` | post blocks | Image ratio such as `16/9` or `3/4`; `none` hides images |
| `excerpt` | post blocks | Excerpt length in characters; `0` hides it |
| `align` | `grid-3` | `center` (default) or `left` |
| `kicker` | post blocks | Line above post titles: `categories` (default), `tags` or `none`. Set `homepage.kicker` to change all blocks at once |
| `items` | `banners` | List of `{ image, title, subtitle, url }`; external links open in a new tab |

### Sidebar and footer columns

```toml
[sidebar]
  position = "right"              # "left", or "none" to hide it
  [[sidebar.widgets]]
    type = "about"                # uses params.author
    ratio = "4/3"                 # photo crop: "3/4" for a portrait photo, "1/1", or "auto"
  [[sidebar.widgets]]
    type = "terms"                # term list with counts
    taxonomy = "categories"
    limit = 10
  [[sidebar.widgets]]
    type = "tag-cloud"
    limit = 25

[[footer.columns]]
  title = "Marketing"
  categories = ["digital-marketing"]
  url = "/categories/digital-marketing/"
```

On article pages that have a table of contents, the sidebar shows only the TOC.

### Page titles

Browser and search-result titles read `Page title · Site title`. A page with `seoTitle` in its front matter uses that title as is, without the site name. Change the separator, or drop the site name from every page title, with:

```toml
titleSeparator = "|"

[seo]
  disableTitleSuffix = true
```

### Route maps (GPX)

Put a recorded track in your site's `assets/gpx/` folder and name it in a post:

```go-html-template
{{< gpx "ridge-walk" "Morning ridge walk" >}}
```

This shows `assets/gpx/ridge-walk.gpx` on a contour map, with distance, ascent, descent, highest point and an elevation profile. A track without heights shows how far it gets from the start instead. Named parameters work too: `{{< gpx src="ridge-walk" title="Morning ridge walk" >}}`.

The figures are worked out when Hugo builds the site. Leaflet is bundled with the theme and loads only when a map is about to scroll into view.

> **Privacy:** GPX files hold timestamps, and often heart rate. Keep them in `assets/gpx/`: the theme publishes only thinned coordinates and heights from there. Files in `static/` or in a post's own folder are published as they are. The map shows where a track starts, so trim it first if it starts at your home, for example with [gpx.studio](https://gpx.studio/).

Map tiles come from [OpenTopoMap](https://opentopomap.org/), a free volunteer service, so each reader's browser contacts their server. To use another tile service:

```toml
# params.toml
[gpx]
  tiles = "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
  attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  maxZoom = 19
```

### Colours and fonts

Set `colorScheme = "<name>"` and create `assets/css/schemes/<name>.css` in your site to override the theme's colour variables:

```css
:root { --c-accent: #e8055f; --c-btn: #e8055f; }
.dark, .band-dark { --c-accent: #fb468e; }
```

The theme loads Montserrat, Archivo and Roboto from Google Fonts (`googleFonts = false` turns this off). To give CJK text its own font from Google Fonts while Latin text keeps the theme fonts, set:

```toml
cjkFont = "Noto Serif TC"
```

## Customising

- **Extra CSS:** put it in your site's `assets/css/custom.css`. It's appended after the theme stylesheet.
- **Head and footer hooks:** add `layouts/partials/extend-head.html` (cached), `extend-head-uncached.html` or `extend-footer.html` to your site for analytics tags, fonts or scripts.
- **Overriding templates:** copy any file from the theme's `layouts/` into your site's `layouts/` at the same path and edit it.

### Developing the theme

The compiled stylesheet (`assets/css/compiled/main.css`) is committed, so sites using the theme never need Node.js. If you change templates or `assets/css/main.css` in the theme itself, rebuild it:

```shell
npm install
npm run dev     # watch mode
npm run build   # minified build before committing
```

Tailwind only includes classes it finds in the theme's own files. A utility class used only in your site's templates won't be generated, so style those with `custom.css` instead.

### Releasing

Push a version tag to publish a GitHub release:

```shell
git tag v0.1.0
git push origin v0.1.0
```

The [release workflow](.github/workflows/release.yml) checks that `assets/css/compiled/main.css` matches a fresh build, then creates the release with generated notes and a zip of the theme, and publishes `exampleSite/` to GitHub Pages as the [demo](https://amyuki.github.io/hugo-theme-foliogrid/). Tags with a hyphen (`v0.2.0-beta`) are marked as pre-releases and don't update the demo.

The demo needs GitHub Pages enabled once: **Settings → Pages → Source: GitHub Actions**.

## Credits

- Parameter and partial naming, translations and several data files follow [Blowfish](https://github.com/nunocoracao/blowfish) by Nuno Coração (MIT).
- Bundled libraries: [Fuse.js](https://www.fusejs.io/), [KaTeX](https://katex.org/), [Mermaid](https://mermaid.js.org/), [Chart.js](https://www.chartjs.org/), [Packery](https://packery.metafizzy.co/), [Leaflet](https://leafletjs.com/) and [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed).
- Icons from [Font Awesome Free](https://fontawesome.com/) (CC BY 4.0).

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the full list of third-party files and their licences.

## License

FolioGrid is released under the [MIT License](LICENSE).
