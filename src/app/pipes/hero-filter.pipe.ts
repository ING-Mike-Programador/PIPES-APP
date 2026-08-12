import { Pipe, PipeTransform } from '@angular/core';
import { Hero } from '../interfaces/hero.interface';
@Pipe({
  name: 'HeroFilter',
})
export class HeroFilterPipe implements PipeTransform {
  transform(value: Hero[], searchHero: string): Hero[] {
    if (!searchHero) return value;
    searchHero = searchHero.toLowerCase();
    return value.filter(
      hero => hero.name.toLowerCase().includes(searchHero)
    );
  }
}
