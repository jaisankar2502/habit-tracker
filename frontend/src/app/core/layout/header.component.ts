import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="app-header">
      <a routerLink="/">Habit Tracker</a>
      <nav>
        <a routerLink="/login">Login</a>
      </nav>
    </header>
  `,
  styles: [
    `
      .app-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 64px;
        padding: 0 24px;
      }

      a {
        color: inherit;
        font-weight: 700;
        text-decoration: none;
      }
    `
  ]
})
export class HeaderComponent {}
