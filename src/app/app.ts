import { Component } from '@angular/core';
import { HeroesComponent } from './heroes/heroes';
import { InputFormat } from './input-format';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroesComponent, InputFormat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Tour of Heroes';
}
