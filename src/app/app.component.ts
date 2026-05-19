import { Component, inject, signal } from '@angular/core'
import { TranslatePipe, TranslateService } from '@ngx-translate/core'

@Component({
  selector: 'app-root',
  imports: [TranslatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly translate = inject(TranslateService)
  readonly languages = ['en', 'de'] as const
  readonly currentLang = signal<string>('en')

  constructor() {
    this.translate.addLangs([...this.languages])

    const browserLang = this.translate.getBrowserLang() ?? 'en'
    const initial = this.languages.includes(browserLang as (typeof this.languages)[number])
      ? browserLang
      : 'en'

    this.translate.use(initial)
    this.currentLang.set(initial)
  }

  switchLang(lang: string): void {
    this.translate.use(lang)
    this.currentLang.set(lang)
  }
}
