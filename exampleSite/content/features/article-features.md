+++
title = "Article Layouts, Series & Editorial Tools"
date = 2026-07-20T09:00:00Z
lastmod = 2026-07-28T14:00:00Z
description = "Hero styles, multi-author bylines, author badges, Zen mode, smart table of contents, series, sharing links, archive and llms.txt."
tags = ["Showcase", "Editorial", "Layouts"]
series = ["FolioGrid Showcase"]
series_order = 4
authors = ["alex", "maya"]
heroStyle = "basic"
showAuthorBottom = true
featureimage = "/images/books.jpg"
+++

{{< lead >}}
Beyond shortcodes, FolioGrid includes a complete set of editorial reading features. This article itself demonstrates the `basic` hero style, multiple authors (`alex` and `maya`), author badges, a bottom author box, a "last updated" date, breadcrumbs, Zen mode and series navigation.
{{< /lead >}}

## Article Hero Styles

The first four parts of this series each use a different `heroStyle` so you can compare them directly:

| Hero Style | Description | Live Example |
|---|---|---|
| `background` | Full-bleed blurred background image behind the header | [Part 1: Shortcodes & UI](/features/shortcodes-ui/) |
| `big` | Large wide feature image above the article content | [Part 2: Diagrams, Charts & Math](/features/diagrams-charts-math/) |
| `thumbAndBackground` | Sharp thumbnail paired with an ambient blurred backdrop | [Part 3: Media, Galleries & Repo Cards](/features/media-and-embeds/) |
| `basic` | Clean inline header and feature image inside the content column | **This article (Part 4)** |

## Reading Experience

### Zen Mode & Reading Progress Bar

- Look at the metadata line under the title: click the **expand icon** (`showZenMode = true`) to toggle distraction-free **Zen Mode**, hiding the header, sidebar and footer chrome.
- As you scroll down this page, the thin **reading progress bar** (`showReadingProgress = true`) tracks your position along the top edge of the viewport.

### Smart Table of Contents & Heading Anchors

On wide screens, the right sidebar automatically switches from site widgets to a sticky, scrollable **Table of Contents** that highlights the active section as you read. On mobile, it collapses neatly into a disclosure panel above the article. Hover over any heading to reveal its `#` anchor link.

### Word Count, Reading Time & Last Updated

Every article header displays the publication date, word count and estimated reading time. Because this post sets `lastmod` to a later date than `date` (with `showDateUpdated = true`), the metadata bar also shows the **Updated** date.

## Multiple Authors & Author Badges

When a page lists `authors = ["alex", "maya"]` in its front matter and matching profiles exist in `data/authors/*.json`, FolioGrid renders:

1. **Author badges** right under the metadata line (`showAuthorsBadges = true`), linking to each author's archive page ([Alex Doe](/authors/alex/) and [Maya Lin](/authors/maya/)).
2. **Author cards** at the bottom of the article (`showAuthorBottom = true`) with avatars, bios and social links — or a compact author bar under the title when `showAuthorBottom = false`.

## Series, Related Content & Sharing

- **Series:** Open the **Part of a series: FolioGrid Showcase** panel at the top or bottom of this article to jump between all five showcase guides.
- **Sharing Links:** Scroll to the bottom of the article for one-click social sharing buttons (X/Twitter, Bluesky, Mastodon, LinkedIn, Reddit and Email).
- **Related Articles:** Below the sharing links, Hugo's related content engine surfaces other posts sharing tags or topics.

## Site-Wide Features

{{< feature-grid columns="2" >}}
  {{< feature icon="list" title="Year-Grouped Archive" url="/archive/" label="Open Archive" >}}
  A compact chronological archive page (`type = "archive"`) with year jump links and category tags.
  {{< /feature >}}
  {{< feature icon="file-lines" title="llms.txt Output" url="/llms.txt" label="View /llms.txt" >}}
  Add `"LLMS"` to `[outputs] home` to publish a machine-readable site index for AI tools and crawlers.
  {{< /feature >}}
  {{< feature icon="search" title="Client-Side Search" url="/" label="Try Search in Header" >}}
  Click the magnifying glass icon in the top navigation bar (or press `/`) to search all posts and showcase pages with Fuse.js.
  {{< /feature >}}
  {{< feature icon="circle-question" title="404 Page with Quote & Search" url="/404.html" label="Preview 404 Page" >}}
  The built-in 404 page pairs a random literary quote with a direct search trigger so visitors never hit a dead end.
  {{< /feature >}}
{{< /feature-grid >}}
