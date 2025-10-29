import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-forms-demo');
}
