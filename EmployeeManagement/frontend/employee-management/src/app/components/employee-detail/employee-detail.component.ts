import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatIconModule, MatDividerModule, MatChipsModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule
  ],
  template: `
    <div class="detail-page">
      <div class="page-header">
        <button mat-icon-button routerLink="/employees"><mat-icon>arrow_back</mat-icon></button>
        <h1>Employee Details</h1>
        <div class="actions" *ngIf="employee">
          <a mat-stroked-button [routerLink]="['/employees', employee.id, 'edit']">
            <mat-icon>edit</mat-icon> Edit
          </a>
          <button mat-stroked-button color="warn" (click)="deleteEmployee()">
            <mat-icon>delete</mat-icon> Delete
          </button>
        </div>
      </div>

      <div *ngIf="loading" class="spinner-wrap"><mat-spinner diameter="48"></mat-spinner></div>

      <div *ngIf="!loading && employee" class="detail-content">
        <!-- Profile Card -->
        <mat-card class="profile-card">
          <mat-card-content>
            <div class="profile-header">
              <div class="avatar" [style.background]="getAvatarColor(employee.fullName)">
                {{ getInitials(employee.fullName) }}
              </div>
              <div class="profile-info">
                <h2>{{ employee.fullName }}</h2>
                <p class="position">{{ employee.position }}</p>
                <p class="department">{{ employee.department }}</p>
                <span class="status-badge" [class.active]="employee.isActive" [class.inactive]="!employee.isActive">
                  <mat-icon>{{ employee.isActive ? 'check_circle' : 'cancel' }}</mat-icon>
                  {{ employee.isActive ? 'Active' : 'Inactive' }}
                </span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <div class="info-grid">
          <!-- Contact -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>contact_mail</mat-icon>
              <mat-card-title>Contact Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-row"><mat-icon>email</mat-icon><div><label>Email</label><span>{{ employee.email }}</span></div></div>
              <div class="info-row" *ngIf="employee.phoneNumber"><mat-icon>phone</mat-icon><div><label>Phone</label><span>{{ employee.phoneNumber }}</span></div></div>
              <div class="info-row" *ngIf="employee.address"><mat-icon>location_on</mat-icon><div><label>Address</label><span>{{ [employee.address, employee.city, employee.state, employee.zipCode].filter(Boolean).join(', ') }}</span></div></div>
            </mat-card-content>
          </mat-card>

          <!-- Employment -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>work</mat-icon>
              <mat-card-title>Employment Details</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-row"><mat-icon>business</mat-icon><div><label>Department</label><span>{{ employee.department }}</span></div></div>
              <div class="info-row"><mat-icon>badge</mat-icon><div><label>Position</label><span>{{ employee.position }}</span></div></div>
              <div class="info-row"><mat-icon>attach_money</mat-icon><div><label>Salary</label><span>{{ employee.salary | currency }}</span></div></div>
              <div class="info-row"><mat-icon>calendar_today</mat-icon><div><label>Date of Joining</label><span>{{ employee.dateOfJoining | date:'longDate' }}</span></div></div>
            </mat-card-content>
          </mat-card>

          <!-- Personal -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>person</mat-icon>
              <mat-card-title>Personal Details</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-row"><mat-icon>wc</mat-icon><div><label>Gender</label><span>{{ employee.gender }}</span></div></div>
              <div class="info-row" *ngIf="employee.dateOfBirth"><mat-icon>cake</mat-icon><div><label>Date of Birth</label><span>{{ employee.dateOfBirth | date:'longDate' }}</span></div></div>
              <div class="info-row"><mat-icon>access_time</mat-icon><div><label>Record Created</label><span>{{ employee.createdAt | date:'medium' }}</span></div></div>
              <div class="info-row" *ngIf="employee.updatedAt"><mat-icon>update</mat-icon><div><label>Last Updated</label><span>{{ employee.updatedAt | date:'medium' }}</span></div></div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail-page { padding: 8px 0; }
    .page-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
    .page-header h1 { flex: 1; font-size: 1.75rem; font-weight: 700; margin: 0; }
    .actions { display: flex; gap: 12px; }

    .profile-card { margin-bottom: 24px; }
    .profile-header { display: flex; align-items: center; gap: 24px; padding: 8px 0; }
    .avatar { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 28px; flex-shrink: 0; }
    .profile-info h2 { font-size: 1.5rem; font-weight: 700; margin: 0 0 4px; }
    .profile-info .position { color: #555; margin: 0 0 2px; font-weight: 500; }
    .profile-info .department { color: #888; margin: 0 0 12px; }
    .status-badge { display: inline-flex; align-items: center; gap: 4px; padding: 4px 12px; border-radius: 20px; font-size: 0.875rem; font-weight: 600; }
    .status-badge mat-icon { font-size: 16px; width: 16px; height: 16px; }
    .status-badge.active { background: #dcfce7; color: #16a34a; }
    .status-badge.inactive { background: #fee2e2; color: #dc2626; }

    .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    .info-card mat-card-header { margin-bottom: 12px; }
    .info-row { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f3f4f6; }
    .info-row:last-child { border-bottom: none; }
    .info-row mat-icon { color: #6b7280; flex-shrink: 0; margin-top: 2px; }
    .info-row div { display: flex; flex-direction: column; }
    .info-row label { font-size: 0.75rem; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; }
    .info-row span { font-weight: 500; margin-top: 2px; }

    .spinner-wrap { display: flex; justify-content: center; padding: 80px; }
  `]
})
export class EmployeeDetailComponent implements OnInit {
  employee: Employee | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadEmployee(+id);
  }

  loadEmployee(id: number) {
    this.employeeService.getById(id).subscribe({
      next: res => {
        if (res.success && res.data) this.employee = res.data;
        else this.router.navigate(['/employees']);
        this.loading = false;
      },
      error: () => { this.router.navigate(['/employees']); }
    });
  }

  deleteEmployee() {
    if (!this.employee) return;
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Employee', message: `Are you sure you want to delete ${this.employee.fullName}?` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.employeeService.delete(this.employee!.id).subscribe(res => {
          if (res.success) {
            this.snackBar.open('Employee deleted', 'Close', { duration: 3000 });
            this.router.navigate(['/employees']);
          }
        });
      }
    });
  }

  getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  getAvatarColor(name: string) {
    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
    return colors[name.charCodeAt(0) % colors.length];
  }
}
