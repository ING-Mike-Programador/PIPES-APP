import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-Case.pipe';
import { heroes } from '../../hero.data';
import { CanFlyPipePipe } from '../../pipes/CanFlyPipe.pipe';
import { HeroColorPipe } from '../../pipes/heroColorPipe.pipe';
import { HeroCreatorPipe } from '../../pipes/heroCreatorPipe.pipe';
import { HeroTextColorPipe } from '../../pipes/hero-textColor.pipe';
import { TitleCasePipe } from '@angular/common';
import { HeroSortByPipe } from '../../pipes/hero-sort-by.pipe';
import { Hero } from '../../interfaces/hero.interface';
import { HeroFilterPipe } from '../../pipes/hero-filter.pipe';

@Component({
  selector: 'app-custom-pages',
  imports: [
    ToggleCasePipe,
    CanFlyPipePipe,
    HeroColorPipe,
    HeroCreatorPipe,
    HeroTextColorPipe,
    TitleCasePipe,
    HeroSortByPipe,
    HeroFilterPipe
  ],
  templateUrl: './custom-pages.html',
})
export default class CustomPages {
  name = signal('Miguel Alonso');
  upper = signal(false);
  heroes = signal(heroes);
  sortBy = signal<keyof Hero | null>(null);
  searchHeroes = signal('');
}
