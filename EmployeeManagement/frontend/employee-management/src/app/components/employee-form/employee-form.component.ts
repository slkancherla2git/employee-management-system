import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatStepperModule } from '@angular/material/stepper';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatDatepickerModule, MatNativeDateModule,
    MatButtonModule, MatIconModule, MatDividerModule,
    MatSlideToggleModule, MatSnackBarModule, MatProgressSpinnerModule,
    MatStepperModule
  ],
  template: `
    <div class="form-page">
      <div class="page-header">
        <button mat-icon-button routerLink="/employees"><mat-icon>arrow_back</mat-icon></button>
        <div>
          <h1>{{ isEdit ? 'Edit Employee' : 'Add New Employee' }}</h1>
          <p>{{ isEdit ? 'Update employee information' : 'Fill in the details to add a new employee' }}</p>
        </div>
      </div>

      <div *ngIf="loading" class="spinner-wrap"><mat-spinner diameter="40"></mat-spinner></div>

      <form [formGroup]="employeeForm" (ngSubmit)="onSubmit()" *ngIf="!loading">
        <!-- Personal Info -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>person</mat-icon>
            <mat-card-title>Personal Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="form-grid">
              <mat-form-field appearance="outline">
                <mat-label>First Name *</mat-label>
                <input matInput formControlName="firstName" placeholder="John">
                <mat-error *ngIf="f['firstName'].errors?.['required']">First name is required</mat-error>
                <mat-error *ngIf="f['firstName'].errors?.['maxlength']">Max 100 characters</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Last Name *</mat-label>
                <input matInput formControlName="lastName" placeholder="Doe">
                <mat-error *ngIf="f['lastName'].errors?.['required']">Last name is required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Email *</mat-label>
                <mat-icon matPrefix>email</mat-icon>
                <input matInput formControlName="email" type="email" placeholder="john@company.com">
                <mat-error *ngIf="f['email'].errors?.['required']">Email is required</mat-error>
                <mat-error *ngIf="f['email'].errors?.['email']">Invalid email format</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Phone Number</mat-label>
                <mat-icon matPrefix>phone</mat-icon>
                <input matInput formControlName="phoneNumber" placeholder="+1-555-0100">
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Gender *</mat-label>
                <mat-select formControlName="gender">
                  <mat-option value="Male">Male</mat-option>
                  <mat-option value="Female">Female</mat-option>
                  <mat-option value="Other">Other</mat-option>
                  <mat-option value="PreferNotToSay">Prefer not to say</mat-option>
                </mat-select>
                <mat-error *ngIf="f['gender'].errors?.['required']">Gender is required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Date of Birth</mat-label>
                <input matInput [matDatepicker]="dobPicker" formControlName="dateOfBirth">
                <mat-datepicker-toggle matIconSuffix [for]="dobPicker"></mat-datepicker-toggle>
                <mat-datepicker #dobPicker></mat-datepicker>
              </mat-form-field>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Employment Info -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>work</mat-icon>
            <mat-card-title>Employment Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="form-grid">
              <mat-form-field appearance="outline">
                <mat-label>Department *</mat-label>
                <mat-select formControlName="department">
                  <mat-option *ngFor="let dept of departments" [value]="dept">{{ dept }}</mat-option>
                  <mat-option value="Other">Other</mat-option>
                </mat-select>
                <mat-error *ngIf="f['department'].errors?.['required']">Department is required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Position *</mat-label>
                <input matInput formControlName="position" placeholder="Senior Developer">
                <mat-error *ngIf="f['position'].errors?.['required']">Position is required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Salary (USD) *</mat-label>
                <mat-icon matPrefix>attach_money</mat-icon>
                <input matInput formControlName="salary" type="number" min="0" placeholder="75000">
                <mat-error *ngIf="f['salary'].errors?.['required']">Salary is required</mat-error>
                <mat-error *ngIf="f['salary'].errors?.['min']">Salary must be positive</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Date of Joining *</mat-label>
                <input matInput [matDatepicker]="joinPicker" formControlName="dateOfJoining">
                <mat-datepicker-toggle matIconSuffix [for]="joinPicker"></mat-datepicker-toggle>
                <mat-datepicker #joinPicker></mat-datepicker>
                <mat-error *ngIf="f['dateOfJoining'].errors?.['required']">Join date is required</mat-error>
              </mat-form-field>

              <div *ngIf="isEdit" class="status-toggle">
                <label>Status</label>
                <mat-slide-toggle formControlName="isActive" color="primary">
                  {{ f['isActive'].value ? 'Active' : 'Inactive' }}
                </mat-slide-toggle>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Address -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>location_on</mat-icon>
            <mat-card-title>Address Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="form-grid">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Street Address</mat-label>
                <input matInput formControlName="address" placeholder="123 Main Street">
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>City</mat-label>
                <input matInput formControlName="city" placeholder="New York">
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>State</mat-label>
                <input matInput formControlName="state" placeholder="NY">
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Zip Code</mat-label>
                <input matInput formControlName="zipCode" placeholder="10001">
              </mat-form-field>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Actions -->
        <div class="form-actions">
          <button mat-stroked-button type="button" routerLink="/employees">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="saving">
            <mat-spinner diameter="18" *ngIf="saving" style="display:inline-block;margin-right:8px"></mat-spinner>
            <mat-icon *ngIf="!saving">{{ isEdit ? 'save' : 'person_add' }}</mat-icon>
            {{ isEdit ? 'Update Employee' : 'Create Employee' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-page { padding: 8px 0; max-width: 900px; }
    .page-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
    .page-header h1 { font-size: 1.75rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: #666; margin: 0; }

    .form-card { margin-bottom: 20px; }
    .form-card mat-card-header { margin-bottom: 16px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .full-width { grid-column: 1 / -1; }
    mat-form-field { width: 100%; }
    .status-toggle { display: flex; flex-direction: column; gap: 8px; padding: 16px 0; }
    .status-toggle label { font-size: 0.75rem; color: rgba(0,0,0,0.6); }

    .form-actions { display: flex; gap: 16px; justify-content: flex-end; padding: 8px 0 24px; }
    .spinner-wrap { display: flex; justify-content: center; padding: 60px; }
  `]
})
export class EmployeeFormComponent implements OnInit {
  employeeForm!: FormGroup;
  isEdit = false;
  employeeId?: number;
  loading = false;
  saving = false;
  departments = ['Engineering', 'Human Resources', 'Finance', 'Marketing', 'Sales', 'Operations', 'Legal', 'IT Support'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  get f() { return this.employeeForm.controls; }

  ngOnInit() {
    this.buildForm();
    const id = this.route.snapshot.paramMap.get('id');
    if (id && this.route.snapshot.url.some(s => s.path === 'edit')) {
      this.isEdit = true;
      this.employeeId = +id;
      this.loadEmployee(+id);
    }
    this.employeeService.getDepartments().subscribe(res => {
      if (res.success && res.data && res.data.length > 0) this.departments = res.data;
    });
  }

  buildForm() {
    this.employeeForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      phoneNumber: [''],
      gender: ['', Validators.required],
      dateOfBirth: [null],
      department: ['', Validators.required],
      position: ['', Validators.required],
      salary: [0, [Validators.required, Validators.min(0)]],
      dateOfJoining: [new Date(), Validators.required],
      isActive: [true],
      address: [''],
      city: [''],
      state: [''],
      zipCode: ['']
    });
  }

  loadEmployee(id: number) {
    this.loading = true;
    this.employeeService.getById(id).subscribe({
      next: res => {
        if (res.success && res.data) {
          const emp = res.data;
          this.employeeForm.patchValue({
            ...emp,
            dateOfJoining: new Date(emp.dateOfJoining),
            dateOfBirth: emp.dateOfBirth ? new Date(emp.dateOfBirth) : null
          });
        }
        this.loading = false;
      },
      error: () => { this.snackBar.open('Failed to load employee', 'Close', { duration: 3000 }); this.loading = false; }
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) { this.employeeForm.markAllAsTouched(); return; }
    this.saving = true;
    const value = this.employeeForm.value;
    const payload = {
      ...value,
      dateOfJoining: value.dateOfJoining?.toISOString?.() ?? value.dateOfJoining,
      dateOfBirth: value.dateOfBirth?.toISOString?.() ?? value.dateOfBirth
    };

    const request$ = this.isEdit
      ? this.employeeService.update(this.employeeId!, payload)
      : this.employeeService.create(payload);

    request$.subscribe({
      next: res => {
        if (res.success) {
          this.snackBar.open(res.message, 'Close', { duration: 3000 });
          this.router.navigate(['/employees']);
        } else {
          this.snackBar.open(res.message || 'Operation failed', 'Close', { duration: 4000 });
        }
        this.saving = false;
      },
      error: () => {
        this.snackBar.open('An error occurred', 'Close', { duration: 3000 });
        this.saving = false;
      }
    });
  }
}
