import { Component, input } from '@angular/core';

@Component({
  selector: 'app-input',
  template: `<label>{{ label() }}<input [type]="type()" /></label>`
})
export class InputComponent {
  readonly label = input('');
  readonly type = input('text');
}
