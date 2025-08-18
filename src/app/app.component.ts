import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModule } from './modules/employee/employee.module';
import { EmployeeService } from './services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'AngularCRUD';

  employeeForm: FormGroup = new FormGroup({});
  employeeObj: EmployeeModule = new EmployeeModule();
  employeeList: EmployeeModule[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees()
  }


  loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {this.employeeList = data;},
      error: (error) => {console.log(error)}
    })
  }

}
