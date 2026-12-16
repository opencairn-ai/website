[![Codename: OpenCairn. Preview. The sovereign, open source AI stack. A Mozilla × Mila research collaboration.](.github/banner.png)](https://opencairn.ai)

# OpenCairn website

The website of OpenCairn, the sovereign, open source AI stack from [Mozilla](https://www.mozilla.org/en-US/) and [Mila](https://mila.quebec/en): [opencairn.ai](https://opencairn.ai).

## Layout

```
public/
  index.html                              Homepage and approach carousel
  stack.html, recipes.html, roadmap.html   Architecture, model recipes and roadmap
  copy/en.js, copy/fr.js                  Site copy, one file per language
  css/styles.css                          Styles; light and dark color tokens at the top
  js/app.js                               Fills in the copy; pop-ups, theme switch
  js/recipes-load.js                      Reads the model recipes from opencairn-stack in the browser
  fonts/                                  Space Grotesk, Geist Pixel Square and JetBrains Mono
  assets/opencairn-logo*.svg              Wordmark, light and dark, from the design system
  assets/og-card.png                      Share card for link previews (the image a link shows)
  site.webmanifest, robots.txt, sitemap.xml
reference/og-card/                        Earlier HTML share card and its original wordmark
TEMPLATES.md                              The shared templates (intro, table, filters, card…) for any new page
.github/workflows/pages.yml               Publishes public/ to GitHub Pages on every push to main
.github/banner.png                        Banner at the top of this README (not published)
```

## Model recipes

This repository holds no recipes. The Model Recipes page reads them from
[opencairn-ai/opencairn-stack](https://github.com/opencairn-ai/opencairn-stack)
while a visitor reads the page. A new recipe in that repository appears here
within 30 minutes. A visitor who opens that page sends that visitor's IP
address to GitHub.

## Contributing, security and conduct

See [CONTRIBUTING.md](CONTRIBUTING.md). To report a vulnerability, see [SECURITY.md](SECURITY.md). Do not open a public issue for it. Everyone follows the [code of conduct](CODE_OF_CONDUCT.md).

## License

Apache License 2.0, see [LICENSE](LICENSE). The fonts have their own license:

- Space Grotesk (`public/fonts/`): SIL Open Font License, see `public/fonts/SpaceGrotesk-OFL.txt`.
- Geist Pixel Square (`public/fonts/`): SIL Open Font License, see `public/fonts/GeistPixel-OFL.txt`.
- JetBrains Mono (`public/fonts/`): SIL Open Font License, see `public/fonts/JetBrainsMono-OFL.txt`.

The license gives no right to use the OpenCairn name and logos (section 6 of the license).
