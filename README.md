# ngx-translate + [Locize](https://www.locize.com/?from=ngx-translate-example) example

A minimal Angular 21 sample showing how to load translations from
[Locize](https://www.locize.com/?from=ngx-translate-example) into
[ngx-translate](https://ngx-translate.org/) and push missing keys back to
Locize from dev — analogous to i18next's `saveMissing`.

Stack: Angular 21 · @ngx-translate/core 17 · @ngx-translate/http-loader 17 ·
[locizer](https://github.com/locize/locizer) 6 · TypeScript 5.9 · standalone
components, signals, control-flow templates.

## Getting started

1. Create a free account and a project at
   <https://www.locize.com/?from=ngx-translate-example>, then grab your
   project id and an API key from the project's API page.
2. Either put your project id into
   [`src/app/locize.config.ts`](src/app/locize.config.ts), or keep the
   shipped demo project id to try it out first (every visitor hits the
   same public demo). No API key is shipped: for `saveMissing`, fill in
   `apiKey` for a local dev run, and empty it again before you build for
   production or commit (Angular bundles whatever stands in that file).
3. `npm install && npm start`, then open <http://localhost:4200>.

## What's in this example

### Loading translations — `provideTranslateHttpLoader`

Locize ships two CDN infrastructures (full comparison at
[CDN types: Standard vs. Pro](https://www.locize.com/docs/integration/cdn-types-standard-vs-pro?from=ngx-translate-example)):

- **Standard CDN** at `https://api.lite.locize.app` — BunnyCDN-backed,
  free for generous monthly volumes, 1-hour fixed cache, public-only.
  Default for new Locize projects.
- **Pro CDN** at `https://api.locize.app` — CloudFront-backed, paid,
  supports private downloads, custom caching, namespace backups.

Both serve the same URL shape:
`https://{host}/{projectId}/{version}/{lang}/{namespace}`. The example
picks the host from `cdnType` in
[`src/app/locize.config.ts`](src/app/locize.config.ts) (the shipped demo
project lives on the Pro CDN). ngx-translate's
`provideTranslateHttpLoader` builds the per-language URL by
concatenating `prefix + lang + suffix`, wired in
[`src/app/app.config.ts`](src/app/app.config.ts):

```ts
provideTranslateService({
  loader: provideTranslateHttpLoader({
    prefix: locizeUrlPrefix,  // https://api.locize.app/<id>/latest/
    suffix: locizeUrlSuffix,  // /translation
  }),
  missingTranslationHandler: provideMissingTranslationHandler(
    LocizeMissingTranslationHandler,
  ),
  fallbackLang: 'en',
  lang: 'en',
})
```

### Pushing missing keys back — `MissingTranslationHandler` + `locizer`

[`src/app/locize-missing-translation-handler.ts`](src/app/locize-missing-translation-handler.ts)
calls `locizer.add(namespace, key, value)` whenever ngx-translate hits a
key that's not in the loaded JSON. `locizer` is initialised once at module
load and sends the apiKey **only in dev**. The key string itself is bundled
wherever it stands in `locize.config.ts`, also in a production build, so it
stays empty in this repository.

```ts
locizer.init({
  projectId: locizeConfig.projectId,
  apiKey: isDevMode() ? locizeConfig.apiKey : undefined,
  version: locizeConfig.version,
  cdnType: locizeConfig.cdnType,
})

@Injectable()
export class LocizeMissingTranslationHandler implements MissingTranslationHandler {
  handle(params: MissingTranslationHandlerParams): string {
    locizer.add(locizeConfig.namespace, params.key, params.key)
    return params.key
  }
}
```

The end-to-end flow mirrors the pattern documented for i18next-based
projects — see
[*Unleash the full power of Angular i18next*](https://dev.to/adrai/unleash-the-full-power-of-angular-i18next-4b7o#save-missing)
for the same approach in the i18next ecosystem.

## Production safety

- Keep `locizeConfig.apiKey` out of production bundles. The handler in
  this example sends it only when `isDevMode()`, but the string is bundled
  wherever it stands: leave it empty for production builds, or swap in a
  development-only file through `fileReplacements` in `angular.json`.
- ngx-translate caches loaded namespaces per language, so the Locize CDN
  is hit at most once per language per session. The CDN itself is
  edge-cached.
- For SSR / pre-rendered builds where translations should be baked into
  the build artifact instead of fetched at runtime, see
  [`locize-cli`](https://github.com/locize/locize-cli) and the
  [`locize-download`](https://www.i18next.com/cli/commands/locize)
  command in `i18next-cli`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Dev server at <http://localhost:4200> with HMR |
| `npm run build` | Production build into `dist/` |
| `npm run watch` | Development build, rebuilt on source changes |

## Further reading

- [Locize platform docs](https://www.locize.com/docs?from=ngx-translate-example)
- [ngx-translate documentation](https://ngx-translate.org/)
- [`locizer` client](https://github.com/locize/locizer)
- [`i18next-locize-backend`](https://github.com/locize/i18next-locize-backend) — same backend, i18next-flavored
- Angular + i18next alternative:
  [angular-i18next](https://github.com/Romanchuk/angular-i18next),
  [Locize with i18next](https://www.locize.com/docs/integration/i18next?from=ngx-translate-example)
