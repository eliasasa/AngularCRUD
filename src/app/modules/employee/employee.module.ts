import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class EmployeeModule { 
  empId: number;
  name: string;
  email: string;
  contactNum: string;

  constructor () {
    this.empId = 0;
    this.name = '';
    this.email = "";
    this.contactNum = "";
  }
}
