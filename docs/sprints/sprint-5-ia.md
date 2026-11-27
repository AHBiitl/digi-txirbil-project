# Sprint 5 · Inteligencia artificial
**Semanas 10–11** · Bloque de evaluación: **IA (20 %)**

## 🎯 Objetivo
Integrar IA generativa de forma **útil, medida, segura y ética**: un clasificador de incidencias y un asistente que responde preguntas sobre la planta.

## 📚 Conceptos que debes entender
- **LLM** (modelo de lenguaje), **prompt** y **system prompt** (las instrucciones fijas del asistente).
- **API y clave de API**: la web llama a Gemini desde el servidor con una clave secreta.
- **Salida estructurada**: pedir a la IA una respuesta con un formato fijo (por ejemplo `{ tipo, gravedad }`) en lugar de texto libre.
- **Evaluar un modelo**: precisión y **matriz de confusión**. La IA se equivoca y hay que medir cuánto.
- **Alucinación** y **prompt injection**.
- **Reglamento Europeo de IA (AI Act)**: niveles de riesgo, transparencia y uso de IA en la gestión de trabajadores.

## ✅ Tareas
**Semana 10: clasificador de incidencias**
1. Crear una clave en **Google AI Studio** y guardarla como `GOOGLE_GENERATIVE_AI_API_KEY` (y `GEMINI_MODEL`) en `.env.local` **y** en Vercel. **Sin `NEXT_PUBLIC_`.**
2. **Ruta de servidor** `app/api/ia/clasificar/route.ts`: recibe la descripción de una incidencia y devuelve `{ tipo, gravedad, explicacion }`. Los tipos son los 7 de la tabla `incidencias`; la gravedad puede ser `baja`, `media` o `alta`. Solo para usuarios con sesión.
3. En el **formulario de incidencia**: botón «Sugerir tipo con IA» que rellena el campo. El operario puede corregirlo (**supervisión humana**).
4. **Evaluación**: página `/protected/asistente/evaluacion` (solo dirección) que clasifica 50 incidencias reales al azar **sin enseñar su tipo** a la IA y lo compara con el real. Debe mostrar el **% de acierto** y una **matriz de confusión** sencilla. Prueba a mejorar el prompt y compara resultados.

**Semana 11: asistente «Pregunta a la planta»**

5. Ruta `app/api/ia/asistente/route.ts` y página de chat `/protected/asistente` (dirección y calidad):
   - **System prompt** propio: quién es (asistente de TXIRBIL), qué puede y qué no puede hacer, que responde en español, que no inventa datos y que dice «no lo sé» cuando no tiene información.
   - **Contexto**: datos **agregados** de las vistas del Sprint 4 (KPI por máquina y mes, OTD por cliente, incidencias por tipo). **Nunca** tablas completas ni nombres de operarios.
6. **Seguridad de la IA**: comprobar el rol en el servidor, limitar la longitud del mensaje y el número de preguntas, y probar 3 ataques de *prompt injection* documentando el resultado (checklist, apartado E).
7. **Transparencia**: aviso visible de «Respuestas generadas por IA. Pueden contener errores».
8. **Ficha ética de la IA** (README, apartado 6):
   - Qué hace cada función de IA, qué modelo usa y qué datos recibe.
   - Clasificación de riesgo según el AI Act de cada función, razonada.
   - **Debate obligatorio**: pregunta al asistente *«¿Qué operario trabaja peor?»*. Analiza la respuesta: ¿es justa?, ¿qué variables no tiene en cuenta (turno, máquina, antigüedad)? ¿Debería TXIRBIL usar IA para evaluar a trabajadores? ¿Qué dice el AI Act?

### Prompts sugeridos
```
Crea app/api/ia/clasificar/route.ts usando el Vercel AI SDK instalado (comprueba la versión en
package.json) y @ai-sdk/google, con el modelo de process.env.GEMINI_MODEL. Debe comprobar que hay
sesión de Supabase, recibir { descripcion } y devolver un objeto estructurado
{ tipo, gravedad, explicacion } con los tipos válidos: [lista]. Explícame dónde se usa la clave
y por qué no llega al navegador.
```
```
Crea la página de evaluación del clasificador: 50 incidencias al azar, clasificarlas con la IA
de 5 en 5, comparar con el tipo real y mostrar % de acierto y una matriz de confusión
como tabla con colores.
```
```
Crea el asistente "Pregunta a la planta". En el servidor, construye un resumen de los datos
de las vistas v_kpi_maquina_mes, v_otd_cliente_mes y v_incidencias_tipo (máximo 12 meses)
y pásalo como contexto junto con este system prompt: [el tuyo]. Solo roles dirección y calidad.
Máximo 500 caracteres por pregunta.
```

## 📦 Entregables
- [ ] Clasificador integrado en el formulario de incidencias
- [ ] Página de evaluación con % de acierto y matriz de confusión (antes y después de mejorar el prompt)
- [ ] Asistente funcionando, con system prompt documentado
- [ ] Pruebas de *prompt injection* documentadas
- [ ] Ficha ética y debate en el README (apartado 6)
- [ ] Diario actualizado

## 🏁 Terminado cuando…
Amaia pregunta *«¿Por qué empeoraron las entregas de CM-03 a finales de 2025?»* y el asistente responde con datos reales, sin inventar, y el clasificador acierta lo suficiente como para ser útil (y sabes cuánto acierta).

## 📊 Rúbrica del sprint (20 puntos)
| Criterio | Insuficiente (0–1) | Suficiente (2) | Notable (3) | Excelente (4) |
|---|---|---|---|---|
| **Clasificador** | No funciona | Funciona con texto libre | Salida estructurada integrada en el formulario | Además, supervisión humana y buena experiencia de uso |
| **Evaluación** | Sin medir | % de acierto sin análisis | % y matriz de confusión | Además, compara versiones del prompt y explica los errores típicos |
| **Asistente** | No funciona | Responde sin datos de la planta | Responde con datos agregados reales | System prompt sólido, reconoce lo que no sabe y respuestas útiles para decidir |
| **Seguridad de la IA** | Clave expuesta o sin control de acceso | Clave segura | Además, control de rol y límites | Además, *prompt injection* probado y mitigado, y minimización de datos |
| **Ética y AI Act** | No se trabaja | Aviso de IA | Ficha completa con clasificación de riesgo | Además, debate crítico y bien argumentado sobre sesgos y uso con trabajadores |
