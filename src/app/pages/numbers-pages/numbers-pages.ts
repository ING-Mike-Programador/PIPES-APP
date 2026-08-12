import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-numbers-pages',
  imports: [DecimalPipe, PercentPipe, CurrencyPipe],
  templateUrl: './numbers-pages.html',
})
export default class NumbersPages {

  totalSells = signal(2567789.5567); // obtener el total de ventas (Ejemplo)
  percent = signal(0.4856); // obtener el porcentaje (Ejemplo)
}
