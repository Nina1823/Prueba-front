import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  idEmpleado?: number;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      cargo: [''],
      departamento: [''],
      telefono: [''],
      fechaIngreso: ['', Validators.required],
      Activo: [true]
    });

    this.idEmpleado = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.idEmpleado;

    if (this.isEditMode) {
      this.employeeService.getById(this.idEmpleado!).subscribe(emp => {
        this.form.patchValue(emp);
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const confirmText = this.isEditMode
      ? '¿Guardar cambios en el empleado?'
      : '¿Crear nuevo empleado?';

    if (confirm(confirmText)) {
      const emp: Employee = this.form.value;

      const request = this.isEditMode
        ? this.employeeService.update(this.idEmpleado!, emp)
        : this.employeeService.create(emp);

      request.subscribe({
        next: () => {
          alert(this.isEditMode ? 'Empleado actualizado' : 'Empleado creado');
          this.router.navigate(['/empleados']);
        },
        error: () => alert('Error al guardar el empleado')
      });
    }
  }
}
