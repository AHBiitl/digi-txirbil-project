# Sprint 3 · Seguridad: roles, RLS, privacidad y auditoría
**Semanas 6–7** · Bloque de evaluación: **Seguridad (20 %)**

## 🎯 Objetivo
Que cada persona vea **solo lo que le corresponde** y que la plataforma cumpla las bases de seguridad y del RGPD. Después, auditar la web de un compañero.

## 📚 Conceptos que debes entender
- **Autenticación** (quién eres) frente a **autorización** (qué puedes hacer).
- **Mínimo privilegio**: por defecto, nadie tiene acceso a nada.
- **RLS (Row Level Security)**: reglas en la base de datos que filtran las filas según el usuario. Ocultar un botón **no** es seguridad, porque la clave *publishable* es pública y cualquiera puede consultar la API.
- **Secretos**: la clave *publishable* puede verse en el navegador; la *secret/service_role* y la de Gemini, nunca.
- **RGPD**: datos personales, finalidad, base legal y derechos. En TXIRBIL hay datos personales de trabajadores.

## 🧪 Experimento inicial (15 min)
Regístrate con un usuario nuevo e inicia sesión. Entra en la página de órdenes: **¿ves los pedidos de todos los clientes, los costes y los datos de los operarios?** Imagina que ese usuario es un comprador de Aerotec Sur. Apunta en el diario qué datos se filtrarían y qué consecuencias tendría para TXIRBIL. Por eso las políticas `TEMPORAL` del Sprint 2 eran peligrosas.

## ✅ Tareas
**Semana 6: proteger**
1. **Tabla `perfiles`** vinculada a los usuarios de Supabase, con `rol` (`pendiente`, `direccion`, `calidad`, `operario`, `cliente`), `operario_id` y `cliente_id`. Un usuario nuevo se crea automáticamente como `pendiente` (sin acceso).
2. **Políticas RLS por rol** para cada tabla, según la tabla de roles del [dosier](../empresa-txirbil.md#4-usuarios-de-la-plataforma-roles):
   - Cliente → solo sus OF y nunca costes, piezas ni operarios.
   - Operario → solo sus partes e incidencias; solo puede crearlos a su nombre.
   - Calidad → producción e inspecciones.
   - Dirección → todo.
3. **Borrar las políticas `TEMPORAL`** (están al final de `02-acceso-temporal-sprint2.sql`).
4. **Menú según el rol**: cada usuario ve solo sus secciones. Recuerda: esto es comodidad, la seguridad está en RLS. Crea una página **«Mis pedidos»** para clientes.
5. **4 usuarios de prueba**, uno por rol: Koldo Bilbao como operario `operario_id = 6` y Aerotec Sur como cliente `cliente_id = 3`.
6. **Cabeceras de seguridad** en `next.config.ts`.
7. **Páginas legales**: aviso legal, privacidad (qué datos, para qué, cuánto tiempo, derechos) y cookies.
8. Activar **Secret scanning / Push protection** en GitHub y revisar el **Security Advisor** de Supabase.

**Semana 7: auditar**

9. **Auditoría propia** con la [checklist de seguridad](../checklist-seguridad.md).
10. **Auditoría cruzada** de la web asignada por el profesor (pasa tus usuarios de prueba por el aula virtual, **nunca por el repositorio**). Rellena el informe.
11. **Corregir** los hallazgos que te reporten e indicar el commit de cada corrección.

### Prompts sugeridos
```
Necesito roles en Supabase. Genera el SQL (lo ejecutaré yo en el SQL Editor y lo guardaré en
supabase/03-roles.sql) para: una tabla perfiles enlazada a auth.users con rol, operario_id y cliente_id;
un trigger que cree el perfil con rol 'pendiente' al registrarse; y funciones auxiliares para
consultar mi rol. Explica cada bloque en una línea. Ten en cuenta que las políticas no deben
provocar recursión infinita.
```
```
Genera las políticas RLS para la tabla ordenes_fabricacion: dirección, calidad y operario leen
todas; cliente solo las de su cliente_id; solo dirección puede crear o modificar. Después explícame
cómo comprobar que un cliente no ve pedidos de otros.
```
```
Añade cabeceras de seguridad en next.config.ts (X-Frame-Options, X-Content-Type-Options,
Referrer-Policy, Permissions-Policy) y explícame qué protege cada una con un ejemplo.
```

## 📦 Entregables
- [ ] SQL de roles y políticas guardado en `supabase/03-…sql` (y siguientes)
- [ ] Políticas temporales borradas
- [ ] 4 usuarios de prueba funcionando
- [ ] Páginas legales completas
- [ ] Checklist de seguridad: columna propia y columna cruzada completas
- [ ] Informe de auditoría cruzada, con las correcciones aplicadas
- [ ] README: apartado 5

## 🏁 Terminado cuando…
Entrando como cliente de Aerotec Sur, ni la web ni la API (`F12 → Network`) devuelven datos de otros clientes, costes ni operarios. Un usuario recién registrado no ve nada.

## 📊 Rúbrica del sprint (20 puntos)
| Criterio | Insuficiente (0–1) | Suficiente (2) | Notable (3) | Excelente (4) |
|---|---|---|---|---|
| **Autenticación y roles** | Sin roles | Roles creados, pero se asignan mal | 4 roles funcionando | Además, mínimo privilegio («pendiente») y nadie puede autoasignarse rol |
| **RLS** | RLS desactivado o políticas temporales activas | Algunas tablas protegidas | Todas las tablas con políticas correctas | Además, el cliente accede sin costes (función o vista segura) y lo demuestra con evidencias |
| **Secretos y configuración** | Claves expuestas | Claves fuera del código | Además, variables bien separadas (públicas y secretas) | Además, secret scanning, cabeceras y Security Advisor sin avisos |
| **Privacidad (RGPD)** | Sin páginas legales | Páginas genéricas copiadas | Adaptadas a TXIRBIL | Precisas: datos de operarios, finalidad, base legal, plazos y derechos |
| **Auditoría** | No realizada | Checklist incompleta | Propia y cruzada completas | Además, hallazgos bien documentados y corregidos con referencia al commit |
