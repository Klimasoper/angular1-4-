import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
})
export class InputComponent {
  @Input() label: string = '';
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() name: string = '';
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();
  onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}