# MoonFort browser assets

Use the isolated MoonBit module in this directory to rebuild or check the
browser code, the offline form generator and both Node test clients.

```sh
cd tools/browser
moon fmt
moon info --target js
moon check --target js --deny-warn
moon build --target js --release --deny-warn
moon run build --target js
moon run build --target js -- --check
```

For verification alone, skip the first `moon run build` command. The check
compares all four checked-in outputs byte for byte with compiler output
and the assembled form template. Build the native reviewer after generation.

- `workbench` supplies the embedded SQLite and CSV review UI.
- `form` and `grant` implement the offline editor. `author` exports
  `generateHtml` and `requestAuthoringRuntime` and prints the standalone page
  when invoked as the CLI. The builder hashes the compiled script and style
  for the content security policy. The page works without a network.
- `grant_test` and `workbench_test` share a small Node DOM harness. The
  workbench client checks served code against the local compiled asset before
  loading it. The grant test exercises the emitted page and optionally checks
  the downloaded request against an isolated synthetic publisher configuration.

See [synthetic verification](../review/README.md) for the end-to-end commands.
The tests cover controls and saved bytes. They do not certify browser layout,
file picker behavior or platform enforcement.
