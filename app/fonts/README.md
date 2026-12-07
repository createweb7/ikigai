# Fonts

`archivo-latin-var.woff2` is Archivo (SIL Open Font License 1.1, © The Archivo Project
Authors, https://github.com/Omnibus-Type/Archivo), self-hosted to keep the first load small.

It is the Google Fonts "latin" subset, limited to the axes the site uses:
weight 400–700 and width 75–125% (about 76 KB instead of 90 KB). To rebuild it from the
full variable font (needs `pip install fonttools brotli`):

```sh
fonttools varLib.instancer Archivo-VariableFont.ttf wght=400:700 wdth=75:125 -o ranged.ttf
pyftsubset ranged.ttf --layout-features='*' --flavor=woff2 --output-file=archivo-latin-var.woff2 \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
```

Need weight 300 or 800 later? Widen the `wght` range and rebuild.
