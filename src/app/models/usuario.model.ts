export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  edad: number;
  createdAt?: string | null;
  updatedAt?: string | null;
}
