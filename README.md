# Benchpress Docs Theme

Shared documentation theme for Benchpress sites. Add this repository as a submodule at `themes/docs` and set `theme: themes/docs` in `config/main.yml`.

```sh
git submodule add https://github.com/Association-Mallouestan/benchpress-theme-docs.git themes/docs
git submodule update --init --recursive
```

Clone consuming sites with `git clone --recurse-submodules` so the theme is present before running Benchpress.

## Site configuration

Set site-specific identity and navigation in `data/docsTheme.yml`. The filename becomes the `docsTheme` data key, so put the settings directly at the YAML root (do not add another `docsTheme:` wrapper). The theme uses this data for its title, brand, navigation, and guide-list text. Internal theme links pass through Benchpress's base-path helper; absolute HTTP(S) links remain external.

```yaml
title: Documentation
brand:
  name: Example
  mark: E
  label: docs
primaryNavigation:
  - title: Guides
    url: /r/
    activePrefix: /r/
callToAction:
  title: Browse guides
  url: /r/
sidebar:
  title: Getting started
  items:
    - title: Overview
      url: /
    - title: All guides
      url: /r/
footerText: Example Documentation
footerNavigation:
  - title: Guides
    url: /r/
guideDescription: Guides and reference material.
defaultAuthor: Example documentation
```

Optional navigation `activePrefix` values control when a link is highlighted. Use absolute HTTP(S) URLs for external links. Article folder sections are generated from Benchpress's `groupBy.folders` collection and use each folder's metadata title when available.
