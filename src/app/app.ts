import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { Parent } from './parent/parent';

@Component({
  selector: 'app-root',
  imports: [Users, Parent],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('mon-projet-angular');
}
