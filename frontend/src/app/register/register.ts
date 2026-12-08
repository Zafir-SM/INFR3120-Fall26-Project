import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="col-md-5 mx-auto bg-white p-4 rounded shadow-sm">
      <h2 class="h4 fw-bold mb-3">Create Account</h2>
      @if (error) { <div class="alert alert-danger">{{ error }}</div> }

      <form (ngSubmit)="register()">
        <div class="mb-3">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-control" [(ngModel)]="fullName" name="fullName" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" [(ngModel)]="email" name="email" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" name="password" required />
        </div>
        <button type="submit" class="btn btn-primary w-100">Register</button>
      </form>

      <p class="mt-3 text-center small mb-0">
        Already registered? <a routerLink="/login">Login</a>
      </p>
    </div>
  `
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  error = '';
  serverUrl = 'https://findit-lostandfound.onrender.com';

  async register() {
    const res = await fetch(`${this.serverUrl}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: this.fullName, email: this.email, password: this.password })
    });
    const data = await res.json();

    if (!res.ok) {
      this.error = data.message;
      return;
    }
    localStorage.setItem('userName', data.fullName);
    window.location.href = '/dashboard';
  }
}