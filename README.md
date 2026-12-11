# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Qué es

TXIRBIL Planta 4.0 es la plataforma web de gestión de planta de TXIRBIL
Mecanizados S.L., un taller ficticio de mecanizado de precisión situado en
Bizkaia. Su objetivo es reunir la información de órdenes de fabricación,
partes de producción, incidencias y calidad que hasta ahora se gestionaba en
papel y hojas de cálculo.

La aplicación ofrece una portada pública y una zona privada para el personal
de planta. Está construida con **Next.js App Router, React y TypeScript**,
estilizada con **Tailwind CSS** y componentes de **shadcn/ui**. **Supabase**
proporciona autenticación y base de datos; **Vercel** aloja la aplicación.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura

```mermaid
flowchart LR
    Browser["Navegador"]

    subgraph Vercel["Vercel · Next.js App Router"]
        Proxy["Proxy / middleware<br/>Actualiza sesión y protege /protected"]
        Routes["Zona pública<br/>/ y /legal/*"]
        Private["Zona protegida<br/>/protected/*"]
        Server["Componentes y rutas<br/>de servidor"]
        Routes --> Server
        Private --> Server
    end

    Auth["Supabase Auth<br/>Verifica la sesión"]
    DB["Supabase PostgreSQL<br/>RLS filtra los datos"]
    Gemini["Google Gemini<br/>Integración IA desde servidor"]

    Browser -->|"HTTPS"| Proxy
    Proxy -->|"Consulta de sesión"| Auth
    Proxy -->|"Continúa a la ruta"| Routes
    Proxy -->|"Sesión válida"| Private
    Server -->|"Cliente Supabase del servidor"| DB
    Server -.->|"Solo al habilitar módulos IA;<br/>datos mínimos necesarios"| Gemini
```

La URL y la clave publicable de Supabase se configuran como variables
`NEXT_PUBLIC_*`. La clave de Gemini se guarda como variable de entorno del
servidor, nunca en el navegador. La aplicación no debe utilizar la clave
`service_role`.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
