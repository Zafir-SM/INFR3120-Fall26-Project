// frontend/src/app/edit/edit.ts
// Protected Edit page: redirects to /login if logged out; otherwise loads and updates the report in MongoDB.

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  imports: [FormsModule],
  template: `
    <div class="col-md-7 mx-auto bg-white p-4 rounded shadow-sm">
      <h2 class="h4 fw-bold mb-3">Edit Report</h2>
      <form (ngSubmit)="saveChanges()">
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
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </form>
    </div>
  `
})
export class EditComponent implements OnInit {
  id = '';
  item: any = { itemName: '', status: 'Lost', location: '', date: '', description: '' };
  serverUrl = 'http://localhost:5000'; // Change to Render backend URL before deploying frontend

  async ngOnInit() {
    // Protect Edit page: redirect to login if user is not signed in
    if (!localStorage.getItem('userName')) {
      window.location.href = '/login';
      return;
    }

    // Extract the report MongoDB _id directly from the browser URL (/edit/<id>)
    this.id = window.location.pathname.split('/').pop() || '';
    const res = await fetch(`${this.serverUrl}/reports/${this.id}`);
    this.item = await res.json();
  }

  async saveChanges() {
    await fetch(`${this.serverUrl}/reports/${this.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...this.item, loggedIn: true })
    });
    window.location.href = '/dashboard';
  }
}