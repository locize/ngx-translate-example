import { Injectable, isDevMode } from '@angular/core'
import {
  MissingTranslationHandler,
  MissingTranslationHandlerParams,
} from '@ngx-translate/core'
import locizer from 'locizer'
import { locizeConfig } from './locize.config'

/**
 * MissingTranslationHandler that pushes missing keys back to Locize so
 * translators can fill them in. Behaves the same way as i18next's
 * `saveMissing` option.
 *
 * In production (no apiKey), `locizer.add` is a no-op write that the
 * Locize CDN safely ignores; the returned key is still used as the
 * displayed fallback.
 */
@Injectable()
export class LocizeMissingTranslationHandler implements MissingTranslationHandler {
  constructor() {
    // Init once after Angular bootstrap so isDevMode() is reliable.
    // The apiKey is only attached in dev so production builds never
    // ship a write-enabled credential.
    locizer.init({
      projectId: locizeConfig.projectId,
      apiKey: isDevMode() ? locizeConfig.apiKey : undefined,
      version: locizeConfig.version,
      cdnType: locizeConfig.cdnType,
    })
  }

  handle(params: MissingTranslationHandlerParams): string {
    locizer.add(locizeConfig.namespace, params.key, params.key)
    return params.key
  }
}
