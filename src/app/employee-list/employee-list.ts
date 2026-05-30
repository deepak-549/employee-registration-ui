import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Service } from '../services/service';
import { Employee } from '../model/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];

  selectedIds: number[] = [];

  constructor(
    private service: Service,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees() {

    this.service.getEmployees()
      .subscribe(data => {

        this.employees = data;

      });
  }

  toggleSelection(id: number) {

    if (this.selectedIds.includes(id)) {

      this.selectedIds =
        this.selectedIds.filter(x => x !== id);

    } else {

      this.selectedIds.push(id);

    }
  }

  isSelected(id: number): boolean {

    return this.selectedIds.includes(id);

  }

  loadForUpdate() {

    if (this.selectedIds.length !== 1) {

      alert(
        'Please select exactly one employee'
      );

      return;
    }

    const emp = this.employees.find(
      x => x.id === this.selectedIds[0]
    );

    if (emp) {

      localStorage.setItem(
        'selectedEmployee',
        JSON.stringify(emp)
      );

      this.router.navigate(['/employee']);
    }
  }

  deleteSelectedEmployees() {

    if (this.selectedIds.length === 0) {

      alert('Please select employee');

      return;
    }

    if (!confirm('Delete selected employees ?')) {

      return;
    }

    this.selectedIds.forEach(id => {

      this.service.deleteEmployee(id)
        .subscribe();
    });

    alert('Employees Deleted');

    this.selectedIds = [];

    this.getAllEmployees();
  }

}