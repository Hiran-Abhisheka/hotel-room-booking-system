# Local Fonts (`client/public/fonts`)

No external font CDNs are used. Add local `.woff2` files here if you want custom web fonts; if any file is absent, the CSS stack falls back cleanly to system fonts (`Iowan Old Style` / `Palatino Linotype` / `Georgia` for display, `system-ui` / `Segoe UI` / `Roboto` for body).

## Expected filenames

- `PlayfairDisplay-Regular.woff2` *(preloaded in `index.html`)*
- `PlayfairDisplay-Italic.woff2` *(optional, used for italic two-tone accent words)*
- `Fraunces-Regular.woff2` *(optional display fallback)*
- `DMSans-Regular.woff2` *(preloaded in `index.html`)*
- `DMSans-Medium.woff2` *(optional)*
- `DMSans-Bold.woff2` *(optional)*

## Licence reminder

Only commit open-source font files (such as SIL Open Font License `.woff2` downloads for Playfair Display, Fraunces, and DM Sans) and record their source and licence alongside your project documentation.
