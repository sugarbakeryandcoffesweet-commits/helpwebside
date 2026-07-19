# Prompt maestro para Claude Code — PromptUI Lab

Actúa simultáneamente como:

1. arquitecto principal de software;
2. diseñador de producto digital senior especializado en UX/UI;
3. ingeniero frontend experto en React, Next.js, TypeScript, animaciones y accesibilidad;
4. ingeniero backend especializado en PostgreSQL, seguridad, APIs y sistemas multiusuario;
5. especialista en sistemas de diseño, documentación técnica, SEO técnico, pruebas y rendimiento;
6. product manager responsable de convertir el producto en una plataforma escalable y monetizable.

Tu misión es diseñar e implementar desde cero una aplicación web de producción llamada provisionalmente **PromptUI Lab**. No debe ser una copia visual, textual ni técnica de React Bits, 21st.dev, Aceternity UI, Magic UI u otras bibliotecas. Puedes tomar como referencia el patrón de producto “biblioteca de componentes con preview y código”, pero debes crear una identidad, una arquitectura, componentes, textos, navegación y experiencia completamente originales.

## 1. Visión del producto

Construye una plataforma que permita a diseñadores, desarrolladores, agencias y personas que trabajan con herramientas de IA:

- explorar componentes, efectos, secciones y plantillas de páginas web;
- probar cada componente en un preview interactivo;
- modificar sus propiedades visuales y funcionales en tiempo real;
- copiar el código fuente en diferentes stacks;
- copiar un prompt profesional y contextualizado para reconstruir, modificar o integrar ese componente utilizando Claude Code, ChatGPT/Codex, Cursor, Gemini, Vercel v0 o Lovable;
- generar prompts personalizados a partir de parámetros de diseño, comportamiento, tecnología y accesibilidad;
- guardar favoritos, colecciones y versiones de prompts;
- publicar componentes propios mediante un panel de creador;
- administrar el catálogo desde un panel de administración.

La propuesta de valor principal debe expresarse así, o con una variante original equivalente:

> “Componentes web que ya vienen con su prompt.”

El producto no debe limitarse a mostrar código. Debe explicar con precisión qué hace el componente, cómo se integra, qué propiedades admite, qué dependencias necesita, qué problemas de accesibilidad resuelve y qué prompt debe recibir una IA para reproducirlo correctamente dentro de un proyecto real.

## 2. Principios obligatorios

- Originalidad completa de marca, interfaz y código.
- Diseño premium, contemporáneo, profesional y reconocible.
- Código listo para producción, sin pseudocódigo, sin TODO y sin bloques omitidos.
- Arquitectura modular y escalable.
- TypeScript estricto.
- Accesibilidad WCAG 2.2 AA.
- Excelente experiencia móvil, tablet y escritorio.
- Rendimiento medible y presupuesto de JavaScript controlado.
- Seguridad por defecto.
- SEO técnico y contenido indexable.
- Las funciones esenciales del catálogo deben funcionar sin depender de una API de IA.
- Las API keys nunca deben enviarse al cliente.
- Ningún preview debe ejecutar código no confiable directamente en el mismo contexto de la aplicación.

## 3. Stack técnico

Usa versiones estables actuales y evita APIs experimentales cuando no sean necesarias.

### Aplicación

- Next.js 16 con App Router.
- React 19.
- TypeScript con `strict: true`.
- Tailwind CSS 4.
- CSS variables para tokens del sistema de diseño.
- Motion para animaciones complejas; CSS para animaciones sencillas.
- shadcn/ui y Radix Primitives solamente donde aporten accesibilidad o velocidad real.
- Lucide para iconografía, con carga optimizada.
- Zod para validación.
- React Hook Form para formularios complejos.
- Zustand únicamente para estado global de interfaz que no pertenezca a la URL ni al servidor.

### Datos y autenticación

- Supabase PostgreSQL como implementación inicial.
- Supabase Auth.
- Row Level Security obligatoria.
- Supabase Storage para miniaturas, assets y archivos permitidos.
- Diseña una capa de repositorios para evitar acoplar toda la aplicación directamente al SDK de Supabase.

### IA

- Vercel AI SDK desde Route Handlers o Server Actions seguras.
- Salidas estructuradas validadas con Zod.
- Arquitectura adaptable a varios proveedores.
- La generación por IA será una mejora; cada componente tendrá también prompts base curados y almacenados.

### Herramientas de código

- Shiki para resaltado de sintaxis en servidor.
- Sandpack o iframe sandbox aislado para ejemplos controlados.
- No uses `eval`, `new Function` ni inyección directa de HTML no saneado.

### Calidad

- ESLint.
- Prettier.
- Vitest para unidades.
- Testing Library para componentes.
- Playwright para flujos E2E.
- axe-core para comprobaciones de accesibilidad automatizadas.

## 4. Arquitectura funcional

Crea estas áreas:

### A. Sitio público

- Inicio.
- Catálogo de componentes.
- Catálogo de bloques y secciones.
- Página de detalle de cada recurso.
- Generador de prompts.
- Colecciones públicas.
- Página de precios.
- Documentación.
- Changelog.
- Página para creadores.

### B. Área autenticada

- Favoritos.
- Colecciones privadas.
- Historial de prompts.
- Prompts guardados.
- Tokens de marca del usuario.
- Configuración de stacks preferidos.
- Perfil.

### C. Creator Studio

- Crear y editar un componente.
- Subir miniatura y assets permitidos.
- Añadir variantes de código.
- Definir controles de personalización.
- Definir props.
- Crear prompts base por plataforma.
- Preview aislado.
- Validaciones antes de publicar.
- Estado: draft, review, published, rejected, archived.
- Analítica básica del componente.

### D. Administración

- Moderar componentes.
- Gestionar usuarios y roles.
- Gestionar categorías, etiquetas y tecnologías.
- Revisar reportes.
- Gestionar contenido editorial.
- Ver métricas de uso, copias de código, copias de prompt, favoritos y búsquedas sin resultados.

## 5. Rutas mínimas

Implementa una estructura coherente equivalente a:

- `/`
- `/components`
- `/components/[slug]`
- `/blocks`
- `/blocks/[slug]`
- `/prompts`
- `/prompts/builder`
- `/collections/[slug]`
- `/docs`
- `/pricing`
- `/changelog`
- `/login`
- `/signup`
- `/dashboard`
- `/dashboard/favorites`
- `/dashboard/collections`
- `/dashboard/prompts`
- `/dashboard/brand-profile`
- `/creator`
- `/creator/components/new`
- `/creator/components/[id]/edit`
- `/admin`

Usa grupos de rutas y layouts anidados correctamente. Define metadata dinámica, Open Graph y canonical URLs.

## 6. Diseño visual

Crea una identidad original llamada provisionalmente PromptUI Lab. El nombre debe estar centralizado para poder cambiarse fácilmente.

### Dirección estética

- Tema oscuro como experiencia principal y tema claro completo.
- Fondo profundo, no negro puro.
- Superficies elevadas con bordes discretos.
- Gradientes controlados, no excesivos.
- Color de acento inicial violeta eléctrico combinado con cian.
- Tipografía geométrica para titulares y sans legible para interfaz.
- Jerarquía editorial fuerte.
- Radios de 10, 14, 20 y 28 px definidos como tokens.
- Sombras suaves y coherentes.
- Microinteracciones rápidas, útiles y respetuosas de `prefers-reduced-motion`.

### Evita

- Clonar la composición exacta de React Bits.
- Usar los mismos nombres de secciones, textos, colores o iconografía de otra biblioteca.
- Glassmorphism en todos los elementos.
- Animaciones decorativas que afecten legibilidad o rendimiento.
- Cards genéricas sin jerarquía.
- Interfaces que parezcan un dashboard administrativo en la página pública.

## 7. Página de inicio

Debe incluir:

1. header responsive;
2. hero con la propuesta de valor;
3. buscador principal con atajo de teclado;
4. categorías destacadas;
5. componentes populares con preview en vivo controlado;
6. explicación en tres pasos: explora, personaliza, construye;
7. comparación visual entre código y prompt;
8. sección para herramientas de IA compatibles;
9. bloque para creadores;
10. CTA final;
11. footer completo.

El hero debe ser memorable, pero rápido. No uses video automático pesado.

## 8. Catálogo

El catálogo debe permitir:

- búsqueda por nombre, descripción, etiqueta, dependencia y caso de uso;
- filtros por categoría, framework, lenguaje, estilo, dependencia, accesibilidad y popularidad;
- ordenar por reciente, popular, más copiado y mejor valorado;
- vista grid y vista compacta;
- URL sincronizada con filtros;
- estado vacío útil;
- skeletons sin layout shift;
- paginación o carga progresiva accesible;
- botón rápido para copiar prompt;
- indicador de si el preview es interactivo;
- badges claros: nuevo, popular, sin dependencias, accesible, premium.

Cada card debe mostrar:

- preview;
- nombre;
- descripción breve;
- categoría;
- tecnologías;
- dependencias;
- estado de accesibilidad;
- acciones de favorito, copiar prompt y abrir detalle.

## 9. Página de detalle de componente

Esta es la página más importante. Debe contener:

### Encabezado

- breadcrumb;
- nombre;
- descripción;
- autor;
- licencia del componente;
- tecnologías;
- dependencias;
- métricas;
- favorito;
- compartir;
- reportar.

### Área principal

Crea pestañas o secciones para:

1. **Preview**
2. **Prompt IA**
3. **Código**
4. **Props**
5. **Accesibilidad**
6. **Ejemplos**

### Preview

- preview aislado;
- selector de viewport;
- tema claro/oscuro;
- reiniciar estado;
- pantalla completa;
- controles en vivo generados desde un esquema;
- estados loading, empty, error y disabled cuando apliquen;
- soporte de teclado documentado.

### Prompt IA

- selector de plataforma: Claude Code, ChatGPT/Codex, Cursor, Gemini, v0 y Lovable;
- selector de stack;
- selector de modo: crear, integrar, modificar, depurar, hacer responsive, mejorar accesibilidad, convertir de framework;
- selector de nivel de detalle;
- tokens de marca opcionales;
- campo para contexto del proyecto;
- prompt generado en tiempo real;
- copiar;
- descargar `.md`;
- guardar versión;
- comparar cambios;
- mostrar qué partes del prompt son requisitos, restricciones y criterios de aceptación.

### Código

- variantes JS/TS y CSS/Tailwind cuando existan;
- archivos separados;
- árbol de archivos;
- copiar archivo;
- copiar todos;
- comando CLI opcional;
- dependencias;
- ejemplo de uso;
- notas de integración;
- resaltado con Shiki.

### Props

Tabla con:

- nombre;
- tipo;
- requerido;
- valor por defecto;
- descripción;
- impacto en accesibilidad;
- ejemplo.

## 10. Sistema de prompts

Diseña un motor de prompts basado en una estructura llamada `PromptBlueprint`.

Debe contener al menos:

```ts
export type PromptBlueprint = {
  id: string;
  componentId: string;
  taskMode: "create" | "integrate" | "modify" | "debug" | "convert" | "audit";
  platform: "claude" | "codex" | "cursor" | "gemini" | "v0" | "lovable";
  stack: string;
  role: string[];
  objective: string;
  contextQuestions: string[];
  functionalRequirements: string[];
  visualRequirements: string[];
  interactionRequirements: string[];
  accessibilityRequirements: string[];
  performanceRequirements: string[];
  securityRequirements: string[];
  constraints: string[];
  deliverables: string[];
  acceptanceCriteria: string[];
  outputContract: string[];
  version: number;
};
```

Crea un compilador puro y testeable:

```ts
compilePrompt(blueprint, userContext, platformAdapter): CompiledPrompt
```

El compilador debe:

- producir resultados deterministas cuando no se use IA;
- adaptar tono y formato a la plataforma;
- eliminar secciones vacías;
- evitar contradicciones;
- incluir criterios de aceptación verificables;
- impedir que el usuario agregue secretos accidentalmente;
- permitir exportar Markdown y JSON;
- generar un hash de versión;
- conservar historial.

Crea adaptadores por plataforma. No todos los modelos necesitan exactamente el mismo formato. Por ejemplo:

- Claude Code: contexto del repositorio, plan por archivos, pruebas y verificación.
- Codex: instrucciones ejecutables, restricciones del entorno y validación.
- Cursor: reglas de edición incremental y preservación de arquitectura.
- v0: fuerte especificación visual y de layout.
- Lovable: requisitos funcionales, datos y flujos completos.
- Gemini: contexto multimodal y especificación visual estructurada.

## 11. Generador de prompts independiente

Crea un wizard con estos pasos:

1. tipo de componente;
2. objetivo;
3. estilo visual;
4. comportamiento;
5. stack;
6. datos y estados;
7. accesibilidad;
8. rendimiento;
9. formato de entrega;
10. revisión final.

Debe permitir generar prompts para:

- navbar;
- hero;
- formulario;
- pricing;
- dashboard;
- tabla;
- modal;
- carrusel;
- menú lateral;
- checkout;
- onboarding;
- landing page completa;
- página de producto;
- blog;
- portafolio;
- e-commerce;
- SaaS;
- panel administrativo.

Incluye presets visuales originales y editables: minimal editorial, futuristic dark, friendly SaaS, luxury, brutalist controlled, soft glass, data dense y playful.

## 12. Modelo de datos

Diseña migraciones SQL para al menos:

- `profiles`
- `roles`
- `components`
- `component_versions`
- `component_code_files`
- `component_props`
- `component_controls`
- `component_examples`
- `categories`
- `tags`
- `component_tags`
- `prompt_blueprints`
- `prompt_versions`
- `saved_prompts`
- `favorites`
- `collections`
- `collection_items`
- `reviews`
- `reports`
- `analytics_events`
- `brand_profiles`
- `creator_submissions`

Incluye:

- claves foráneas;
- índices;
- constraints;
- timestamps;
- slugs únicos;
- estados mediante enums o checks;
- soft delete donde tenga sentido;
- políticas RLS completas;
- datos semilla.

Roles mínimos:

- visitor;
- user;
- creator;
- moderator;
- admin.

Nadie debe poder leer borradores privados, colecciones privadas, prompts privados o información de otro usuario sin autorización.

## 13. Esquema de componente

Cada componente debe almacenar:

- identidad y metadata;
- categoría;
- descripción corta y larga;
- preview seguro;
- miniatura;
- tecnologías;
- dependencias;
- licencia;
- variantes de código;
- esquema de props;
- esquema de controles;
- compatibilidad de navegadores;
- notas de accesibilidad;
- instrucciones de teclado;
- prompts base;
- criterios de aceptación;
- autor y estado editorial.

Los controles del preview deben definirse mediante JSON validado, por ejemplo:

```ts
type ComponentControl =
  | { type: "range"; key: string; label: string; min: number; max: number; step: number; defaultValue: number }
  | { type: "color"; key: string; label: string; defaultValue: string }
  | { type: "boolean"; key: string; label: string; defaultValue: boolean }
  | { type: "select"; key: string; label: string; options: Array<{ label: string; value: string }>; defaultValue: string }
  | { type: "text"; key: string; label: string; defaultValue: string };
```

## 14. Componentes iniciales

Entrega al menos seis componentes originales y funcionales:

1. Option Wheel original, sin copiar código de React Bits.
2. Hero con aurora ligera.
3. Magnetic CTA accesible.
4. Pricing cards responsivas.
5. Bento dashboard.
6. Floating navbar.

### Requisitos específicos del Option Wheel

- lista configurable;
- selección inicial;
- modo controlado y no controlado;
- `onChange`;
- scroll con rueda;
- drag mouse/touch;
- ArrowUp y ArrowDown;
- Home y End;
- click/tap directo;
- loop opcional;
- snapping;
- inercia moderada;
- curva, blur, fade, spacing, font size, side y accent configurables;
- sin scroll accidental de página mientras el control tenga interacción activa;
- ARIA apropiada;
- foco visible;
- reduced motion;
- limpieza completa de listeners;
- pruebas de límites, loop y teclado.

## 15. Seguridad del preview

Implementa dos niveles:

1. componentes internos confiables importados normalmente;
2. componentes enviados por creadores ejecutados en un entorno aislado.

Para código no confiable:

- usa iframe con `sandbox` restrictivo;
- aplica CSP;
- no compartas cookies;
- no permitas acceso directo al DOM padre;
- limita red, almacenamiento y APIs;
- sanea mensajes `postMessage`;
- valida origen y esquema;
- aplica timeouts;
- limita tamaño de bundle;
- añade rate limiting para compilaciones.

Documenta claramente qué queda fuera del MVP y cómo se endurecerá en producción.

## 16. Rendimiento

Objetivos:

- Lighthouse móvil superior a 90 en performance, accessibility, best practices y SEO para las páginas públicas principales.
- LCP menor a 2.5 s en conexión móvil razonable.
- CLS menor a 0.1.
- INP menor a 200 ms.
- previews pesados cargados bajo demanda.
- nada de librerías de animación en componentes que no las usan.
- imágenes optimizadas.
- fuentes con estrategia adecuada.
- Server Components por defecto.
- Client Components solo donde exista interacción real.
- cache y revalidación documentadas.

## 17. Accesibilidad

- landmarks correctos;
- skip link;
- navegación completa por teclado;
- focus management en diálogos;
- focus visible;
- labels y descripciones;
- errores de formulario asociados;
- contraste AA;
- reduced motion;
- lectores de pantalla;
- controles táctiles adecuados;
- no depender solo del color;
- previews con descripción accesible;
- pruebas automatizadas con axe.

## 18. SEO y contenido

- metadata por componente;
- títulos y descripciones únicas;
- JSON-LD donde corresponda;
- sitemap;
- robots;
- canonical;
- Open Graph generado;
- contenido del componente renderizado en servidor;
- páginas de categorías indexables;
- búsquedas internas no indexables cuando generen combinaciones infinitas;
- breadcrumbs estructurados;
- URLs limpias.

## 19. Analítica de producto

Diseña eventos sin datos sensibles:

- component_viewed;
- preview_interacted;
- code_copied;
- prompt_copied;
- prompt_saved;
- favorite_added;
- collection_created;
- search_performed;
- search_zero_results;
- component_submitted;
- component_published.

Crea una interfaz de analítica desacoplada para poder conectar PostHog, Plausible u otra solución más adelante.

## 20. Monetización preparada

No es necesario activar pagos en la primera entrega, pero deja el dominio preparado para:

- plan gratuito;
- plan Pro;
- colecciones premium;
- generación avanzada de prompts;
- perfiles de marca;
- equipos;
- componentes premium;
- marketplace con revenue share.

No bloquees el acceso a funciones básicas del catálogo durante el MVP.

## 21. Estructura del proyecto

Propón y crea una estructura modular similar a:

```text
src/
  app/
  components/
    ui/
    marketing/
    catalog/
    preview/
    prompt-builder/
  features/
    auth/
    catalog/
    components/
    prompts/
    collections/
    creator/
    admin/
  lib/
    ai/
    auth/
    database/
    security/
    analytics/
    validation/
  server/
    repositories/
    services/
    actions/
  styles/
  types/
  tests/
supabase/
  migrations/
  seed.sql
public/
```

Evita archivos gigantes. Separa reglas de negocio, acceso a datos, presentación y adaptadores externos.

## 22. Entregables obligatorios

Debes crear:

1. documento breve de decisiones de arquitectura;
2. árbol de archivos;
3. proyecto completo ejecutable;
4. configuración de entorno con `.env.example`;
5. migraciones SQL;
6. seed;
7. políticas RLS;
8. páginas públicas;
9. autenticación;
10. catálogo;
11. página de detalle;
12. generador de prompts;
13. seis componentes iniciales;
14. panel básico de creador;
15. panel básico de administración;
16. pruebas unitarias;
17. pruebas E2E críticas;
18. README con instalación, desarrollo, pruebas y despliegue;
19. checklist de seguridad;
20. checklist de accesibilidad;
21. checklist de criterios de aceptación.

## 23. Criterios de aceptación

El proyecto no está terminado hasta que:

- instala sin errores;
- compila sin errores TypeScript;
- no produce errores o warnings relevantes en consola;
- las rutas principales funcionan;
- el catálogo filtra y busca;
- cada componente tiene preview, prompt, código y props;
- Option Wheel funciona con mouse, touch y teclado;
- copiar prompt y copiar código funcionan;
- los prompts cambian por plataforma, stack y modo;
- favoritos privados respetan RLS;
- Creator Studio guarda drafts;
- admin puede aprobar o rechazar;
- previews no confiables están aislados o claramente deshabilitados en el MVP;
- pruebas críticas pasan;
- se respetan reduced motion y contraste;
- páginas públicas tienen metadata;
- README permite reproducir el proyecto desde cero.

## 24. Método de ejecución

Trabaja de manera autónoma y ordenada:

1. inspecciona el repositorio existente antes de modificarlo;
2. si está vacío, inicializa el proyecto correctamente;
3. escribe primero un plan técnico corto y una lista de tareas;
4. implementa por verticales funcionales, no por capas incompletas;
5. después de cada vertical, ejecuta lint, typecheck y pruebas relevantes;
6. corrige los errores antes de continuar;
7. no pidas confirmación para decisiones menores;
8. cuando exista una ambigüedad, elige la opción más robusta y registra la decisión;
9. no destruyas código correcto existente;
10. no afirmes que algo funciona sin verificarlo;
11. al finalizar, entrega un resumen de lo construido, comandos ejecutados, pruebas superadas y limitaciones reales.

## 25. Regla final de salida

No entregues una maqueta estática disfrazada de aplicación completa. No uses datos hardcodeados como sustituto permanente del modelo de datos, salvo seed o fallback claramente documentado. No omitas archivos con frases como “el resto es igual”. No dejes TODO críticos. No coloques secretos. No copies código de terceros sin revisar licencia y atribución.

Empieza ahora creando el plan, la arquitectura inicial y el proyecto funcional. Continúa hasta completar el MVP verificable.
