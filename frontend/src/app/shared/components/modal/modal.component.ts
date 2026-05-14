import { Component, input } from '@angular/core';

@Component({
  selector: 'app-modal',
  template: `
    @if (open()) {
      <div role="dialog" aria-modal="true"><ng-content /></div>
    }
  `
})
export class ModalComponent {
  readonly open = input(false);
}
