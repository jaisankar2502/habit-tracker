import { Component, input } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  template: `
    @if (open()) {
      <section role="dialog" aria-modal="true">
        <h2>{{ title() }}</h2>
        <ng-content />
      </section>
    }
  `
})
export class ConfirmDialogComponent {
  readonly open = input(false);
  readonly title = input('Confirm');
}
