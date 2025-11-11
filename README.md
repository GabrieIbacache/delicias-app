# 🍲 **Delicias-App**

**Aplicación móvil híbrida desarrollada con Ionic + Angular (Standalone
Components)**\
Proyecto académico --- *Programación de Aplicaciones Móviles*

------------------------------------------------------------------------

##  **Descripción**

Delicias-App es una aplicación móvil híbrida que simula un servicio de
venta de comida casera.\
Permite visualizar menús, agregar productos al carrito, confirmar pago y
ver el estado del pedido.

🔹 **No usa backend**, todo se maneja en **LocalStorage**\
🔹 **No posee login real** (la vista de inicio es solo UI)\
🔹 **No usa base de datos ni API externa**\
🔹 **Navegación SPA y componentes Ionic**\
🔹 **Animación leve en tarjetas y feedback UI**\
🔹 **Diseño basado en colores verdes/amarillo cálido**

------------------------------------------------------------------------

##  **Requerimientos cumplidos (según profesor)**

  ------------------------------------------------------------------------
  Requisito de la                ¿Cumplido?            Detalle
  actividad                                            
  ------------------- -------------------------------- -------------------
  Aplicación híbrida                 ✅                Proyecto
  en Ionic + Angular                                   standalone, sin
                                                       NgModules

  Componentes UI                     ✅                Botones, cards,
  Ionic                                                listas, toolbar,
                                                       toast, navegación

  Animación UI                       ✅                Feedback visual en
                                                       interacción
                                                       (cards/botones)

  Navegación                         ✅                Rutas SPA en
  funcional entre                                      `app.routes.ts`
  páginas                                              

  Datos persistidos                  ✅                Carrito guardado
  sin backend                                          con LocalStorage

  Diseño usable y                    ✅                UI clara, paleta
  coherente                                            consistente,
                                                       responsive

  Exportable a ZIP                   ✅                Proyecto listo para
  sin node_modules                                     empaquetar

  5+ páginas                         ✅                Inicio, Menú,
  funcionales                                          Almuerzos,
                                                       Postres/Bebidas,
                                                       Carrito, Pago,
                                                       Estado
  ------------------------------------------------------------------------

------------------------------------------------------------------------

##  **Flujo de la App**

    Inicio → Menú → (Almuerzos | Postres y Bebidas)
         ↓                     ↓
      Selección         Selección producto
         ↓                     ↓
       Carrito  ←  Guardado en LocalStorage
         ↓
      Pago (vista UI, no procesa pagos reales)
         ↓
      Estado del pedido (confirmación visual)

------------------------------------------------------------------------

##  **Persistencia de datos**

Se utiliza `LocalStorage` para almacenar el carrito:

``` ts
localStorage.setItem('delicias_cart', JSON.stringify(cart));
const cart = JSON.parse(localStorage.getItem('delicias_cart') || '[]');
```

------------------------------------------------------------------------

##  **Rutas disponibles**

  Ruta                 Componente
  -------------------- --------------------------------
  `/`                  Inicio
  `/menu`              Menú principal
  `/almuerzos`         Catálogo de platos
  `/postres-bebidas`   Catálogo postres y bebestibles
  `/carrito`           Productos seleccionados
  `/pago`              Resumen de pago (UI)
  `/estado`            Confirmación del pedido

``` ts
export const routes: Routes = [
  { path: '', loadComponent: () => import('./inicio/inicio.page').then(m => m.InicioPage) },
  { path: 'menu', loadComponent: () => import('./menu/menu.page').then(m => m.MenuPage) },
  { path: 'almuerzos', loadComponent: () => import('./almuerzos/almuerzos.page').then(m => m.AlmuerzosPage) },
  { path: 'postres-bebidas', loadComponent: () => import('./postres-bebidas/postres-bebidas.page').then(m => m.PostresBebidasPage) },
  { path: 'carrito', loadComponent: () => import('./carrito/carrito.page').then(m => m.CarritoPage) },
  { path: 'pago', loadComponent: () => import('./pago/pago.page').then(m => m.PagoPage) },
  { path: 'estado', loadComponent: () => import('./estado/estado.page').then(m => m.EstadoPage) }
];
```

------------------------------------------------------------------------

##  **Estructura del proyecto**

    src/app/
     ├─ inicio/
     ├─ menu/
     ├─ almuerzos/
     ├─ postres-bebidas/
     ├─ carrito/
     ├─ pago/
     ├─ estado/
     ├─ app.routes.ts
     ├─ app.component.ts
    assets/img/ (imágenes de productos)

------------------------------------------------------------------------

##  **Instalación y ejecución**

``` sh
git clone https://github.com/GabrieIbacache/delicias-app
cd delicias-app
npm install
ionic serve
```

📍 http://localhost:8100

------------------------------------------------------------------------

##  Checklist de entrega

  Ítem                                                    OK
  -------------------------------------------- -------------------------
  Funciona localmente sin errores de consola              ✅
  Navega entre todas las vistas                           ✅
  Carrito guarda datos                                    ✅
  Pago y estado funcionan como UI                         ✅
  No usa backend                                          ✅
  Incluye `README.md`                                     ✅

------------------------------------------------------------------------

##  Tecnologías utilizadas

-   **Ionic 7**
-   **Angular 17+ (Standalone)**
-   **TypeScript**
-   **LocalStorage**
-   **Ionic UI Components**
-   **CSS personalizado**

------------------------------------------------------------------------

##  Notas finales

Este proyecto **no incluye autenticación real, backend, ni procesamiento
de pagos**.\
Su propósito es **demostrativo y académico**, cumpliendo los requisitos
definidos en la experiencia de aprendizaje.
