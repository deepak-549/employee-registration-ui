import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Employee } from '../model/employee';

@Injectable({
  providedIn: 'root'
})

export class Service {

  private apiUrl =
  'https://localhost:7044/api/employee';

  constructor(private http: HttpClient) {}

  // INSERT

  addEmployee(employee: Employee): Observable<Employee> {

    return this.http.post<Employee>(
      this.apiUrl,
      employee
    );

  }

  // GET ALL

  getEmployees(): Observable<Employee[]> {

    return this.http.get<Employee[]>(
      this.apiUrl
    );

  }

  // UPDATE

  updateEmployee(employee: Employee): Observable<Employee> {

    return this.http.put<Employee>(
      `${this.apiUrl}/${employee.id}`,
      employee
    );

  }

  // DELETE

  deleteEmployee(id: number): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}