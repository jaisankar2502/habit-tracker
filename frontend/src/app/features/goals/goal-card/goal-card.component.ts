import { Component, input } from '@angular/core';

@Component({
  selector: 'app-goal-card',
  template: `<article><h3>{{ title() }}</h3></article>`
})
export class GoalCardComponent {
  readonly title = input('Goal');
}
