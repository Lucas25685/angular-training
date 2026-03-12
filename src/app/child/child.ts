import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
})
export class Child {
  @Input() message!: string;
  @Output() notify = new EventEmitter<string>();

  sendNotify() {
    const payload = `Child received: ${this.message ?? ''}`;
    this.notify.emit(payload);
  }
}
