# AIMA - Plan de Implementación

Agencia de Ingeniería Empresarial e IA. **Empresa del Futuro 2026.**

## Objetivo

Construir la presencia digital y los sistemas autónomos de AIMA descritos en
`AIMA_ Arquitectura de la Empresa del Futuro 2026.md`, partiendo de una base que
genera leads y demuestra las capacidades de la agencia.

## Fases

### Fase 1 - Sitio Web Corporativo (landing)

- Página única alineada a la identidad de marca: transparencia, simplicidad,
  resultado medible.
- Secciones: Hero, Quiénes Somos, Misión & Visión, Servicios (Agentes IA,
  Marketing Digital, Consultoría), Propuesta de Valor, Contacto.
- Stack: HTML + CSS + JS puro (sin dependencias), listo para desplegar en
  cualquier hosting estático.

**Estado: IMPLEMENTADO.**

### Fase 2 - Sistema de Agentes de IA (Ahorro de Tiempo)

- **Agente Contable:** contabilidad y declaraciones automáticas.
- **Agente Community Manager:** creación y publicación de contenido.
- **Agente Recepcionista:** calendario, citas y resúmenes diarios.
- **Agente de Ventas:** nutrición de prospectos y citas de venta en
  WhatsApp/Instagram.
- **Agente de Atención al Cliente:** soporte de e-commerce.
- Automatización meta: **90%–95% de autonomía** (objetivo de la arquitectura).

### Fase 3 - Marketing Digital y Estrategia (Generación de Dinero)

- Campañas Meta Ads en 3 fases: frío (presentación), templado (evaluación),
  caliente (conversión).
- Sistemas RAG con bases vectoriales privadas por cliente.
- Embudos de venta con nutrición por Email y WhatsApp.

### Fase 4 - Consultoría y Gobernanza

- Auditoría de procesos e identificación de automatizaciones inmediatas.
- Evaluación de riesgos, ética y cumplimiento (Reglamento UE de IA).

### Fase 5 - Modelo de Ingresos

- **Setup Inicial:** pago único (auditoría + configuración de agentes y píxeles).
- **Gestión Mensual:** optimización de campañas y mantenimiento de agentes.

## Stack Tecnológico

| Capa            | Tecnología                          |
|-----------------|-------------------------------------|
| Frontend        | HTML5, CSS3, JavaScript (vanilla)   |
| Backend/Agentes | Python (FastAPI) o Node.js          |
| Datos           | PostgreSQL, bases vectoriales (pgvector) |
| Integraciones   | Meta Ads API, WhatsApp Business API |

## Estructura del Repositorio

```
AIMA/
├── PLAN.md
├── nuevoplan.md             # Plan de mejora a experiencia premium (implementado)
├── AIMA_ Arquitectura de la Empresa del Futuro 2026.md
└── web/                     # Fase 1 - sitio corporativo premium
    ├── index.html           # Dark-first, secciones interactivas, SVG sprite inline
    ├── styles.css           # Glassmorphism, glow, animaciones, responsive
    └── script.js            # Motor: partículas, reveal, count-up, chat demo, carousel
```