import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" class="navbar">
      <mat-icon class="brand-icon">people_alt</mat-icon>
      <span class="brand-name">EmpManager</span>
      <span class="spacer"></span>
      <a mat-button routerLink="/dashboard" routerLinkActive="active-link">
        <mat-icon>dashboard</mat-icon> Dashboard
      </a>
      <a mat-button routerLink="/employees" routerLinkActive="active-link">
        <mat-icon>group</mat-icon> Employees
      </a>
      <a mat-raised-button color="accent" routerLink="/employees/new">
        <mat-icon>person_add</mat-icon> Add Employee
      </a>
    </mat-toolbar>
  `,
  styles: [`
    .navbar { padding: 0 24px; }
    .brand-icon { margin-right: 8px; font-size: 28px; }
    .brand-name { font-size: 20px; font-weight: 700; letter-spacing: 0.5px; }
    .spacer { flex: 1 1 auto; }
    a[mat-button] { margin: 0 4px; display: flex; align-items: center; gap: 4px; }
    a[mat-raised-button] { margin-left: 16px; }
    .active-link { background: rgba(255,255,255,0.15) !important; border-radius: 4px; }
  `]
})
export class NavbarComponent {}
