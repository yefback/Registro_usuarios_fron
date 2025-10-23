import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Usuario } from '../../models/usuario.model';
import { UsuarioPayload, UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-usuarios-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios-page.component.html',
  styleUrl: './usuarios-page.component.scss'
})
export class UsuariosPageComponent implements OnInit {
  private readonly usuariosService = inject(UsuariosService);
  private readonly fb = inject(FormBuilder);

  usuarios: Usuario[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  createForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(120)]],
    correo: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    edad: [null, [Validators.required, Validators.min(0)]]
  });

  editForms: Record<number, FormGroup> = {};

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  getEditControl(id: number, field: string): FormControl {
    const form = this.editForms[id];
    return form?.get(field) as FormControl;
  }

  cargarUsuarios(): void {
    this.loading = true;
    this.errorMessage = '';
    this.usuariosService.obtenerUsuarios().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
        this.buildEditForms();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener los usuarios.';
        this.loading = false;
      }
    });
  }

  private buildEditForms(): void {
    this.editForms = {};
    this.usuarios.forEach((usuario) => {
      this.editForms[usuario.id] = this.fb.group({
        nombre: [usuario.nombre, [Validators.required, Validators.maxLength(120)]],
        correo: [usuario.correo, [Validators.required, Validators.email, Validators.maxLength(150)]],
        edad: [usuario.edad, [Validators.required, Validators.min(0)]]
      });
    });
  }

  crearUsuario(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }

    const payload = this.createForm.value as UsuarioPayload;
    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.usuariosService.crearUsuario(payload).subscribe({
      next: () => {
        this.createForm.reset();
        this.cargarUsuarios();
        this.successMessage = 'Usuario creado correctamente.';
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No fue posible crear el usuario.';
      }
    });
  }

  actualizarUsuario(id: number): void {
    const form = this.editForms[id];
    if (!form || form.invalid) {
      form?.markAllAsTouched();
      return;
    }

    const payload = form.value as UsuarioPayload;
    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.usuariosService.actualizarUsuario(id, payload).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.successMessage = 'Usuario actualizado correctamente.';
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No fue posible actualizar el usuario.';
      }
    });
  }

  eliminarUsuario(id: number): void {
    const confirmado = confirm('¿Deseas eliminar este usuario?');
    if (!confirmado) {
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.usuariosService.eliminarUsuario(id).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.successMessage = 'Usuario eliminado correctamente.';
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No fue posible eliminar el usuario.';
      }
    });
  }

  obtenerErrores(form: FormGroup, campo: string): string | null {
    const control = form.get(campo);
    if (!control || control.valid || !control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Campo obligatorio';
    }

    if (control.hasError('email')) {
      return 'Correo inválido';
    }

    if (control.hasError('min')) {
      return 'Debe ser un valor positivo';
    }

    if (control.hasError('maxlength')) {
      return 'Ha excedido la longitud máxima';
    }

    return 'Valor inválido';
  }
}
