import { Component } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-piede-pagina',
  styleUrl: './piede-pagina.css',
  templateUrl: './piede-pagina.html',
})
export class PiedePagina {
   luogo: string;
   sponsor: string[];
  constructor(){
    this.luogo = 'palco principale';
    this.sponsor = ['Sponsor 1', 'Sponsor 2', 'Sponsor 3'];
  }
}
