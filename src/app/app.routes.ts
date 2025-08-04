import { Routes } from '@angular/router';
import { EmployeeListComponent } from './employees/pages/employee-list/employee-list.component';
import { EmployeeFormComponent } from './employees/pages/employee-form/employee-form.component';

export const routes: Routes = [

    { path: "", redirectTo: "empleados", pathMatch: "full" },
    { path: "empleados", component: EmployeeListComponent },
    {path: "empleados/create", component: EmployeeFormComponent},
    { path: 'empleados/edit/:id', component: EmployeeFormComponent }
];
