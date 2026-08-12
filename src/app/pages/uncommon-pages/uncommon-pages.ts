import { Component, signal } from '@angular/core';
import { Card } from '../../components/card/card';
import { I18nPluralPipe, I18nSelectPipe, JsonPipe, SlicePipe, KeyValuePipe, TitleCasePipe, AsyncPipe} from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Miguel',
  gender: 'male',
  age: 24,
  address: 'Sinaloa, Mexico',
};
const client2 = {
  name: 'Itzel',
  gender: 'female',
  age: 24,
  address: 'Chihuahua, Mexico',
};

@Component({
  selector: 'app-uncommon-pages',
  imports: [Card, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, KeyValuePipe, TitleCasePipe, AsyncPipe],
  templateUrl: './uncommon-pages.html',
})
export default class UncommonPages {
  // Pipe utilizado: i18nSelect
  client = signal(client1);


  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  };

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }
    this.client.set(client1);
  }

  // Pipe utilizado: i18nPlural
  clientMap = signal({
    '=0': 'no tenemos ningun cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    other: 'tenemos # clientes esperando.',
  });


  clients = signal(
    [
    'Maria',
    'Pedro',
    'Juan',
    'Jose',
    'Miguel',
    'Itzel',
    'Sofia',
    'Valeria',
  ]);

  deleteClient() {
    this.clients.update(prev => prev.slice(1));
  }


  // Pipe utilizado: SlicePipe


  // Pipe utilizado: JsonPipe

  // Pipe Utilizado: KeyValuePipe

  profile = {
    name: 'Miguel',
    age: 24,
    address: 'Sinaloa, Mexico',

  };

  // Pipe Utilizado: asyncPipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject('Tenemos data en la promesa');
      //resolve('Tenemos data en la promesa');
      console.log('Promesa resuelta');
    }, 3500)
  })

  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1),
    tap((value) => console.log('tap: ', value))
  );
}
