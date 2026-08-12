import { Injectable, signal } from '@angular/core';
import { Locale } from '../interfaces/locale.type';

function validateQueryParam(queryParam: string):Locale{
  queryParam = queryParam.toLowerCase().trim(); // Eliminar espacios en blanco al inicio y al final
  const validLocales: Record<string,Locale>  = {
    'español':'es',
    'ingles':'en',
    'frances':'fr',
  }
  return validLocales[queryParam.toLowerCase()]; // Retornar 'es' como valor por defecto si no es válido
}

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private currentLocale = signal<Locale>('es');

  constructor(){
    this.currentLocale.set(
      localStorage.getItem('locale') as Locale ?? 'es' // Obtener el idioma del localStorage o usar 'es' como valor por defecto
    );

  }


  changeLocale(locale: Locale) {
    localStorage.setItem('locale', locale); // Guardar el idioma seleccionado en localStorage
    this.currentLocale.set(locale);
    window.location.reload(); // Recargar la página para aplicar el cambio de idioma
  }

  get getLocale() {
    return this.currentLocale();
  }

}

