import { Component, NgZone, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';
import { GOOGLE_AUTH_SCOPE, GOOGLE_CLIENT_ID } from '../../../core/auth/google-auth.config';

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleTokenClient {
  requestAccessToken(options?: { prompt?: string }): void;
}

interface GoogleOAuth2 {
  initTokenClient(options: {
    callback: (response: GoogleTokenResponse) => void;
    client_id: string;
    scope: string;
  }): GoogleTokenClient;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: GoogleOAuth2;
      };
    };
  }
}

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  protected readonly googleError = signal('');
  protected readonly googleLoading = signal(false);

  private googleTokenClient?: GoogleTokenClient;

  constructor(
    private readonly authService: AuthService,
    private readonly ngZone: NgZone,
    private readonly router: Router
  ) {}

  protected navigateToDashboard(): void {
    this.authService.login('ui-preview-token');
    void this.router.navigateByUrl('/dashboard');
  }

  protected signInWithGoogle(): void {
    this.googleError.set('');

    if (GOOGLE_CLIENT_ID.startsWith('YOUR_GOOGLE_CLIENT_ID')) {
      this.googleError.set('Add your Google client ID before signing in.');
      return;
    }

    this.googleLoading.set(true);
    this.loadGoogleIdentityScript()
      .then(() => {
        this.googleTokenClient ??= this.createGoogleTokenClient();
        this.googleLoading.set(false);
        this.googleTokenClient.requestAccessToken({ prompt: 'select_account' });
      })
      .catch(() => {
        this.googleLoading.set(false);
        this.googleError.set('Google sign-in could not be loaded. Please try again.');
      });
  }

  private createGoogleTokenClient(): GoogleTokenClient {
    if (!window.google?.accounts.oauth2) {
      throw new Error('Google Identity Services is unavailable.');
    }

    return window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: GOOGLE_AUTH_SCOPE,
      callback: (response) => this.ngZone.run(() => this.handleGoogleResponse(response))
    });
  }

  private handleGoogleResponse(response: GoogleTokenResponse): void {
    if (response.error || !response.access_token) {
      this.googleError.set(response.error_description ?? 'Google sign-in failed. Please try again.');
      return;
    }

    this.authService.login(response.access_token);
    void this.router.navigateByUrl('/dashboard');
  }

  private loadGoogleIdentityScript(): Promise<void> {
    if (window.google?.accounts.oauth2) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://accounts.google.com/gsi/client"]'
      );

      if (existingScript) {
        existingScript.addEventListener('load', () => resolve(), { once: true });
        existingScript.addEventListener('error', () => reject(), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject();
      document.head.append(script);
    });
  }
}
