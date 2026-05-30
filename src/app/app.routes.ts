import { Routes } from '@angular/router';

import { EmployeeComponent } from './employee/employeecomponent';
import { EmployeeList } from './employee-list/employee-list';

export const routes: Routes = [

{
path:'',
component:EmployeeComponent
},

{
path:'list',
component:EmployeeList
}

];