# Sprint 4 · Analítica: panel de control de planta
**Semanas 8–9** · Bloque de evaluación: **Datos y analítica (12 de 20 %)**

## 🎯 Objetivo
Construir el panel de control que pidió Amaia Larrea, la directora de operaciones, y **responder con datos a las preguntas de negocio** del [dosier](../empresa-txirbil.md#6-lo-que-la-dirección-quiere-saber-preguntas-de-negocio).

## 📚 Conceptos que debes entender
- **KPI**: indicador clave. **OEE**, rechazo, **OTD** (entregas a tiempo) y coste de no calidad (las fórmulas están en `AGENTS.md`).
- **Agregación**: sumar o promediar agrupando (por máquina, mes, turno…). Se hace en la base de datos con **vistas SQL**.
- **Vista con `security_invoker`**: una vista normal se salta RLS. Con `security_invoker = true`, respeta los permisos de quien la consulta.
- **Elegir el gráfico**: evolución en el tiempo → líneas; comparar categorías → barras; causas principales → **Pareto**; parte de un todo → evita las tartas con más de 4 porciones.
- **Correlación frente a causalidad**: que dos cosas ocurran a la vez no significa que una cause la otra.

## ✅ Tareas
1. **Vistas SQL** (guárdalas en `supabase/0X-vistas-kpi.sql`), siempre con `security_invoker = true`:
   - `v_kpi_maquina_mes`: por máquina y mes, disponibilidad, rendimiento, calidad, OEE, piezas y minutos de parada.
   - `v_otd_cliente_mes`: % de OF entregadas a tiempo por cliente y mes.
   - `v_incidencias_tipo`: horas perdidas por tipo de incidencia y máquina.
2. **Panel de control** (`/protected`, solo dirección y calidad):
   - **Tarjetas KPI**: OEE de la planta, % de rechazo, % OTD, horas de parada y coste de no calidad del periodo, con comparación con el periodo anterior (▲▼).
   - **Gráficos** (como mínimo 4 de 3 tipos distintos):
     - Evolución mensual del OEE (líneas, una por máquina o la que se elija).
     - OEE por máquina, desglosado en sus 3 factores (barras).
     - Rechazo por turno (barras).
     - **Pareto** de horas perdidas por tipo de incidencia.
     - OTD por cliente (barras horizontales).
   - **Filtros**: rango de fechas y máquina.
   - **Exportar a CSV** los datos filtrados.
3. **Informe de insights** (README, apartado 4): responde **al menos 4 de las 7 preguntas de negocio**. Cada respuesta debe incluir la conclusión, el dato que la apoya (gráfico o cifra) y una **recomendación** para la dirección.
4. (Opcional) Activar **Vercel Analytics** y comentar el uso real de la web.

### Prompts sugeridos
```
Crea una vista SQL v_kpi_maquina_mes con security_invoker = true que, a partir de partes_produccion,
piezas (tiempo_ciclo_min) y ordenes_fabricacion, calcule por máquina y mes la disponibilidad,
el rendimiento, la calidad y el OEE con las fórmulas de AGENTS.md. Dame el SQL para ejecutarlo
en Supabase y una consulta para comprobarlo.
```
```
En /protected crea tarjetas KPI y un gráfico de líneas con recharts de la evolución mensual
del OEE por máquina, leyendo de v_kpi_maquina_mes. Añade un filtro de fechas y un selector de máquina.
Porcentajes con 1 decimal en formato español.
```
```
Crea un diagrama de Pareto de horas perdidas por tipo de incidencia: barras ordenadas
de mayor a menor y una línea del % acumulado.
```

> 💡 **Pista de investigación:** compara la máquina CM-03 antes y después de junio de 2026, y mira también la tabla `mantenimientos`. ¿Qué historia cuentan los datos?

## 📦 Entregables
- [ ] Vistas SQL guardadas en `supabase/`
- [ ] Panel con KPI, 4 o más gráficos, filtros y exportación
- [ ] Informe de insights (4 o más preguntas respondidas, con recomendación)
- [ ] Diario actualizado

## 🏁 Terminado cuando…
Amaia puede abrir el panel en una reunión, filtrar el último trimestre y explicar a la gerencia qué máquina hay que vigilar, por qué y qué propone.

## 📊 Rúbrica del sprint (12 puntos)
| Criterio | Insuficiente (0) | Suficiente (1,5) | Notable (2) | Excelente (3) |
|---|---|---|---|---|
| **Cálculo de KPI** | Erróneos o ausentes | Algunos correctos | OEE, rechazo y OTD correctos | Además, coste de no calidad y comparación entre periodos, calculados en vistas seguras |
| **Visualización** | Sin gráficos | Gráficos poco adecuados | 4 o más gráficos adecuados y legibles | Además, Pareto bien hecho, títulos y unidades, sin ruido visual |
| **Interactividad** | Estático | Un filtro | Filtros de fecha y máquina | Además, exportación CSV y rendimiento fluido |
| **Insights** | Sin conclusiones | Describe los gráficos | Responde 4 preguntas con datos | Además, recomendaciones razonadas y distingue correlación de causalidad |
