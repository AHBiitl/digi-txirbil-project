export function getAuthErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  const normalized = message.toLowerCase();

  if (
    normalized.includes("invalid login credentials") ||
    normalized.includes("invalid email or password")
  ) {
    return "El correo electrónico o la contraseña no son correctos.";
  }
  if (
    normalized.includes("invalid email") ||
    (normalized.includes("email") && normalized.includes("invalid format"))
  ) {
    return "El correo electrónico no tiene un formato válido.";
  }
  if (normalized.includes("user already registered")) {
    return "Ya existe una cuenta con ese correo electrónico.";
  }
  if (normalized.includes("email not confirmed")) {
    return "Debes confirmar tu correo electrónico antes de iniciar sesión.";
  }
  if (normalized.includes("email rate limit exceeded")) {
    return "Se han enviado demasiados correos. Espera unos minutos y vuelve a probar.";
  }
  if (normalized.includes("password should be at least")) {
    const length = message.match(/\d+/)?.[0];
    return length
      ? `La contraseña debe tener al menos ${length} caracteres.`
      : "La contraseña no cumple los requisitos mínimos.";
  }
  if (normalized.includes("weak password")) {
    return "La contraseña es poco segura. Elige una combinación más robusta.";
  }
  if (normalized.includes("new password should be different")) {
    return "La nueva contraseña debe ser distinta de la anterior.";
  }
  if (normalized.includes("too many requests") || normalized.includes("rate limit")) {
    return "Se han realizado demasiados intentos. Espera unos minutos y vuelve a probar.";
  }
  if (normalized.includes("fetch") || normalized.includes("network")) {
    return "No se ha podido conectar con el servicio. Comprueba tu conexión e inténtalo de nuevo.";
  }

  return message
    ? `No se ha podido completar la operación. Detalle: ${message}`
    : "No se ha podido completar la operación. Inténtalo de nuevo.";
}
