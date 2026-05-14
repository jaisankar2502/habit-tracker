import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  template: `
    <aside class="app-sidebar">
      <a routerLink="/">Dashboard</a>
      <a routerLink="/tracker">Tracker</a>
      <a routerLink="/goals">Goals</a>
    </aside>
  `,
  styles: [
    `
      .app-sidebar {
        display: grid;
        align-content: start;
        gap: 12px;
        min-height: 100%;
        padding: 20px;
      }

      a {
        color: inherit;
        text-decoration: none;
      }
    `
  ]
})
export class SidebarComponent {}
