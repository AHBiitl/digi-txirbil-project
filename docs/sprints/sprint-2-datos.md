# Sprint 2 · Datos: consultar y registrar
**Semanas 4–5** · Bloque de evaluación: **Datos y analítica (8 de 20 %)**

## 🎯 Objetivo
Conectar la web con la base de datos: consultar las órdenes de fabricación y las máquinas, y sustituir el parte de papel por un formulario digital.

## 📚 Conceptos que debes entender
- **Tabla, fila, columna y clave primaria (id)**.
- **Clave foránea y relación**: `ordenes_fabricacion.pieza_id` apunta a `piezas.id`. Es como el número de plano que enlaza una OF con su pieza.
- **Consulta (SELECT) e inserción (INSERT)**.
- **Calidad del dato**: valores vacíos (NULL), formatos y coherencia. ¿Por qué una OF *Planificada* no tiene `fecha_inicio`?
- **Límite de 1 000 filas**: Supabase no devuelve más de 1 000 filas de golpe; hay que paginar o agregar.

## ✅ Tareas
1. **Modelo de datos**: dibuja el diagrama de las 9 tablas y sus relaciones (en papel, draw.io o el *Schema Visualizer* de Supabase) y guárdalo en `docs/capturas/modelo-datos.png`. Explica 3 relaciones con tus palabras en el README (apartado 4).
2. Ejecuta `supabase/02-acceso-temporal-sprint2.sql` en el SQL Editor. Lee el aviso: es temporal e inseguro.
3. **Órdenes de fabricación** (`/protected/ordenes`): tabla paginada con código, pieza, cliente, cantidad, fecha prevista y estado; filtros por estado y cliente, buscador por código y retrasadas resaltadas.
4. **Detalle de OF** (`/protected/ordenes/[codigo]`): datos de la OF, sus partes de producción, sus incidencias y sus inspecciones de calidad.
5. **Máquinas**: listado con ficha de cada máquina y sus últimas incidencias y mantenimientos.
6. **Formulario de parte de producción** (`/protected/planta`): fecha, turno, máquina, operario, OF (solo las *En curso*), piezas buenas, defectuosas y minutos de parada. Con validaciones: no negativos, parada ≤ 450 min, la OF debe pertenecer a la máquina.
7. **Formulario de incidencia**: máquina, OF, tipo, duración y descripción.
8. **Análisis de calidad del dato**: encuentra y explica en el README 3 «rarezas» de los datos (valores vacíos, operarios dados de baja, OF sin partes…).

### Prompts sugeridos
```
En /protected/ordenes muestra la tabla ordenes_fabricacion con el nombre del cliente
y la referencia de la pieza (usa las relaciones de Supabase). Paginación de 25 en 25 en el servidor,
filtro por estado, buscador por código y las OF terminadas tarde o pendientes con fecha
prevista pasada en rojo.
```
```
Crea un formulario de parte de producción para la tablet del operario con estos campos: [...].
Valida en el servidor que piezas y minutos no son negativos y que la parada no supera 450 minutos.
Muestra un mensaje de éxito o error en español.
```
```
Explícame con un ejemplo de TXIRBIL qué es una clave foránea y qué pasaría si borrase una máquina
que tiene partes de producción.
```

## 📦 Entregables
- [ ] Diagrama del modelo de datos y explicación en el README
- [ ] Páginas de OF, detalle de OF y máquinas funcionando con datos reales
- [ ] Formularios de parte e incidencia guardando en Supabase (captura del registro en el *Table Editor*)
- [ ] 3 rarezas de calidad del dato explicadas
- [ ] Diario actualizado

## 🏁 Terminado cuando…
Puedo buscar la OF `OF-2025-0161` y ver su historia completa (partes, sus 6 averías e inspecciones), y si registro un parte nuevo en una OF *En curso*, aparece al momento en su detalle.

## 📊 Rúbrica del sprint (8 puntos)
| Criterio | Insuficiente (0) | Suficiente (1) | Notable (1,5) | Excelente (2) |
|---|---|---|---|---|
| **Modelo de datos** | No hay diagrama | Diagrama incompleto | Completo con relaciones | Además, explica relaciones y cardinalidad con ejemplos del taller |
| **Consulta de datos** | No muestra datos | Listado sin filtros | Listado y detalle con filtros | Paginación correcta, relaciones y búsqueda fluidas |
| **Registro de datos** | No guarda | Guarda sin validar | Guarda con validaciones | Validación en servidor, mensajes claros y uso cómodo en tablet |
| **Calidad del dato** | No lo trabaja | Detecta rarezas | Las explica | Explica la causa en el proceso real de la planta |
