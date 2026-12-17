+++
title = "Route Maps from GPX Files"
date = 2026-07-19T09:00:00Z
lastmod = 2026-12-16T09:00:00Z
description = "Turn a recorded GPX track into a contour map with distance, ascent and an elevation profile, worked out when the site is built."
tags = ["Showcase", "Maps", "Travel"]
series = ["FolioGrid Showcase"]
series_order = 5
heroStyle = "background"
featureimage = "/images/mountain.jpg"
+++

{{< lead >}}
Put a track from your watch or phone in `assets/gpx/`, add one line to a post, and the `gpx` shortcode shows the route on a contour map with its figures and elevation profile.
{{< /lead >}}

> [!NOTE]
> Both routes on this page are made up for the demo. Please don't navigate with them.

## A Walk with Heights

{{< gpx "mountain-loop" "Mountain loop" >}}

The map above is this line in the Markdown file:

```go-html-template
{{</* gpx "mountain-loop" "Mountain loop" */>}}
```

The first value is the file name, here `assets/gpx/mountain-loop.gpx`. The second is the title above the map. Named parameters work too:

```go-html-template
{{</* gpx src="mountain-loop" title="Mountain loop" */>}}
```

## A Track without Heights

A swim or a boat trip often has no useful heights. The elevation profile is then left out, and the figures show how far the track gets from its start.

{{< gpx src="lake-crossing" title="Lake loop by boat" >}}

## What the Figures Mean

| Figure | How it is worked out |
|---|---|
| **Distance** | Sum of the steps between all recorded points |
| **Ascent, descent** | Height changes of 5 m or more, so GPS noise doesn't add up; rounded to 10 m |
| **Highest point** | Highest recorded point |
| **Farthest from start** | Longest straight line from the first point; only for tracks without heights |

## What Readers Download

Hugo works out the figures and draws the profile at build time, so both show without JavaScript. Leaflet, the map library, comes with the theme and loads only when a map is about to scroll into view.

## Privacy

GPX files hold timestamps, and often heart rate.

- **Keep them in `assets/gpx/`.** The theme publishes only thinned coordinates and heights from there, and offers no download.
- **Don't put them in `static/` or in a post's own folder.** Hugo publishes those files as they are.
- **Trim the start if it is your home.** The map shows where the track begins. [gpx.studio](https://gpx.studio/), a free online GPX editor, can cut that part off with its [Crop and split](https://gpx.studio/help/toolbar/scissors) tool.

## Other Map Tiles

The tiles come from [OpenTopoMap](https://opentopomap.org/), a free volunteer service. To use another one, set its address and credit line in `params.toml`:

```toml
[gpx]
  tiles = "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
  attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  maxZoom = 19
```
