// frontend/src/app/report/report.ts
// Protected Create page: redirects to /login if logged out; otherwise creates a report in MongoDB.

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-report',
  imports: [FormsModule],
  template: `
    <div class="col-md-7 mx-auto bg-white p-4 rounded shadow-sm">
      <h2 class="h4 fw-bold mb-3">Report an Item</h2>
      <form (ngSubmit)="submitReport()">
        <div class="mb-3">
          <label class="form-label">Item Name</label>
          <input type="text" class="form-control" [(ngModel)]="item.itemName" name="itemName" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Status</label>
          <select class="form-select" [(ngModel)]="item.status" name="status">
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label">Location</label>
          <input type="text" class="form-control" [(ngModel)]="item.location" name="location" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Date</label>
          <input type="date" class="form-control" [(ngModel)]="item.date" name="date" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Description</label>
          <textarea class="form-control" [(ngModel)]="item.description" name="description" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Submit Report</button>
      </form>
    </div>
  `
})
export class ReportComponent implements OnInit {
  item = { itemName: '', status: 'Lost', location: '', date: '', description: '' };
  serverUrl = 'https://findit-lostandfound.onrender.com';

  ngOnInit() {
    if (!localStorage.getItem('userName')) {
      window.location.href = '/login';
    }
  }

  async submitReport() {
    if (!localStorage.getItem('userName')) {
      window.location.href = '/login';
      return;
    }

    await fetch(`${this.serverUrl}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...this.item, loggedIn: true })
    });
    window.location.href = '/dashboard';
  }
}