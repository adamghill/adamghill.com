# bebop.adamghill.com

The [dj-bebop](https://github.com/adamghill/dj-bebop) homepage. Run it with `just serve-bebop`.

- `templates/index.html`: the page. The numbers come from the benchmark tables in dj-bebop's README.
  When they change, update the ticker, the tabs, the liner notes and the hero sleeve. The comments
  next to the bars and meters say how their sizes are worked out. Django renders this file, so code
  samples with `{{ }}` or `{% %}` need `{% verbatim %}`.
- `templates/remix.html`: `/remix`, one app in stock Django and with the bonus tracks. Its code is
  excerpted from [record-shop](https://github.com/adamghill/record-shop), so change both together.
  Its second nav bar lists its sections.
- `static/styles.css`: everything visual. Colors are CSS variables at the top (`--accent` is
  saffron, `--deep` is petrol green).
- `static/tabs.js`: turns the "Nothing to rewrite" panels, and the Templates and Tasks examples on `/remix`,
  into tabs. Without JavaScript the panels show one after another.
- `static/nav.js`: highlights the nav link of the section in view.
- `static/fonts/`: Archivo (variable, width and weight) and IBM Plex Mono 400/600, Latin subset,
  both under the SIL Open Font License.
- `content/llms.txt`: setup steps for coding agents. Update it when the install steps, settings or
  supported versions change. It's only served if `extra_file_names` in `coltrane.toml` includes `llms.txt`.
- `content/robots.txt`: also keeps `content/` in git. Without that folder `/sitemap.xml` is a 500.
- `static/favicon.svg`, `static/apple-touch-icon.png`, `static/og.png`: the icons and the social
  preview image. The PNGs are rendered from `_src/` with headless Chrome:

```bash
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot="$PWD/sites/bebop/static/og.png" "file://$PWD/sites/bebop/_src/og.html"
"$chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=180,180 --screenshot="$PWD/sites/bebop/static/apple-touch-icon.png" "file://$PWD/sites/bebop/_src/icon.html"
```

## Adding a library

Copy a row in "The lineup" and update the count and the ensemble name
above the list (trio, quartet, quintet, sextet, septet, octet, then big band). Add a footer link,
and a tab in "Nothing to rewrite" if it speeds up something people can see.

## Bonus tracks

Other Django libraries that add features rather than speed. They are not installed by dj-bebop.
Add a row to Side C (building) or Side D (running), renumber the tracks after it, and update the
track count above the heading. If `/remix` has a section for the library, add a
`to-remix` link to it.
