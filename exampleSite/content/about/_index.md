+++
title = "About"
description = "About FolioGrid, a minimalist, grid-based magazine theme for Hugo, and how to install it."
+++

{{< lead >}}
This is the example site for **FolioGrid**, a minimalist, grid-based magazine theme for [Hugo](https://gohugo.io). All posts, names and images here are placeholders.
{{< /lead >}}

{{< github repo="amyuki/hugo-theme-foliogrid" >}}

{{< buttons >}}
{{< button href="https://github.com/amyuki/hugo-theme-foliogrid/releases/latest" icon="download" >}}Latest release{{< /button >}}
{{< button href="https://github.com/amyuki/hugo-theme-foliogrid/issues" icon="bug" >}}Report an issue{{< /button >}}
{{< /buttons >}}

## Installation

{{< alert icon="circle-info" >}}
You need **Git** and **Hugo** 0.158.0 or later (the extended edition isn't required), and a Hugo site to add the theme to.
{{< /alert >}}

{{< tabs >}}
{{< tab label="Git submodule" icon="github" >}}
1. From your site's directory, add the theme:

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
{{< /tab >}}
{{< tab label="Hugo Modules" icon="code" >}}
This method also needs **Go**.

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

3. Run `hugo server`. Hugo downloads the theme on the first run. Update it later with `hugo mod get -u`.
{{< /tab >}}
{{< tab label="Manual" icon="download" >}}
Download the zip from the [latest release](https://github.com/amyuki/hugo-theme-foliogrid/releases/latest), extract it into `themes/`, and set `theme = "hugo-theme-foliogrid"`.
{{< /tab >}}
{{< /tabs >}}

## Next steps

This site's [`hugo.toml`](https://github.com/amyuki/hugo-theme-foliogrid/blob/main/exampleSite/hugo.toml) is a good starting point for your own configuration. The [README](https://github.com/amyuki/hugo-theme-foliogrid#configuration) covers the magazine homepage, the sidebar and footer, colours and fonts, and the other settings.

FolioGrid reads the same parameter names as [Blowfish](https://github.com/nunocoracao/blowfish), so a Blowfish site can switch with little or no config change.
