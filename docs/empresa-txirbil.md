# TXIRBIL MECANIZADOS S.L.
### Dosier de empresa para el alumnado – Proyecto de Digitalización, 2ª evaluación

> *Txirbil*: «viruta» en euskera. Empresa ficticia creada con fines educativos. Cualquier parecido con empresas reales es casual.

---

## 1. Quiénes somos

TXIRBIL Mecanizados es un **taller de mecanizado de precisión por subcontratación** situado en un polígono industrial de la margen izquierda de Bizkaia. Fabrica piezas a plano para clientes de sectores como el eólico, ferroviario, aeronáutico, hidráulico o sanitario.

| Dato | Valor |
|---|---|
| Fundación | 1994 (empresa familiar, 2ª generación) |
| Plantilla | 34 personas (20 en taller, 3 en calidad, 2 en mantenimiento, 9 en oficina técnica y administración) |
| Facturación | ≈ 5 M€/año |
| Turnos | Mañana (6–14 h), tarde (14–22 h) y noche (22–6 h) en las máquinas críticas |
| Certificaciones | ISO 9001 y en proceso de obtener la EN 9100 (aeronáutica) |
| Clientes | 10 clientes recurrentes, 3 de ellos internacionales |

## 2. El problema: «gestionamos la planta con Excel y papel»

La nueva directora de operaciones, **Amaia Larrea**, ha detectado estos problemas:

1. Los **partes de producción** se rellenan en papel al final del turno y alguien los pasa a Excel días después.
2. **Nadie sabe en tiempo real** qué máquina está parada, cuántas piezas se han rechazado o qué pedidos van con retraso.
3. Las **incidencias** se escriben en texto libre, cada operario a su manera, y es imposible analizarlas.
4. Los **clientes llaman por teléfono** para preguntar cómo va su pedido.
5. El Excel está en un ordenador compartido, **sin contraseñas**, y circula por correo con datos de clientes y trabajadores.
6. Sospecha que **alguna máquina da más problemas de lo normal**, pero no tiene datos para demostrarlo ante la gerencia.

**El encargo:** desarrollar la **plataforma web TXIRBIL Planta 4.0**, que digitalice la planta y la ayude a tomar decisiones basadas en datos, con IA y con seguridad.

## 3. Medios productivos

| Código | Máquina | Año | €/h | Turnos |
|---|---|---|---|---|
| TC-01 | Torno CNC 2 ejes | 2012 | 45 | 2 |
| TC-02 | Torno CNC con herramienta motorizada | 2019 | 55 | 3 |
| TC-03 | Torno CNC de cabezal móvil | 2021 | 60 | 3 |
| CM-01 | Centro de mecanizado vertical 3 ejes | 2015 | 50 | 2 |
| CM-02 | Centro de mecanizado vertical 3 ejes | 2020 | 55 | 3 |
| CM-03 | Centro de mecanizado 5 ejes | 2009 | 85 | 3 |
| RE-01 | Rectificadora cilíndrica CNC | 2014 | 60 | 2 |
| FC-01 | Fresadora convencional | 1998 | 35 | 1 |

## 4. Usuarios de la plataforma (roles)

| Rol | Persona tipo | Qué puede hacer |
|---|---|---|
| **Dirección / Jefe de producción** (admin) | Amaia Larrea | Ve todo: panel de control, costes, todas las OF, gestiona usuarios |
| **Calidad** | Maite Elorriaga | Ve y registra inspecciones y no conformidades; consulta la producción |
| **Operario** | Koldo Bilbao (CM-03, mañana) | Registra sus partes de producción e incidencias; ve **solo sus propios** partes |
| **Cliente** | Comprador de Aerotec Sur | Ve **solo sus pedidos** y su estado. Nunca ve costes, otros clientes ni datos de trabajadores |

## 5. Los datos que tenéis (enero 2025 – noviembre 2026)

Se os entregan 9 ficheros CSV con casi dos años de historia de la empresa:

| Fichero | Contenido | Filas |
|---|---|---|
| `maquinas.csv` | Parque de máquinas | 8 |
| `clientes.csv` | Clientes | 10 |
| `operarios.csv` | Personal de taller (incluye altas y bajas) | 22 |
| `piezas.csv` | Catálogo de referencias: material, tiempo de ciclo, precio, tolerancia | 30 |
| `ordenes_fabricacion.csv` | Órdenes de fabricación (OF): cantidades, fechas previstas y reales, estado | ≈ 570 |
| `partes_produccion.csv` | Un parte por máquina y turno: piezas buenas, defectuosas, minutos de parada | ≈ 6 300 |
| `incidencias.csv` | Paradas con su duración y **descripción escrita por el operario** | ≈ 2 000 |
| `inspecciones_calidad.csv` | Controles dimensionales: cota nominal, medida, tolerancia, OK/NOK | ≈ 2 900 |
| `mantenimientos.csv` | Mantenimientos preventivos y correctivos realizados | ≈ 175 |

Relaciones principales:

```
clientes ──< piezas >── maquinas
   │           │
   └──< ordenes_fabricacion >──< partes_produccion >── operarios
                 │                                        │
                 ├──< inspecciones_calidad                 │
                 └──< incidencias >────────────────────────┘
maquinas ──< mantenimientos
```

## 6. Lo que la dirección quiere saber (preguntas de negocio)

Vuestra plataforma tiene que ayudar a responder, como mínimo:

1. ¿Cuál es el **OEE** de cada máquina? ¿Cuál es la peor y por qué: disponibilidad, rendimiento o calidad?
2. ¿Qué **porcentaje de pedidos se entrega tarde**? ¿Está mejorando o empeorando? ¿A qué clientes afecta más?
3. ¿Hay diferencias de **calidad entre turnos**? ¿Y entre operarios veteranos y recién incorporados?
4. ¿Qué **clientes y materiales** generan más rechazo? ¿Son rentables igualmente?
5. ¿Qué **tipo de incidencias** nos hacen perder más horas?
6. ¿Sirve para algo el **mantenimiento preventivo**? ¿Qué pasó con la máquina que tuvo una revisión general?
7. ¿Cuánto nos cuesta la **no calidad** (piezas defectuosas × coste) al mes?

> **Fórmulas útiles**
> - Disponibilidad = (minutos disponibles − minutos de parada) / minutos disponibles
> - Calidad = piezas buenas / (piezas buenas + piezas defectuosas)
> - Rendimiento = (piezas totales × tiempo de ciclo) / tiempo en marcha
> - **OEE = Disponibilidad × Rendimiento × Calidad**
> - Entrega a tiempo (OTD) = OF terminadas con fecha_fin ≤ fecha_entrega_prevista / OF terminadas

## 7. Requisitos de la plataforma

**Módulo de datos y analítica**
- Panel de control de dirección con KPI: OEE, % de rechazo, % de entregas a tiempo, horas de parada y coste de la no calidad.
- Gráficos de evolución mensual y comparativas por máquina, turno, cliente y operario, con filtros.
- Formulario para que el operario registre su parte de turno y sus incidencias (sustituye al papel).
- Exportación a CSV.

**Módulo de IA**
- **Clasificador de incidencias:** la IA lee la descripción libre del operario y asigna el tipo y la gravedad.
- **Asistente «Pregunta a la planta»:** chat donde la dirección pregunta en lenguaje natural, por ejemplo «¿qué máquina ha tenido más averías este trimestre?».
- (Ampliación) Informe semanal redactado automáticamente o recomendaciones de mantenimiento.
- Aviso visible de que las respuestas las genera una IA, conforme al Reglamento Europeo de IA.

**Módulo de seguridad**
- Inicio de sesión obligatorio y los 4 roles anteriores.
- Políticas RLS: un cliente solo ve sus OF y un operario solo sus partes. Los costes solo los ve dirección.
- Ninguna clave en el código, todas en variables de entorno.
- Aviso legal, política de privacidad (hay datos personales de trabajadores) y cookies.
- Auditoría de seguridad propia y cruzada.

## 8. Normas sobre los datos

- Los datos son **ficticios** pero hay que tratarlos **como si fueran reales**: contienen datos personales de trabajadores y datos comerciales de clientes.
- **No modifiquéis los CSV originales.** Si los limpiáis o transformáis, documentadlo.
- No envíes a la IA más datos personales de los necesarios: piensa qué información le pasas en cada consulta.
