import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'CanFly',
})
export class CanFlyPipePipe implements PipeTransform {
  valueTrue = 'Sí puede volar';
  valueFalse = 'No puede volar';
  transform(value: boolean): string {
    // Cambia el valor booleano a una cadena de texto dependiendo de si es verdadero o falso
    return value ? this.valueTrue : this.valueFalse;
  }
}
