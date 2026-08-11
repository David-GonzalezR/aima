# 🚀 AIMA — Plan de Mejora Integral: De Landing Estática a Experiencia Premium de IA

> **Objetivo:** Transformar el sitio web actual de AIMA de una landing page estática y genérica
> a una experiencia interactiva, inmersiva y visualmente impactante que **demuestre** con su propia
> presencia web las capacidades de una agencia de inteligencia artificial de alto nivel.

---

## 📋 Diagnóstico del Estado Actual

### Lo que existe
- **1 archivo HTML** (~210 líneas): estructura semántica correcta pero plana y sin elementos interactivos.
- **1 archivo CSS** (~523 líneas): diseño limpio pero genérico — colores básicos (`#6c5ce7`), sin animaciones, sin partículas, sin efectos visuales memorables.
- **1 archivo JS** (~23 líneas): solo toggle de menú móvil y submit del formulario (mock).
- **Tipografía:** usa `Segoe UI` del sistema — no transmite premium.
- **Sin assets visuales**: no hay imágenes, iconos, ni gráficos.

### Problemas Críticos
| Problema | Impacto |
|----------|---------|
| Sin animaciones de entrada | El sitio se siente "muerto", sin vida |
| Sin efecto visual en hero | No impresiona al primer vistazo |
| Sin iconos en servicios | Las cards son bloques de texto idénticos |
| Sin testimonios/casos | No genera confianza |
| Sin demo interactiva de IA | No demuestra lo que vende |
| Sin preloader | Carga sin transición, poco profesional |
| Sin dark mode nativo | Pierde modernidad |
| Formulario sin backend | No captura leads realmente |
| Sin scroll animations | Todo aparece de golpe |
| Paleta de colores plana | Un solo tono violeta sin profundidad |

---

## 🎯 Visión de la Nueva Experiencia

La web de AIMA debe sentirse como **entrar al futuro**. Cada scroll debe revelar algo nuevo.
El visitante debe pensar: _"Si así es su web, imagina lo que pueden hacer por mi empresa."_

---

## 📐 Arquitectura de Archivos Propuesta

```
AIMA/web/
├── index.html              # [MODIFICAR] Reestructurar completamente con nuevas secciones
├── styles.css              # [MODIFICAR] Rediseño total: dark-first, glassmorphism, animaciones
├── script.js               # [MODIFICAR] Motor de interactividad completo
├── assets/
│   ├── icons/              # [NUEVO] SVG icons para servicios y features
│   └── images/             # [NUEVO] Imágenes generadas (hero, backgrounds)
└── particles.js            # [NUEVO] Opcional — efecto de partículas en hero (canvas)
```

> **Nota:** Mantenemos stack vanilla (HTML + CSS + JS puro) según decisión original del proyecto.
> No se añaden frameworks ni dependencias externas salvo Google Fonts.

---

## 🔧 Plan de Implementación por Fases

### FASE 1 — Fundación Visual y Diseño Premium
**Prioridad: CRÍTICA | Esfuerzo: Alto**

#### 1.1 Sistema de Diseño (styles.css)

- [ ] **Dark-first theme**: El sitio debe ser oscuro por defecto (`#0a0a1a`, `#0d1117`, `#161b22`). Las agencias de IA premium usan dark mode.
- [ ] **Nueva paleta de colores**:
  ```
  --primary:       #7c3aed   (violeta eléctrico profundo)
  --primary-glow:  #a78bfa   (violeta claro para glows)
  --accent:        #06d6a0   (verde/cyan para acentos — contraste con el violeta)
  --accent-alt:    #00d4ff   (cyan eléctrico para highlights)
  --bg-primary:    #0a0a1a   (fondo principal casi negro)
  --bg-card:       #111827   (fondo de cards)
  --bg-card-hover: #1f2937   (hover de cards)
  --text-primary:  #f1f5f9   (texto principal)
  --text-muted:    #94a3b8   (texto secundario)
  --glass-bg:      rgba(255, 255, 255, 0.05)  (glassmorphism)
  --glass-border:  rgba(255, 255, 255, 0.1)   (bordes glass)
  ```
- [ ] **Tipografía premium**: Importar `Inter` (cuerpo) y `Space Grotesk` (títulos) desde Google Fonts.
- [ ] **Glassmorphism**: Aplicar `backdrop-filter: blur()` + bordes semitransparentes en cards y navbar.
- [ ] **Glow effects**: Sombras con colores de acento (`box-shadow: 0 0 40px rgba(124, 58, 237, 0.3)`).
- [ ] **Gradientes mesh**: Fondos con múltiples `radial-gradient` para crear efecto "mesh gradient" en hero y secciones clave.
- [ ] **Bordes animados (border-gradient)**: Cards con bordes que brillan al hover usando `conic-gradient` rotativo.

#### 1.2 Navbar Mejorada

- [ ] Navbar con `backdrop-filter: blur(20px)` sobre fondo oscuro — efecto glass real.
- [ ] Logo AIMA con glow sutil pulsante en el punto.
- [ ] Indicador de sección activa animado (underline que se desliza).
- [ ] Efecto de opacidad de navbar al hacer scroll (más sólido al bajar).
- [ ] Menú móvil con animación slide-in desde la derecha con overlay oscuro.

---

### FASE 2 — Hero Section Inmersiva
**Prioridad: CRÍTICA | Esfuerzo: Alto**

- [ ] **Fondo de partículas animadas** (canvas JS): Red de nodos y líneas que simulan una red neuronal o constelación. Los nodos se mueven sutilmente y las líneas se conectan entre los más cercanos. Al mover el mouse, los nodos reaccionan (efecto parallax o repulsión).
- [ ] **Texto del hero con animación de escritura (typewriter)**:
  - Título principal aparece con efecto de typing.
  - Subtítulo se desvanece en secuencia.
  - Las palabras clave (`"resultados financieros"`, `"sistemas autónomos"`) cambian con efecto de rotación/morphing entre variantes.
- [ ] **Contadores animados**: Los stats (`90-95%`, `ROI`, `5+`) hacen count-up cuando entran al viewport.
- [ ] **CTA con glow pulsante**: El botón "Agendar diagnóstico" tiene una animación de glow que pulsa suavemente para atraer la atención.
- [ ] **Badge animada**: La eyebrow tag tiene un borde con gradiente que rota (shimmer effect).
- [ ] **Generar imagen de fondo**: Crear con IA una imagen abstracta futurista (circuitos, data streams) de baja opacidad como fondo del hero si las partículas no son suficiente.

---

### FASE 3 — Secciones Interactivas de Contenido
**Prioridad: ALTA | Esfuerzo: Alto**

#### 3.1 Sección "Quiénes Somos" — Mejorada

- [ ] **Cards con glassmorphism**: Fondo semitransparente, borde sutil, blur.
- [ ] **Iconos SVG animados** para Misión (🎯 cohete) y Visión (🔭 telescopio/futuro).
- [ ] **Valores como chips flotantes**: Los valores no deben ser una lista plana sino chips con iconos que aparecen con stagger animation al hacer scroll.
- [ ] **Línea de tiempo visual** opcional: Timeline animada mostrando la evolución de AIMA.

#### 3.2 Sección Servicios — Experiencia de Agentes de IA

- [ ] **Tabs interactivos** o **Accordions** para cada vertical (A, B, C) en vez de mostrar todo de golpe.
- [ ] **Cards con iconos SVG únicos** por cada agente/servicio:
  - Agente Contable → icono de calculadora/gráfico
  - Agente Community Manager → icono de contenido/video
  - Agente Recepcionista → icono de calendario
  - Agente de Ventas → icono de WhatsApp/chat
  - Agente de Atención → icono de soporte/headset
  - Meta Ads → icono de target/ads
  - Sistemas RAG → icono de base de datos/cerebro
  - Growth Funnels → icono de embudo
  - Auditoría → icono de lupa/checklist
  - Riesgos y Ética → icono de escudo
- [ ] **Hover effect premium**: Al hacer hover en una card de servicio:
  - Borde con gradiente animado (rotating conic-gradient).
  - Glow del color de acento debajo.
  - Icono se anima (rotate, pulse o bounce).
  - Efecto de "lift" con sombra extendida.
- [ ] **Tooltip o modal expandido**: Click en un servicio abre un modal/drawer con más detalles, caso de uso y ejemplo real.

#### 3.3 NUEVA Sección — Demo Interactiva de IA Chat

- [ ] **Widget de chat simulado** embebido en la página: 
  - Simula una conversación con uno de los agentes AIMA.
  - El visitante puede elegir con qué agente "hablar" (Ventas, Atención, Recepcionista).
  - Respuestas pre-programadas que se muestran con efecto de typing.
  - Burbuja de chat con diseño tipo WhatsApp/iMessage.
  - **Propósito**: Demostrar visualmente cómo funcionan los agentes. No necesita backend real (mock).
- [ ] Diseño con glassmorphism, avatares para cada agente, indicador de "escribiendo...".

#### 3.4 NUEVA Sección — Cómo Trabajamos (Process Timeline)

- [ ] **Timeline vertical animada** con 4 pasos:
  1. 📋 Diagnóstico — Auditoría de tus procesos
  2. 🛠️ Configuración — Setup de agentes e integraciones
  3. 🚀 Lanzamiento — Activación del sistema autónomo
  4. 📊 Optimización — Mejora continua con datos reales
- [ ] Cada paso se revela al scroll con animación de fade-in + slide lateral.
- [ ] Línea vertical conectora con gradiente animado.
- [ ] Iconos animados en cada nodo del timeline.

#### 3.5 NUEVA Sección — Métricas / Impacto (Social Proof)

- [ ] **Números grandes animados** con count-up:
  - "+500 horas ahorradas/mes" (ejemplo)
  - "+40% incremento en conversiones" (ejemplo)
  - "95% autonomía alcanzada" (dato real de la arquitectura)
  - "+50 empresas transformadas" (ejemplo)
- [ ] Fondo con gradiente mesh sutil.
- [ ] Los números se animan solo cuando entran al viewport (Intersection Observer).

#### 3.6 NUEVA Sección — Testimonios / Casos de Éxito

- [ ] **Carousel de testimonios** con diseño premium:
  - Cards con foto (generar con IA), nombre, empresa, quote.
  - Autoplay con pausa al hover.
  - Indicadores de dots y flechas de navegación.
  - Efecto de parallax sutil en el fondo.
- [ ] Si no hay testimonios reales aún, crear 3 testimonios placeholder realistas para la demo.

#### 3.7 Sección Propuesta de Valor — Mejorada

- [ ] **Cards de pricing** con diseño premium:
  - Card "Setup Inicial" con checkmarks de features.
  - Card "Gestión Mensual" con badge "Más Popular" y borde glow.
  - Efecto de hover con elevación y glow.
- [ ] Botón CTA en cada card.
- [ ] Comparativa visual (qué incluye cada plan).

#### 3.8 Sección Contacto — Formulario Premium

- [ ] **Formulario con validación en tiempo real**: 
  - Bordes que cambian de color según estado (neutral → focus → error → success).
  - Labels que flotan al hacer focus (floating labels).
  - Mensajes de error inline animados.
- [ ] **Fondo con partículas o mesh gradient** sutil.
- [ ] **Integración**: Añadir atributo `action` apuntando a un servicio como Formspree/Formsubmit o Supabase para captura real de leads.
- [ ] **Feedback visual**: Animación de éxito (checkmark animado SVG) al enviar.

---

### FASE 4 — Motor de Animaciones e Interactividad (script.js)
**Prioridad: ALTA | Esfuerzo: Medio-Alto**

- [ ] **Scroll Reveal Animations**: Usar Intersection Observer API para animar elementos al entrar al viewport:
  - `fade-in-up`: elementos suben y aparecen.
  - `fade-in-left` / `fade-in-right`: entradas laterales.
  - `scale-in`: elementos crecen desde 0.8.
  - `stagger`: cards y listas aparecen en secuencia (delay incremental).
- [ ] **Count-up animado**: Función que anima números de 0 al valor final cuando entran al viewport.
- [ ] **Typewriter effect**: Función para animar texto letra por letra en el hero.
- [ ] **Rotating text**: Efecto que rota entre diferentes palabras/frases con transición.
- [ ] **Smooth parallax**: Elementos de fondo que se mueven a velocidad diferente al scroll.
- [ ] **Cursor personalizado** (opcional): Un cursor dot + circle que reacciona al hover sobre elementos interactivos.
- [ ] **Navbar scroll behavior**: 
  - Ocultar al scroll down, mostrar al scroll up.
  - Cambiar opacidad/blur basado en posición de scroll.
  - Highlight de la sección activa en la navegación.
- [ ] **Preloader**: Pantalla de carga con logo AIMA animado que desaparece al cargar la página.
- [ ] **Canvas de partículas**: Sistema de partículas interactivo para el fondo del hero:
  - Nodos flotantes conectados por líneas.
  - Reacción al movimiento del mouse.
  - Performance optimizada con requestAnimationFrame.

---

### FASE 5 — SEO, Performance y Accesibilidad
**Prioridad: MEDIA | Esfuerzo: Bajo**

- [ ] **Meta tags completos**: Open Graph, Twitter Cards, favicon, apple-touch-icon.
- [ ] **Structured Data (JSON-LD)**: Schema.org para `Organization` y `Service`.
- [ ] **Lazy loading** de imágenes y elementos pesados.
- [ ] **Prefers-reduced-motion**: Respetar preferencia de sistema para desactivar animaciones.
- [ ] **ARIA labels** en elementos interactivos.
- [ ] **Favicon y manifest.json** para PWA básica.
- [ ] **Critical CSS** inlined en el `<head>` para LCP rápido.

---

### FASE 6 — Extras de Impacto (Nice-to-have)
**Prioridad: BAJA | Esfuerzo: Variable**

- [ ] **Botón flotante de WhatsApp**: Link directo a WhatsApp Business con mensaje pre-escrito.
- [ ] **Easter egg**: Comando Konami u otro secreto que activa un efecto visual especial.
- [ ] **Efecto de sonido sutil** al hacer click en CTAs (opcional, deshabilitado por defecto).
- [ ] **Modo claro/oscuro toggle**: Aunque el default es dark, permitir switch con animación de transición.

---

## 🎨 Referencia Visual del Diseño

### Paleta Definitiva
```
Fondo Principal:     #0a0a1a  (casi negro azulado)
Fondo Cards:         #111827  (gris oscuro)
Fondo Hover:         #1f2937  (gris medio)
Violeta Primario:    #7c3aed  (CTA, títulos, accent principal)
Violeta Glow:        #a78bfa  (sombras, glows, estados hover)
Cyan Accent:         #06d6a0  (highlights secundarios, badges, éxito)
Cyan Eléctrico:      #00d4ff  (detalles, enlaces, iconos select)
Texto Principal:     #f1f5f9  (blanco suave)
Texto Secundario:    #94a3b8  (gris claro)
Glass Background:    rgba(255,255,255,0.05)
Glass Border:        rgba(255,255,255,0.1)
```

### Tipografía
```
Títulos:   'Space Grotesk', sans-serif  (peso: 700, 800)
Cuerpo:    'Inter', sans-serif          (peso: 400, 500, 600)
Mono/Code: 'JetBrains Mono', monospace  (para badges y labels técnicos)
```

### Efectos Clave
- **Glassmorphism**: `background: rgba(255,255,255,0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1);`
- **Glow Buttons**: `box-shadow: 0 0 30px rgba(124,58,237,0.4), 0 0 60px rgba(124,58,237,0.2);`
- **Animated Border**: `background: conic-gradient(from var(--angle), transparent 50%, #7c3aed); @property --angle { ... } animation: rotate-border 4s linear infinite;`
- **Mesh Gradient BG**: Múltiples `radial-gradient` con colores de acento a baja opacidad.

---

## ✅ Checklist de Ejecución para el Agente

> **Instrucciones para el agente que ejecute este plan:**
> 1. Trabaja en orden de fases (1 → 6). Las fases 1 y 2 son **bloqueantes** — sin ellas nada más tiene sentido.
> 2. **Mantén el stack vanilla** (HTML + CSS + JS puros). No añadas React, Vue, Tailwind ni ningún framework.
> 3. Puedes usar Google Fonts vía `<link>` CDN.
> 4. Genera las imágenes necesarias con la herramienta `generate_image`.
> 5. Cada SVG icon debe ser inline en el HTML o en un sprite para evitar requests extra.
> 6. **Testea en el navegador** después de cada fase para verificar que todo funciona.
> 7. Mantén el CSS organizado con comentarios de sección (`/* ---------- Section ---------- */`).
> 8. El JS debe usar `IntersectionObserver` (NO scroll listeners directos para animaciones).
> 9. **Responsive obligatorio**: Mobile-first, breakpoints en 640px, 900px, 1200px.
> 10. Conserva toda la información y textos actuales — solo se mejora el diseño y la interactividad.

### Orden de archivos a modificar:
1. `web/styles.css` — Rediseño completo del sistema visual
2. `web/index.html` — Reestructurar con nuevas secciones y markup
3. `web/script.js` — Motor de animaciones e interactividad completo
4. Crear `web/assets/` — SVG icons y recursos generados

---

## 📊 Métricas de Éxito

| Métrica | Actual | Objetivo |
|---------|--------|----------|
| Tiempo en página | ~15 seg (estimado) | >2 minutos |
| Scroll depth | 40% (estimado) | >85% |
| Interacciones por sesión | 1-2 (click CTA) | 5+ (chat, tabs, carousels) |
| Impression visual | "Una landing más" | "WOW, esto es una agencia de IA" |
| Lighthouse Performance | N/A | >90 |
| Lighthouse Accessibility | N/A | >90 |

---

> **Fecha de creación:** 2026-08-10
> **Versión:** 1.0
> **Autor:** Plan generado por análisis del proyecto AIMA existente

---

## ✅ Estado de Ejecución (2026-08-10)

| Fase | Estado | Notas |
|------|--------|-------|
| 1 — Fundación Visual y Diseño Premium | ✅ COMPLETADA | Dark-first, paleta nueva, Space Grotesk/Inter, glassmorphism, glow, bordes conic-gradient animados |
| 2 — Hero Inmersiva | ✅ COMPLETADA | Canvas de partículas interactivo, typewriter, palabras rotativas, count-up, badge shimmer, orbs con parallax |
| 3 — Secciones Interactivas | ✅ COMPLETADA | Tabs A/B/C, cards con hover premium y modales, chat demo con 3 agentes y typing, timeline 4 pasos, métricas count-up, carousel de testimonios, pricing, formulario con floating labels y validación |
| 4 — Motor de Animaciones | ✅ COMPLETADA | IntersectionObserver reveal + stagger, count-up, typewriter, parallax, navbar hide/show + sección activa, preloader, partículas canvas |
| 5 — SEO / Performance / Accesibilidad | ✅ COMPLETADA | OG + Twitter cards, JSON-LD Organization/Service, favicon SVG inline, prefers-reduced-motion, ARIA labels, lazy canvas init |
| 6 — Extras de Impacto | ✅ COMPLETADA | Botón WhatsApp flotante con pulse-ring, easter egg Konami (confetti), cursor personalizado. Pendiente: toggle claro/oscuro (descartado — diseño dark-first) |

**Pendiente (Fase 5 parcial):** conectar formulario a Formspree/Formsubmit añadiendo `data-endpoint="https://formsubmit.co/ajax/tu-email"` al `<form>` en `index.html`.
