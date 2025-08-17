
# Mercado libre challenge

## Instalación y Ejecución

### Prerrequisitos
- Node.js >= 20
- npm

### 1. Clonar el repositorio
```bash
git clone https://github.com/efacal95/mercadoLibreChallenge
cd mercadoLibreChallenge
```

### 2. Instalar dependencias del Frontend
```bash
En el root de frontendMl (/frontendMl)
npm install
```

### 3. Instalar dependencias del Backend
```bash
En el root de server (/server)
npm install
```

### 4. Ejecutar ambos servicios

**Terminal 1 - Frontend:**
```bash
En el root de frontendMl (/frontendMl)
npm run dev
```

**Terminal 2 - Backend:**
```bash
En el root de server (/server)
npm run dev
```

## URLs de Acceso

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## Scripts Disponibles

### Frontend (`frontendMl/`)
```bash
npm run dev              # Inicia el servidor de desarrollo
npm run lint             # Ejecuta el linter
npm test                 # Ejecuta los tests unitarios
npm run test:coverage    # Ejecuta los tests con reporte de cobertura
npm run cypress:run      # Ejecuta los tests E2E (headless)
npm run cypress:open     # Abre Cypress Test Runner
```

### Backend (`server/`)
```bash
npm run dev              # Desarrollo con nodemon
```

### Tests E2E

**Importante:** Para ejecutar los tests E2E, asegurarse de tener ambos servicios corriendo:
- **Frontend**: `npm run dev` (puerto 5173)
- **Backend**: `npm run dev` (puerto 3001)

**Flujo principal:**
1.Pantalla inicial
2.Búsqueda de productos
3.Navegación a resultados
4.Lista de productos
5.Navegación a detalle
6.Página de detalle
7.Interacciones (Agregar al carrito)


## Configuración

### Variables de Entorno (Backend)
Crear archivo `.env` en `server/`:
```env
PORT=3001
NODE_ENV=development
```

### Configuración de Cypress
- **Base URL**: `http://localhost:5173`
- **Viewport**: 1280x720
- **Default Command Timeout**: 10 segundos
- **Video**: false (para acelerar tests)
- **Screenshot on Failure**: true

## API

### Endpoints Disponibles

#### Búsqueda de Productos
```http
GET /api/items/search?q={query}
```

**Ejemplo:**
```bash
curl "http://localhost:3001/api/items/search?q=iphone"
```

#### Detalle de Producto
```http
GET /api/items/{id}
```

**Ejemplo:**
```bash
curl "http://localhost:3001/api/items/MLA123456789"
```

#### Health Check
```http
GET /
```

**Ejemplo:**
```bash
curl "http://localhost:3001/"
```

## Optimizaciones Implementadas

### Frontend
- **Cache Local**: Búsquedas se cachean en localStorage por 5 minutos
- **Hooks Personalizados**: `useSearchCache` para cache de búsquedas
- **Navegación Inteligente**: "Volver al listado" redirige a búsqueda del producto actual

### Backend
- **Manejo de Errores**: Try-catch en todas las rutas
- **CORS Configurado**: Permite requests desde frontend
- **Health Check**: Endpoint `/` para verificar estado del servidor

## Stack tecnologico

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de construcción
- **SASS** - Preprocesador CSS
- **React Router** - Enrutamiento
- **Jest** - Framework de testing
- **React Testing Library** - Testing de componentes
- **Cypress** - Tests E2E

### Backend
- **Node.js >= 20** - Runtime de JavaScript
- **Express** - Framework web
- **TypeScript** - Tipado estático
- **CORS** - Configuración de acceso

- **Proyecto**: [MercadoLibre Challenge](https://github.com/efacal95/mercadoLibreChallenge)
