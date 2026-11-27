# Sprint 1 · Esqueleto, identidad y despliegue
**Semanas 2–3** · Bloque de evaluación: **Web funcional y desplegada (15 %)**

## 🎯 Objetivo
Convertir la plantilla en la web de TXIRBIL: identidad visual, todo en español, estructura de páginas y navegación, aunque las páginas todavía estén vacías.

## 📚 Conceptos que debes entender
- **Ruta y página**: cada carpeta dentro de `app/` es una dirección de la web (`app/protected/ordenes/page.tsx` → `/protected/ordenes`).
- **Componente**: una pieza reutilizable de la interfaz (un botón, una tarjeta, el menú). Como un componente normalizado en un plano de conjunto.
- **Zona pública y zona privada**: lo que ve cualquiera y lo que exige iniciar sesión.

## ✅ Tareas
1. **Identidad visual**: colores corporativos, logotipo sencillo (puede ser un SVG o una imagen generada con IA) y tipografía.
2. **Traducir al español** todas las pantallas de inicio de sesión, registro y recuperación de contraseña (`app/auth/…`, `components/*-form.tsx`).
3. **Portada pública** (`/`) de TXIRBIL: quiénes somos, sectores a los que sirve, parque de máquinas y un botón «Acceso a planta».
4. **Estructura de la zona privada** con un menú lateral o superior y páginas vacías con su título:
   - `/protected` → Panel de control
   - `/protected/ordenes` → Órdenes de fabricación
   - `/protected/planta` → Partes e incidencias
   - `/protected/calidad` → Calidad
   - `/protected/asistente` → Asistente IA
5. **Pie de página** con enlaces a `/legal/aviso-legal`, `/legal/privacidad` y `/legal/cookies` (páginas vacías por ahora).
6. **Diseño adaptable**: comprobar en el móvil (`F12` → icono de móvil).
7. **README**: rellenar los apartados 1 y 3 (dibujo de arquitectura).

### Prompts sugeridos
```
Traduce al español todos los textos de las páginas de app/auth y de los componentes
de formularios de login, registro y contraseña. No cambies la lógica, solo los textos.
```
```
Crea la portada pública de TXIRBIL Mecanizados usando la información de docs/empresa-txirbil.md:
cabecera con eslogan, sección "Quiénes somos", tarjetas de sectores y tabla del parque de máquinas.
Colores: [los tuyos]. Que se vea bien en móvil.
```
```
Crea un menú de navegación para la zona /protected con estas páginas: [lista].
Crea cada página vacía con su título y una frase explicativa. El menú debe marcar la página activa.
```

## 📦 Entregables
- [ ] URL pública con la portada y la zona privada navegable
- [ ] Todo en español
- [ ] README: apartados 1 y 3
- [ ] Al menos **6 commits** con mensajes descriptivos
- [ ] Diario actualizado

## 🏁 Terminado cuando…
Un visitante entiende qué es TXIRBIL desde la portada, puede registrarse e iniciar sesión en español y navega por todas las secciones privadas, también desde el móvil.

## 📊 Rúbrica del sprint (15 puntos)
| Criterio | Insuficiente (0–1) | Suficiente (2) | Notable (2,5) | Excelente (3) |
|---|---|---|---|---|
| **Despliegue** | No hay URL o falla | Publicada con errores menores | Publicada y estable | Estable, sin errores en consola y con despliegues frecuentes |
| **Identidad y portada** | Plantilla sin cambios | Textos cambiados | Identidad coherente y portada completa | Diseño profesional y cuidado, coherente con el sector |
| **Español y usabilidad** | Mezcla de idiomas | Casi todo traducido | Todo traducido y navegación clara | Además, mensajes de error útiles y página activa marcada |
| **Estructura** | Faltan secciones | Secciones creadas sin menú | Menú completo en la zona privada | Además, estructura de rutas limpia y pie con enlaces legales |
| **Adaptable a móvil** | No se puede usar | Usable con problemas | Bien en móvil | Pensado para tablet de planta (botones grandes, legible) |
