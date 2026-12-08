import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {PiedePagina} from './piede-pagina/piede-pagina';
import {Intestazione} from './intestazione/intestazione';
import {LineUp} from './line-up/line-up';
@Component({
  imports: [RouterOutlet, PiedePagina, Intestazione, LineUp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('music-fest');
}
