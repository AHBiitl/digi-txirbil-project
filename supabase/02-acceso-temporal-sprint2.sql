-- =====================================================================
-- ACCESO TEMPORAL – SOLO DURANTE EL SPRINT 2
-- Permite que CUALQUIER usuario que haya iniciado sesión lea todas las tablas.
-- Sirve para poder construir la web y ver datos antes de trabajar la seguridad.
--
-- ⚠️  ESTO ES INSEGURO A PROPÓSITO. En el Sprint 3 descubriréis por qué
--     y lo sustituiréis por políticas por rol. ¡No lo dejéis en producción!
-- =====================================================================
create policy "TEMPORAL lectura autenticados" on maquinas             for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on clientes             for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on operarios            for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on piezas               for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on ordenes_fabricacion  for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on partes_produccion    for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on incidencias          for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on inspecciones_calidad for select to authenticated using (true);
create policy "TEMPORAL lectura autenticados" on mantenimientos       for select to authenticated using (true);

-- Escritura temporal para los formularios del Sprint 2 (parte de producción e incidencias)
create policy "TEMPORAL escritura autenticados" on partes_produccion for insert to authenticated with check (true);
create policy "TEMPORAL escritura autenticados" on incidencias       for insert to authenticated with check (true);

-- Para BORRARLAS en el Sprint 3:
-- drop policy "TEMPORAL escritura autenticados" on partes_produccion;
-- drop policy "TEMPORAL escritura autenticados" on incidencias;
-- drop policy "TEMPORAL lectura autenticados" on maquinas;
-- drop policy "TEMPORAL lectura autenticados" on clientes;
-- drop policy "TEMPORAL lectura autenticados" on operarios;
-- drop policy "TEMPORAL lectura autenticados" on piezas;
-- drop policy "TEMPORAL lectura autenticados" on ordenes_fabricacion;
-- drop policy "TEMPORAL lectura autenticados" on partes_produccion;
-- drop policy "TEMPORAL lectura autenticados" on incidencias;
-- drop policy "TEMPORAL lectura autenticados" on inspecciones_calidad;
-- drop policy "TEMPORAL lectura autenticados" on mantenimientos;
