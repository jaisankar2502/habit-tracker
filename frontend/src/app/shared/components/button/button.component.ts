import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `<button [type]="type()"><ng-content /></button>`
})
export class ButtonComponent {
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
