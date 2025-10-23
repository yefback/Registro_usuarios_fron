import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Usuario } from '../models/usuario.model';

export interface UsuarioPayload {
  nombre: string;
  correo: string;
  edad: number;
}

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private readonly nodeUrl = environment.nodeApiUrl;
  private readonly javaUrl = environment.javaApiUrl;

  constructor(private http: HttpClient) {}

  obtenerUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.nodeUrl);
  }

  crearUsuario(payload: UsuarioPayload): Observable<Usuario> {
    return this.http.post<Usuario>(this.javaUrl, payload);
  }

  actualizarUsuario(id: number, payload: UsuarioPayload): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.javaUrl}/${id}`, payload);
  }

  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.javaUrl}/${id}`);
  }
}
