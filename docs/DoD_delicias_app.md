# ✅ Definition of Done (DoD) — Delicias‑App

**Proyecto:** Delicias‑App  
**Asignatura:** Programación de Aplicaciones Móviles — Experiencia 1 (Framework híbrido)  
**Versión:** DoD v0.1

---

## Objetivo
Documento que define los criterios mínimos que deben cumplirse para considerar la actividad de primera actividad sumativa como completada y entregable. Está alineado a la rúbrica del docente y a la implementación actual de la aplicación (Ionic + Angular, sin backend).

---

## Páginas requeridas (estado actual)
Se validará que las siguientes páginas existan y funcionen correctamente:

1. **Inicio** (`/`) — tarjeta de acceso a Menú, navegación a Carrito/Estado.  
2. **Menú** (`/menu`) — tarjetas que llevan a categorías (Almuerzos / Postres y Bebidas).  
3. **Almuerzos** (`/almuerzos`) — listado de platos, botón para agregar al carrito.  
4. **Postres y Bebidas** (`/postres-bebidas`) — listado de postres y bebidas, agregar al carrito.  
5. **Carrito** (`/carrito`) — mostrar productos añadidos, modificar cantidades, botón *Proceder al pago*.  
6. **Pago** (`/pago`) — resumen del pedido, formulario mínimo (nombre, dirección, método), confirmar pago (simulado).  
7. **Estado** (`/estado`) — pantalla de confirmación/seguimiento del pedido.

> Estado actual: **7 páginas presentes y navegables**. (No hay autenticación ni backend).

---

## Criterios Mínimos de Aceptación (DoD checklist)

Cada ítem debe marcarse **OK** para considerar la entrega completa.

### Funcionalidad
- [ ] La app arranca ( `ionic serve` ) sin errores críticos en consola.
- [ ] Navegación: todas las rutas listadas funcionan y no devuelven error 404.
- [ ] Agregar al carrito: botón en cada producto añade el producto a `localStorage` con estructura `delicias_cart`.
- [ ] Carrito: muestra items agrupados por cantidad, permite `-1`, `Eliminar` y `Vaciar carrito`.
- [ ] Proceder al pago: botón en Carrito navega a `/pago`.
- [ ] Pago: validar campos mínimos (nombre y dirección); al confirmar limpia `delicias_cart` y navega a `/estado`.
- [ ] Estado: muestra confirmación visual del pedido (estático o simulado).

### Calidad de interfaz y usabilidad
- [ ] Uso consistente de componentes Ionic (ion-header, ion-toolbar, ion-card, ion-list, ion-button).
- [ ] Diseño visual coherente (paleta verde/amarillo, tipografía legible, espaciado).
- [ ] UI responsive: se ve correctamente en desktop (simulador) y tamaño móvil (emulación).
- [ ] Mensajes de feedback: Toasts o alerts para acciones clave (agregar, vaciar, confirmar).

### Persistencia y datos
- [ ] Carrito guardado en `localStorage` con clave `delicias_cart`.
- [ ] Formato de almacenamiento: array plano de productos serializado en JSON.
- [ ] Al recargar la página, el carrito mantiene su contenido (si no se confirmó pago).

### Build y empaquetado
- [ ] Instrucciones de ejecución claras en `README.md`.
- [ ] Proyecto comprimible en ZIP para entrega, **excluir** `node_modules` y `e2e`.
- [ ] La versión entregada compila sin errores (npm install → ionic serve).

### Código y organización
- [ ] Uso de **Standalone Components** por página (sin módulos globales innecesarios).
- [ ] Rutas centralizadas en `src/app/app.routes.ts`.
- [ ] Archivos con nombres coherentes y rutas relativas correctas (p.ej. `./pago/pago.page`).
- [ ] No dejar imports no usados (console warnings mínimos).

### Accesibilidad y buenas prácticas
- [ ] Textos con contraste aceptable (titulares vs fondo).
- [ ] Inputs con `label`/`ion-label` y placeholders mínimos.
- [ ] Botones con `aria` implícito por Ionic (se revisa visualmente).

---

## Evidencia requerida para la entrega (según rúbrica)
La evaluación debe incluir evidencia comprobable. Se aceptan:

1. **Video demostrativo** (máx. 5 min) subido al repositorio o a un enlace público (YouTube/Drive). El video debe:
   - Mostrar el flujo completo: Inicio → Menú → Añadir productos → Carrito → Pago → Estado.
   - Enseñar la consola brevemente para confirmar que no hay errores críticos.
   - Indicar la ruta del repositorio y la rama entregada.

2. **Repositorio Git** (GitHub) con:
   - Código fuente actualizado en la rama principal (`main` / `master`) o la rama indicada por el docente.
   - `README.md` actualizado (incluye pasos de instalación y ejecución).
   - Tag o release opcional con la versión entregada (p.ej. `v1.0-entrega`).

> En tu caso: **evidencia = video + repo** (confirmado).

---

## Criterios de evaluación derivados de la rúbrica (mapeo)
- **IL1 (Interfaz y animación):** Interfaz coherente (ion-cards, animación leve en feedback).  
- **IL2 (Navegación):** Enrutamiento correcto y navegación entre pages.  
- **IL3 (Usabilidad):** Carrito y pago funcionales; persistencia y feedback.

---

## Checklist final para entregar (Resumen rápido)
- [ ] `ionic serve` corre sin errores.
- [ ] `README.md` actualizado (incluye instrucciones y flujo).
- [ ] `delicias_cart` funciona (prueba en la app).
- [ ] Video demostrativo subido y link en README.
- [ ] Repo actualizado y tag de entrega.
- [ ] Comprimir proyecto en ZIP excluyendo `node_modules` y `e2e`.

---

## Anexos técnicos (fragmentos útiles)

**Guardar carrito (ejemplo)**
```ts
localStorage.setItem('delicias_cart', JSON.stringify(cart));
```

**Cargar carrito (ejemplo, agrupar cantidades)**
```ts
const raw = localStorage.getItem('delicias_cart');
const arr = raw ? JSON.parse(raw) : [];
// agrupar por id ...
```

**Ruta de ejemplo en `app.routes.ts`**
```ts
{ path: 'pago', loadComponent: () => import('./pago/pago.page').then(m => m.PagoPage) }
```

