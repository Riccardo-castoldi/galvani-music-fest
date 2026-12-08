import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-intestazione',
  styleUrl: './intestazione.css',
  templateUrl: './intestazione.html',
})
export class Intestazione {
  nomefestival: string;
  edizione: number;
  constructor(){
    this.edizione = 2026;
    this.nomefestival = 'music fest';
  }
}
