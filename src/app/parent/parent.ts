import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, Child],
  templateUrl: './parent.html',
  styleUrls: ['./parent.css'],
})
export class Parent {
  parentMessage = 'Bonjour du parent';
  lastNotification = '';

  onNotify(msg: string) {
    this.lastNotification = msg;
  }
}
