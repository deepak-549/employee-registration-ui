import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})
export class EmployeeComponent {

  apiUrl = 'https://localhost:7101/api/Employee';

  employee: any = {
    id: 0,
    name: '',
    email: '',
    mobile: '',
    department: '',
    designation: '',
    address: '',
    password: ''
  };

  employeeList: any[] = [];

  constructor(private http: HttpClient) { }

  saveEmployee() {

    this.http.post(this.apiUrl, this.employee)
      .subscribe({

        next: () => {

          alert('Employee Saved Successfully');

          this.getEmployees();

          this.clearForm();
        },

        error: (err) => {
          console.log(err);
          alert('Error Saving Employee');
        }

      });

  }

  getEmployees() {

  console.log('Button Clicked');

  this.http.get<any[]>(this.apiUrl)
    .subscribe({

      next: (data) => {

        console.log(data);

        this.employeeList = data;
      },

      error: (err) => {

        console.log(err);

        alert('API Error');
      }

    });

}

  updateEmployee() {

    this.http.put(
      `${this.apiUrl}/${this.employee.id}`,
      this.employee
    ).subscribe({

      next: () => {

        alert('Employee Details Updated Successfully');

        this.getEmployees();

        this.clearForm();
      },

      error: (err) => {
        console.log(err);
      }

    });

  }
  editEmployee(emp: any) {

  this.employee = {
    id: emp.id,
    name: emp.name,
    email: emp.email,
    mobile: emp.mobile,
    department: emp.department,
    designation: emp.designation,
    address: emp.address,
    password: emp.password
  };

}

  deleteEmployee(id: number) {

    if (confirm('Are you sure?')) {

      this.http.delete(`${this.apiUrl}/${id}`)
        .subscribe({

          next: () => {

            alert('Employee Deleted');

            this.getEmployees();
          },

          error: (err) => {
            console.log(err);
          }

        });

    }

  }

  clearForm() {

    this.employee = {
      id: 0,
      name: '',
      email: '',
      mobile: '',
      department: '',
      designation: '',
      address: '',
      password: ''
    };

  }

}