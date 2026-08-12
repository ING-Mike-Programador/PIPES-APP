import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toggleCase' // Es el nombre que se agrega en el HTML para usar el pipe
})

export class ToggleCasePipe implements PipeTransform {
  transform(value: string, upper: boolean=true ): string {
    return upper ? value.toUpperCase() : value.toLowerCase();
  }
}
