export interface UserData {
  id: string;
  nombre: string;
  apellido: string;
  mail: string;
  rol: string;
  avatar?: string;
}

export interface SupabaseUser {
  id: string;
  email?: string;
  user_metadata?: {
    nombre?: string;
    apellido?: string;
  };
}

export interface Local {
  id: string;
  nombre: string | null;
  direccion: string | null;
  telefono: string | null;
  created_at: Date;
}
