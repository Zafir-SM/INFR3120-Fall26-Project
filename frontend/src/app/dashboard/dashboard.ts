// frontend/src/app/dashboard/dashboard.ts
// Fetches all reports from MongoDB Atlas and allows Edit/Delete only when logged in.

import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h4 fw-bold">Campus Dashboard</h2>
      <a routerLink="/report" class="btn btn-primary">+ Report Item</a>
    </div>

    <table class="table table-bordered bg-white shadow-sm">
      <thead class="table-dark">
        <tr>
          <th>Item</th>
          <th>Status</th>
          <th>Location</th>
          <th>Date</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        @for (r of reports; track r._id) {
          <tr>
            <td>{{ r.itemName }}</td>
            <td>
              <span class="badge" [class]="r.status === 'Lost' ? 'bg-danger' : 'bg-success'">
                {{ r.status }}
              </span>
            </td>
            <td>{{ r.location }}</td>
            <td>{{ r.date }}</td>
            <td>{{ r.description }}</td>
            <td>
              <!-- Edit and Delete are protected and only available when logged in -->
              @if (isLoggedIn) {
                <a [routerLink]="['/edit', r._id]" class="btn btn-sm btn-outline-primary me-1">Edit</a>
                <button (click)="deleteReport(r._id)" class="btn btn-sm btn-outline-danger">Delete</button>
              } @else {
                <a routerLink="/login" class="btn btn-sm btn-outline-secondary">Login to Manage</a>
              }
            </td>
          </tr>
        }
      </tbody>
    </table>
  `
})
export class DashboardComponent implements OnInit {
  reports: any[] = [];
  serverUrl = 'http://localhost:5000'; // Change to Render backend URL before deploying frontend

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('userName');
  }

  async ngOnInit() {
    const res = await fetch(`${this.serverUrl}/reports`);
    this.reports = await res.json();
  }

  async deleteReport(id: string) {
    await fetch(`${this.serverUrl}/reports/${id}?loggedIn=true`, { method: 'DELETE' });
    this.reports = this.reports.filter((r) => r._id !== id);
  }
}