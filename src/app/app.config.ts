import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core'
import { provideHttpClient } from '@angular/common/http'
import {
  provideMissingTranslationHandler,
  provideTranslateService,
} from '@ngx-translate/core'
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader'
import { LocizeMissingTranslationHandler } from './locize-missing-translation-handler'
import { locizeUrlPrefix, locizeUrlSuffix } from './locize.config'

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: locizeUrlPrefix,
        suffix: locizeUrlSuffix,
      }),
      missingTranslationHandler: provideMissingTranslationHandler(
        LocizeMissingTranslationHandler,
      ),
      fallbackLang: 'en',
      lang: 'en',
    }),
  ],
}
