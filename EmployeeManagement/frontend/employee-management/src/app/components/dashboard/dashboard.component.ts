import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to the Employee Management System</p>
      </div>

      <div class="stats-grid" *ngIf="!loading; else spinner">
        <mat-card class="stat-card total">
          <mat-card-content>
            <mat-icon>group</mat-icon>
            <div class="stat-info">
              <span class="stat-value">{{ totalEmployees }}</span>
              <span class="stat-label">Total Employees</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card active">
          <mat-card-content>
            <mat-icon>check_circle</mat-icon>
            <div class="stat-info">
              <span class="stat-value">{{ activeEmployees }}</span>
              <span class="stat-label">Active Employees</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card departments">
          <mat-card-content>
            <mat-icon>business</mat-icon>
            <div class="stat-info">
              <span class="stat-value">{{ departmentCount }}</span>
              <span class="stat-label">Departments</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="dept-section" *ngIf="departmentStats && !loading">
        <h2>Employees by Department</h2>
        <div class="dept-cards">
          <mat-card class="dept-card" *ngFor="let dept of departmentStatsArray">
            <mat-card-header>
              <mat-icon mat-card-avatar>apartment</mat-icon>
              <mat-card-title>{{ dept.name }}</mat-card-title>
              <mat-card-subtitle>{{ dept.count }} employee{{ dept.count !== 1 ? 's' : '' }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <div class="dept-bar">
                <div class="dept-fill" [style.width.%]="(dept.count / totalEmployees) * 100"></div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="action-btns">
          <a mat-raised-button color="primary" routerLink="/employees/new">
            <mat-icon>person_add</mat-icon> Add New Employee
          </a>
          <a mat-stroked-button color="primary" routerLink="/employees">
            <mat-icon>list</mat-icon> View All Employees
          </a>
        </div>
      </div>
    </div>

    <ng-template #spinner>
      <div class="spinner-wrap"><mat-spinner diameter="48"></mat-spinner></div>
    </ng-template>
  `,
  styles: [`
    .dashboard { padding: 8px 0; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 2rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: #666; margin: 0; }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 40px; }
    .stat-card mat-card-content { display: flex; align-items: center; gap: 20px; padding: 24px !important; }
    .stat-card mat-icon { font-size: 48px; width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; padding: 8px; }
    .stat-info { display: flex; flex-direction: column; }
    .stat-value { font-size: 2rem; font-weight: 800; line-height: 1; }
    .stat-label { font-size: 0.875rem; color: #666; margin-top: 4px; }
    .stat-card.total mat-icon { background: #3b82f6; }
    .stat-card.active mat-icon { background: #22c55e; }
    .stat-card.departments mat-icon { background: #f59e0b; }

    .dept-section { margin-bottom: 40px; }
    .dept-section h2, .quick-actions h2 { font-size: 1.25rem; font-weight: 600; margin-bottom: 16px; }
    .dept-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
    .dept-bar { background: #e5e7eb; border-radius: 4px; height: 8px; margin-top: 8px; }
    .dept-fill { background: #3b82f6; border-radius: 4px; height: 100%; transition: width 0.6s ease; }

    .quick-actions .action-btns { display: flex; gap: 16px; flex-wrap: wrap; }
    .spinner-wrap { display: flex; justify-content: center; padding: 60px; }
  `]
})
export class DashboardComponent implements OnInit {
  loading = true;
  totalEmployees = 0;
  activeEmployees = 0;
  departmentCount = 0;
  departmentStats: Record<string, number> | null = null;
  departmentStatsArray: { name: string; count: number }[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.employeeService.getAll({ pageSize: 1000 }).subscribe(res => {
      if (res.success && res.data) {
        this.totalEmployees = res.data.totalCount;
        this.activeEmployees = res.data.items.filter(e => e.isActive).length;
      }
    });

    this.employeeService.getDepartmentStats().subscribe(res => {
      if (res.success && res.data) {
        this.departmentStats = res.data;
        this.departmentStatsArray = Object.entries(res.data)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);
        this.departmentCount = this.departmentStatsArray.length;
      }
      this.loading = false;
    });
  }
}
