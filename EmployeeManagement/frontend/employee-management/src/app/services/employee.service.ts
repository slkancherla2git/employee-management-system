import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ApiResponse,
  CreateEmployee,
  Employee,
  EmployeeListItem,
  PagedResult,
  UpdateEmployee
} from '../models/employee.model';

export interface EmployeeFilter {
  page?: number;
  pageSize?: number;
  search?: string;
  department?: string;
  isActive?: boolean;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly apiUrl = `${environment.apiUrl}/employees`;

  constructor(private http: HttpClient) {}

  getAll(filter: EmployeeFilter = {}): Observable<ApiResponse<PagedResult<EmployeeListItem>>> {
    let params = new HttpParams()
      .set('page', (filter.page ?? 1).toString())
      .set('pageSize', (filter.pageSize ?? 10).toString());

    if (filter.search) params = params.set('search', filter.search);
    if (filter.department) params = params.set('department', filter.department);
    if (filter.isActive !== undefined) params = params.set('isActive', filter.isActive.toString());

    return this.http.get<ApiResponse<PagedResult<EmployeeListItem>>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<ApiResponse<Employee>> {
    return this.http.get<ApiResponse<Employee>>(`${this.apiUrl}/${id}`);
  }

  create(employee: CreateEmployee): Observable<ApiResponse<Employee>> {
    return this.http.post<ApiResponse<Employee>>(this.apiUrl, employee);
  }

  update(id: number, employee: UpdateEmployee): Observable<ApiResponse<Employee>> {
    return this.http.put<ApiResponse<Employee>>(`${this.apiUrl}/${id}`, employee);
  }

  delete(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/${id}`);
  }

  getDepartments(): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/departments`);
  }

  getDepartmentStats(): Observable<ApiResponse<Record<string, number>>> {
    return this.http.get<ApiResponse<Record<string, number>>>(`${this.apiUrl}/departments/stats`);
  }
}
