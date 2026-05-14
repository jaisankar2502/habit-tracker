import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink],
  template: `
    <main class="auth-page">
      <section>
        <p>Start your routine</p>
        <h1>Register</h1>
        <button type="button">Create Account</button>
        <a routerLink="/login">Already have an account?</a>
      </section>
    </main>
  `,
  styles: [
    `
      .auth-page {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #f6f7ef;
        font-family: Inter, ui-sans-serif, system-ui, sans-serif;
      }

      section {
        width: min(100%, 420px);
        padding: 28px;
        border: 1px solid #d9dfcf;
        border-radius: 8px;
        background: #ffffff;
      }

      button {
        width: 100%;
        min-height: 42px;
        border: 0;
        border-radius: 8px;
        background: #2f6f61;
        color: #ffffff;
        font: inherit;
        font-weight: 800;
      }

      a {
        display: inline-block;
        margin-top: 16px;
        color: #2f6f61;
      }
    `
  ]
})
export class RegisterComponent {}
