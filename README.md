# AutoPlus — E-commerce de vehículos

Proyecto desarrollado con React + Vite como parte del curso de React JS en Coderhouse.

## Tecnologías

- **React 19** — librería de interfaz de usuario
- **Vite 8** — bundler y dev server
- **React Router DOM 7** — navegación SPA
- **Firebase Firestore** — base de datos en la nube
- **Context API** — estado global del carrito
- **Tailwind CSS 4 + daisyUI 5** — estilos y componentes

## Estructura del proyecto

```
src/
├── App.jsx                          — Router y layout principal
├── main.jsx                         — Entry point
├── context/
│   └── CartContext.jsx              — Estado del carrito (Context + Provider)
├── services/
│   ├── firebaseConfig.js            — Inicialización de Firebase
│   ├── productService.js            — CRUD de productos + órdenes (Firestore + fallback JSON)
│   └── seedFirestore.js             — Script para poblar Firestore
├── components/
│   ├── Navbar/                      — Barra de navegación con categorías y cart widget
│   ├── ItemListContainer/           — Listado de productos (container + ItemList + Item)
│   ├── ItemDetailContainer/         — Detalle de producto (container + ItemDetail + ItemCount)
│   ├── CategoryContainer/           — Productos filtrados por marca
│   ├── Cart/                        — Carrito de compras (Cart + CartItem)
│   ├── CheckoutForm/                — Formulario y confirmación de orden
│   ├── NotFound/                    — Página 404
│   ├── Spinner/                     — Loader animado
│   └── SeedPage/                    — Botón para poblar Firestore
└── index.css                        — Estilos globales (Tailwind + daisyUI)
```

## Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | ItemListContainer | Catálogo completo |
| `/category/:marca` | CategoryContainer | Filtro por marca |
| `/item/:id` | ItemDetailContainer | Detalle del producto |
| `/cart` | Cart | Carrito de compras |
| `/checkout` | CheckoutForm | Checkout y confirmación |
| `/seed` | SeedPage | Poblar Firestore (solo desarrollo) |
| `*` | NotFound | Página 404 |

## Funcionalidades

- **Catálogo** con listado de vehículos desde Firestore (con fallback a JSON local)
- **Filtro por categoría** (marca) desde el navbar
- **Detalle de producto** con contador, validación de stock y agregado al carrito
- **Carrito** persistido en Context con cálculo de subtotales y total
- **Checkout** con formulario de datos del comprador y generación de orden en Firestore
- **Confirmación** con ID de orden, datos del comprador y resumen de la compra
- **404** para rutas no definidas

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev

# Build para producción
npm run build
```

### Firebase (opcional)

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Copiar `.env.example` como `.env` y completar las credenciales
3. Habilitar Firestore en modo prueba
4. Ir a `http://localhost:5173/seed` y hacer clic en "Poblar Firestore"

Sin Firebase, la app funciona con los datos locales de `public/products.json`.
