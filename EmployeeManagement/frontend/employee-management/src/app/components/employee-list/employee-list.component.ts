import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { EmployeeService, EmployeeFilter } from '../../services/employee.service';
import { EmployeeListItem } from '../../models/employee.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatSelectModule,
    MatButtonModule, MatIconModule, MatChipsModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
    MatDialogModule, MatTooltipModule, MatMenuModule
  ],
  template: `
    <div class="employee-list">
      <div class="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage your organization's workforce</p>
        </div>
        <a mat-raised-button color="primary" routerLink="/employees/new">
          <mat-icon>person_add</mat-icon> Add Employee
        </a>
      </div>

      <!-- Filters -->
      <mat-card class="filter-card">
        <mat-card-content>
          <div class="filters">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search employees</mat-label>
              <mat-icon matPrefix>search</mat-icon>
              <input matInput [(ngModel)]="searchTerm" (ngModelChange)="onSearch($event)" placeholder="Name, email, position...">
              <button mat-icon-button matSuffix *ngIf="searchTerm" (click)="clearSearch()">
                <mat-icon>close</mat-icon>
              </button>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Department</mat-label>
              <mat-select [(ngModel)]="selectedDepartment" (selectionChange)="applyFilters()">
                <mat-option value="">All Departments</mat-option>
                <mat-option *ngFor="let dept of departments" [value]="dept">{{ dept }}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Status</mat-label>
              <mat-select [(ngModel)]="selectedStatus" (selectionChange)="applyFilters()">
                <mat-option value="">All</mat-option>
                <mat-option value="true">Active</mat-option>
                <mat-option value="false">Inactive</mat-option>
              </mat-select>
            </mat-form-field>

            <button mat-stroked-button (click)="clearFilters()" *ngIf="hasFilters">
              <mat-icon>filter_alt_off</mat-icon> Clear
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Table -->
      <mat-card class="table-card">
        <mat-card-content>
          <div *ngIf="loading" class="spinner-wrap"><mat-spinner diameter="40"></mat-spinner></div>

          <div *ngIf="!loading">
            <div class="table-info">
              <span>{{ totalCount }} employee{{ totalCount !== 1 ? 's' : '' }} found</span>
            </div>

            <div class="table-wrapper">
              <table mat-table [dataSource]="employees" class="employees-table">
                <!-- Name -->
                <ng-container matColumnDef="name">
                  <th mat-header-cell *matHeaderCellDef>Employee</th>
                  <td mat-cell *matCellDef="let emp">
                    <div class="employee-cell">
                      <div class="avatar" [style.background]="getAvatarColor(emp.fullName)">
                        {{ getInitials(emp.fullName) }}
                      </div>
                      <div>
                        <div class="emp-name">{{ emp.fullName }}</div>
                        <div class="emp-email">{{ emp.email }}</div>
                      </div>
                    </div>
                  </td>
                </ng-container>

                <!-- Department -->
                <ng-container matColumnDef="department">
                  <th mat-header-cell *matHeaderCellDef>Department</th>
                  <td mat-cell *matCellDef="let emp">
                    <span class="dept-badge">{{ emp.department }}</span>
                  </td>
                </ng-container>

                <!-- Position -->
                <ng-container matColumnDef="position">
                  <th mat-header-cell *matHeaderCellDef>Position</th>
                  <td mat-cell *matCellDef="let emp">{{ emp.position }}</td>
                </ng-container>

                <!-- Salary -->
                <ng-container matColumnDef="salary">
                  <th mat-header-cell *matHeaderCellDef>Salary</th>
                  <td mat-cell *matCellDef="let emp">{{ emp.salary | currency }}</td>
                </ng-container>

                <!-- Join Date -->
                <ng-container matColumnDef="dateOfJoining">
                  <th mat-header-cell *matHeaderCellDef>Joined</th>
                  <td mat-cell *matCellDef="let emp">{{ emp.dateOfJoining | date:'mediumDate' }}</td>
                </ng-container>

                <!-- Status -->
                <ng-container matColumnDef="isActive">
                  <th mat-header-cell *matHeaderCellDef>Status</th>
                  <td mat-cell *matCellDef="let emp">
                    <span class="status-badge" [class.active]="emp.isActive" [class.inactive]="!emp.isActive">
                      {{ emp.isActive ? 'Active' : 'Inactive' }}
                    </span>
                  </td>
                </ng-container>

                <!-- Actions -->
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>Actions</th>
                  <td mat-cell *matCellDef="let emp">
                    <button mat-icon-button [matMenuTriggerFor]="menu" matTooltip="Actions">
                      <mat-icon>more_vert</mat-icon>
                    </button>
                    <mat-menu #menu="matMenu">
                      <a mat-menu-item [routerLink]="['/employees', emp.id]">
                        <mat-icon>visibility</mat-icon><span>View</span>
                      </a>
                      <a mat-menu-item [routerLink]="['/employees', emp.id, 'edit']">
                        <mat-icon>edit</mat-icon><span>Edit</span>
                      </a>
                      <button mat-menu-item (click)="deleteEmployee(emp)" class="delete-item">
                        <mat-icon color="warn">delete</mat-icon><span>Delete</span>
                      </button>
                    </mat-menu>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="employee-row"></tr>
                <tr class="mat-row" *matNoDataRow>
                  <td class="mat-cell no-data" [attr.colspan]="displayedColumns.length">
                    <mat-icon>search_off</mat-icon>
                    <span>No employees found</span>
                  </td>
                </tr>
              </table>
            </div>

            <mat-paginator
              [length]="totalCount"
              [pageSize]="pageSize"
              [pageSizeOptions]="[5, 10, 25, 50]"
              (page)="onPageChange($event)"
              showFirstLastButtons>
            </mat-paginator>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .employee-list { padding: 8px 0; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
    .page-header h1 { font-size: 2rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: #666; margin: 0; }

    .filter-card { margin-bottom: 20px; }
    .filters { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
    .search-field { flex: 1; min-width: 250px; }

    .table-card { overflow: hidden; }
    .table-info { padding: 8px 0; color: #666; font-size: 0.875rem; }
    .table-wrapper { overflow-x: auto; }
    .employees-table { width: 100%; }

    .employee-cell { display: flex; align-items: center; gap: 12px; }
    .avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 14px; flex-shrink: 0; }
    .emp-name { font-weight: 600; }
    .emp-email { font-size: 0.8rem; color: #888; }

    .dept-badge { background: #e0f2fe; color: #0369a1; padding: 2px 10px; border-radius: 12px; font-size: 0.8rem; font-weight: 500; }
    .status-badge { padding: 3px 10px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; }
    .status-badge.active { background: #dcfce7; color: #16a34a; }
    .status-badge.inactive { background: #fee2e2; color: #dc2626; }

    .employee-row:hover { background: #f8fafc; cursor: pointer; }
    .no-data { text-align: center; padding: 48px; color: #999; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .no-data mat-icon { font-size: 48px; width: 48px; height: 48px; }
    .spinner-wrap { display: flex; justify-content: center; padding: 60px; }
    .delete-item span { color: #dc2626; }
  `]
})
export class EmployeeListComponent implements OnInit {
  displayedColumns = ['name', 'department', 'position', 'salary', 'dateOfJoining', 'isActive', 'actions'];
  employees: EmployeeListItem[] = [];
  departments: string[] = [];

  loading = false;
  totalCount = 0;
  page = 1;
  pageSize = 10;

  searchTerm = '';
  selectedDepartment = '';
  selectedStatus = '';

  private searchSubject = new Subject<string>();

  get hasFilters() {
    return this.searchTerm || this.selectedDepartment || this.selectedStatus;
  }

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadDepartments();
    this.loadEmployees();
    this.searchSubject.pipe(debounceTime(400), distinctUntilChanged()).subscribe(() => {
      this.page = 1;
      this.loadEmployees();
    });
  }

  loadEmployees() {
    this.loading = true;
    const filter: EmployeeFilter = {
      page: this.page, pageSize: this.pageSize,
      search: this.searchTerm || undefined,
      department: this.selectedDepartment || undefined,
      isActive: this.selectedStatus !== '' ? this.selectedStatus === 'true' : undefined
    };
    this.employeeService.getAll(filter).subscribe({
      next: res => {
        if (res.success && res.data) {
          this.employees = res.data.items;
          this.totalCount = res.data.totalCount;
        }
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load employees', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  loadDepartments() {
    this.employeeService.getDepartments().subscribe(res => {
      if (res.success && res.data) this.departments = res.data;
    });
  }

  onSearch(value: string) { this.searchSubject.next(value); }
  clearSearch() { this.searchTerm = ''; this.applyFilters(); }
  applyFilters() { this.page = 1; this.loadEmployees(); }
  clearFilters() { this.searchTerm = ''; this.selectedDepartment = ''; this.selectedStatus = ''; this.applyFilters(); }

  onPageChange(event: PageEvent) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadEmployees();
  }

  deleteEmployee(emp: EmployeeListItem) {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Employee', message: `Are you sure you want to delete ${emp.fullName}?` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.employeeService.delete(emp.id).subscribe(res => {
          if (res.success) {
            this.snackBar.open('Employee deleted successfully', 'Close', { duration: 3000 });
            this.loadEmployees();
          } else {
            this.snackBar.open(res.message || 'Delete failed', 'Close', { duration: 3000 });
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
