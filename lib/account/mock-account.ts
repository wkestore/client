export type AccountProfile = {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  emailVerified: boolean;
};

// Datos ficticios para diseñar la vista de perfil.
export const mockAccount: AccountProfile = {
  name: "Camila Ejemplo",
  email: "camila.ejemplo@correo.test",
  phone: "+57 300 000 0000",
  memberSince: "Octubre de 2026",
  emailVerified: true,
};
