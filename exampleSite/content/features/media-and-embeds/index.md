+++
title = "Media, Galleries & Repo Cards"
date = 2026-07-27T09:00:00Z
lastmod = 2026-07-28T12:00:00Z
description = "Carousels, Packery masonry galleries with a lightbox, image zoom, YouTube Lite embeds, live repository cards and article cards."
tags = ["Showcase", "Media", "Gallery"]
series = ["FolioGrid Showcase"]
series_order = 3
heroStyle = "thumbAndBackground"
featureimage = "/images/mountain.jpg"
+++

{{< lead >}}
Rich media components built for editorial storytelling — carousels, lightbox galleries, click-to-zoom figures, lightweight YouTube embeds and live repository cards. This page uses the `thumbAndBackground` hero style.
{{< /lead >}}

## Image Carousel

Use the `carousel` shortcode with page-bundle images (or remote URLs) and optional per-slide captions.

{{< carousel images="{mountain.jpg,train.jpg,coffee.jpg}" aspectRatio="16-9" interval="4000" captions="{mountain.jpg:Above the clouds at dawn,train.jpg:Crossing the viaduct by rail,coffee.jpg:Morning flat white}" >}}

## Masonry Gallery with Lightbox

The `gallery` shortcode packs images with Packery and opens a full-screen keyboard-navigable lightbox on click.

{{< gallery >}}
  <img src="mountain.jpg" class="grid-w50" alt="Mountain ridge" />
  <img src="city.jpg" class="grid-w50" alt="Old town street" />
  <img src="coffee.jpg" class="grid-w33" alt="Flat white coffee" />
  <img src="gallery.jpg" class="grid-w33" alt="Exhibition space" />
  <img src="pasta.jpg" class="grid-w33" alt="Handmade pasta" />
{{< /gallery >}}

## Figures & Image Zoom

Article images support click-to-zoom out of the box. Click the figure below to zoom in, or pass `nozoom=true` to opt out.

{{< figure src="train.jpg" alt="Scenic mountain railway" caption="Click this image to test FolioGrid's built-in image zoom." >}}

## YouTube Lite Embed

`youtubeLite` renders a fast thumbnail facade and loads the YouTube player only when clicked.

{{< youtubeLite id="qtIqKaDlqXo" label="Hugo in 100 Seconds" >}}

## Repository Cards

Embed live cards for GitHub, GitLab, Gitea, Forgejo, Codeberg and Hugging Face repositories with build-time metadata and live star/like counts.

### GitHub

{{< github repo="amyuki/hugo-theme-foliogrid" showThumbnail="false" >}}

{{< github repo="gohugoio/hugo" showThumbnail="false" >}}

### Codeberg

{{< codeberg repo="forgejo/forgejo" >}}

## Embedded Article & List Shortcodes

Use the `article` shortcode to embed a single post card, and the `list` shortcode to render a filtered grid of pages (`where="Type" value="posts"`).

### Single Article Card

{{< article link="/posts/night-trains-of-europe/" showSummary="true" compactSummary="true" >}}

{{< list title="Filtered Article List" limit="3" where="Type" value="posts" cardView="true" >}}
