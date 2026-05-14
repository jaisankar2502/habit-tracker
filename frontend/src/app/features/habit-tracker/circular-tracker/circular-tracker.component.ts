import { Component, input } from '@angular/core';

@Component({
  selector: 'app-circular-tracker',
  template: `<div>{{ progress() }}%</div>`
})
export class CircularTrackerComponent {
  readonly progress = input(0);
}
