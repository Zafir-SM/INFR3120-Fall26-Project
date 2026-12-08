// Landing page component.

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="p-5 bg-white rounded shadow-sm text-center">
      <img src="images/logo.png" alt="FindIt Logo" width="70" class="mb-3 rounded" />
      <h1 class="fw-bold">FindIt — Campus Lost &amp; Found</h1>
      <p class="text-muted mb-4">Report misplaced items or browse found belongings across campus.</p>
      <a routerLink="/report" class="btn btn-primary me-2">Report an Item</a>
      <a routerLink="/dashboard" class="btn btn-outline-dark">View Dashboard</a>
    </div>
  `
})
export class HomeComponent {}