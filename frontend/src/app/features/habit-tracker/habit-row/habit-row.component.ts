import { Component, input } from '@angular/core';

@Component({
  selector: 'app-habit-row',
  template: `<div>{{ name() }}</div>`
})
export class HabitRowComponent {
  readonly name = input('Habit');
}
