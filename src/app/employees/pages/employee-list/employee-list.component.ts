import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  departamentos: string[] = [];
filtroDepartamento: string = '';
empleadosOriginales: Employee[] = [];

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  // loadEmployees() {
  //   this.employeeService.getAll().subscribe({
  //     next: (data) =>
  //       this.employees = data,
  //     error: () => alert('Error cargando empleados')
  //   });
  // }
  loadEmployees() {
    this.employeeService.getAll().subscribe({
      next: (data) => {
        // Guardamos todos los empleados originales
        this.empleadosOriginales = data;

        // Mostramos todos al inicio
        this.employees = data;

        // Extraemos departamentos únicos (ignorando null o undefined)
        this.departamentos = [...new Set(data.map(emp => emp.departamento).filter((d): d is string => !!d))];

      },
      error: () => alert('Error cargando empleados')
    });
  }
  filtrarPorDepartamento() {
    if (!this.filtroDepartamento) {
      this.employees = this.empleadosOriginales;
    } else {
      this.employees = this.empleadosOriginales.filter(emp =>
        emp.departamento === this.filtroDepartamento
      );
    }
  }


  onEdit(id: number) {
    this.router.navigate(['/empleados/edit', id]);
  }

  onDelete(id: number) {
    if (confirm('¿Seguro que deseas eliminar este empleado?')) {
      this.employeeService.delete(id).subscribe({
        next: () => {
          alert('Empleado eliminado');
          this.loadEmployees();
        },
        error: () => alert('Error eliminando empleado')
      });
    }
  }
}
