import { Injectable } from '@angular/core';
import { EmployeeModule } from '../modules/employee/employee.module';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) { }

  private apiURL = 'http://localhost:8800/';

  getEmployees(): Observable<EmployeeModule[]> {
    return this.http.get<EmployeeModule[]>(this.apiURL);
  }

}
