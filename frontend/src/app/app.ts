// Root component rendering the navbar and toggling Login vs Logout using localStorage.

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="d-flex flex-column min-vh-100 bg-light">
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
          <a class="navbar-brand fw-bold" routerLink="/">
            <img src="images/logo.png" alt="Logo" width="32" height="32" class="me-2 rounded" />
            FindIt
          </a>
          <div class="navbar-nav ms-auto align-items-center">
            <a class="nav-link" routerLink="/">Home</a>
            <a class="nav-link" routerLink="/report">Report Item</a>
            <a class="nav-link" routerLink="/dashboard">Dashboard</a>

            <!-- Login ONLY when logged out; Logout ONLY when logged in -->
            @if (!currentUser) {
              <a class="nav-link" routerLink="/login">Login</a>
            } @else {
              <button class="btn btn-outline-light btn-sm ms-2" (click)="logout()">
                Logout ({{ currentUser }})
              </button>
            }
          </div>
        </div>
      </nav>

      <main class="container my-4 flex-grow-1">
        <router-outlet />
      </main>

      <footer class="bg-dark text-light text-center py-3 mt-auto">
        <small>&copy; 2026 FindIt Campus Lost &amp; Found — INFR 3120</small>
      </footer>
    </div>
  `
})
export class App {
  get currentUser(): string | null {
    return localStorage.getItem('userName');
  }

  logout() {
    localStorage.removeItem('userName');
    window.location.href = '/login';
  }
}