# The AI Xchange

A daily blog on AI and technology, built as a plain HTML, CSS and JavaScript site.

## How it is organised

- `posts/` holds one Markdown file per day, named `YYYY-MM-DD-slug.md`.
- `content/about.md` is the About page.
- `assets/` holds the stylesheet and the small script for the day grid, archive filters and reading bar.
- `build.mjs` turns all of that into the finished site in `docs/`. It needs Node 18 or later and nothing else.

## Build

```
node build.mjs
```

Open `docs/index.html` in a browser to read the site locally.

## Publish on GitHub Pages

1. Put this folder in a GitHub repository.
2. In the repository's Settings, open Pages, choose "Deploy from a branch", pick the main branch and the `/docs` folder.
3. Once the address is live, set `url` near the top of `build.mjs` to it and build again, so the RSS feed carries full links.

## Writing a post

Each post starts with a header like this:

```
---
title: "A short title"
subtitle: "One sentence that says what happened."
date: 2025-03-01 09:00:00 +0530
categories: [Launches]
tags: [OpenAI, models]
---
```

The shelves are Launches, Research, Open Source, People, Business and Xchange. End each news post with its sources:

```
<div class="sources" markdown="1">
## Sources
- [Page title, Publisher, date](https://example.com/page)
</div>
```
