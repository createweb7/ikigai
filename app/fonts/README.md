# Fonts

`fraunces-latin-opsz.woff2` and `fraunces-italic-latin-opsz.woff2` are Fraunces (SIL Open Font
License 1.1, © The Fraunces Project Authors, https://github.com/undercasetype/Fraunces),
self-hosted to keep the first load small.

They are the Google Fonts "latin" subsets with the weight pinned to 420 (the only weight the
site uses, `font-display` in `app/globals.css`) and the optical-size axis kept at 14–144, so
large headlines get the display cut. About 35 KB + 42 KB instead of 67 KB + 82 KB.

To rebuild (needs `pip install fonttools brotli`), from the Google Fonts latin woff2 files
with the `opsz` and `wght` axes:

```sh
fonttools varLib.instancer Fraunces-latin.woff2 wght=420 opsz=14:144 -o fraunces-latin-opsz.woff2
fonttools varLib.instancer Fraunces-Italic-latin.woff2 wght=420 opsz=14:144 -o fraunces-italic-latin-opsz.woff2
```

Need another weight later (for example a bolder headline)? Keep a `wght` range instead of a
single value and update the `weight` in `app/layout.tsx`.

Hanken Grotesk (body, navigation, buttons) still comes from `next/font/google`.
`₹` is in neither font's latin subset: `lib/rupee.tsx` renders it in a system font.
