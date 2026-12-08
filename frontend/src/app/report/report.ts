// frontend/src/app/report/report.ts
// Submits a new lost or found item report to MongoDB Atlas.

import { Component } from '@angular/core';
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
export class ReportComponent {
  item = { itemName: '', status: 'Lost', location: '', date: '', description: '' };
  serverUrl = 'http://localhost:5000'; // Change to Render backend URL before deploying frontend

  async submitReport() {
    await fetch(`${this.serverUrl}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.item)
    });
    window.location.href = '/dashboard';
  }
}