import {
  DatePipe,
  LowerCasePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { LocaleService } from '../../services/locale.service';
import { Locale } from '../../interfaces/locale.type';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.html',
})
export default class BasicPage {
  localeService = inject(LocaleService);
  currentLocale = signal(inject(LOCALE_ID));

  nameLower = signal('miguel');
  nameUpper = signal('MIGUEL');
  nameTitle = signal('MiGuEl aLoNsO');

  customDate = signal(new Date()); // obtener la fecha actual

  tickingDateEffect = effect((onCleanUp: (cleanupFn: () => void) => void) => {
    const interval = setInterval(() => {
      this.customDate.set(new Date());
    }, 1000);

    onCleanUp(() => {
      clearInterval(interval);
    });

  });

  changeLocale(locale: Locale)
  {
    console.log('Locale changed to:', locale);
    this.localeService.changeLocale(locale);
  }

}
