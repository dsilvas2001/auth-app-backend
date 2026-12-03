# auth-app-backend

API REST con **Express + TypeScript + TypeORM + PostgreSQL**, organizada con **Clean Architecture** (domain / application / infrastructure) y por módulos.

Incluye autenticación con JWT y CRUD de **personas** (clientes y administradores), **productos** y **proveedores**. Es el backend del frontend [auth-app](https://github.com/dsilvas2001/auth-app).

| Tecnología | Uso |
| --- | --- |
| Express 5 | Servidor HTTP |
| TypeScript | Tipado estricto |
| TypeORM + PostgreSQL | Base de datos y migraciones |
| Zod | Validación de datos de entrada |
| JWT + bcrypt | Autenticación y contraseñas |
| Helmet + CORS | Seguridad HTTP |

---

## 🚀 Puesta en marcha

### Requisitos

- **Node.js 20.19 o superior** (recomendado 24): `node -v`
- **PostgreSQL 14 o superior**: instalado en tu PC, en Docker o en la nube (Neon, Supabase, Render...)

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear el archivo `.env`

```bash
# Git Bash / Mac / Linux
cp .env.example .env

# PowerShell
Copy-Item .env.example .env
```

### 3. Crear la base de datos y poner la conexión

Crea una base vacía llamada `auth_app` con **una** de estas opciones:

```sql
-- Opción A: PostgreSQL instalado (pgAdmin, DBeaver o psql)
CREATE DATABASE auth_app;
```

```bash
# Opción B: con Docker
docker run --name auth-app-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=auth_app -p 5432:5432 -d postgres:17
```

Luego abre `.env` y pon tu conexión en **`DATABASE_URL`** 👇

```env
# Formato: postgres://USUARIO:CONTRASEÑA@HOST:PUERTO/NOMBRE_BD
DATABASE_URL=postgres://postgres:postgres@localhost:5432/auth_app
```

| Dónde está tu base | Ejemplo de `DATABASE_URL` | `DB_SSL` |
| --- | --- | --- |
| Tu PC o Docker | `postgres://postgres:postgres@localhost:5432/auth_app` | `false` |
| Neon / Supabase / Render | La "connection string" que te da el panel | `true` |

> La conexión se lee en [`src/config/env.ts`](src/config/env.ts) y se usa en [`src/database/data-source.ts`](src/database/data-source.ts).

Cambia también **`JWT_SECRET`** por un texto aleatorio de al menos 32 caracteres:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Crear las tablas (migraciones)

```bash
npm run migration:run
```

### 5. Crear el usuario administrador

```bash
npm run seed
```

Usa `ADMIN_EMAIL` y `ADMIN_PASSWORD` del `.env` (por defecto `admin@admin.com` / `Admin123*`). Puedes ejecutarlo varias veces: si el admin ya existe, no hace nada.

### 6. Levantar el servidor

```bash
npm run dev
```

Deberías ver:

```
✅ Conectado a la base de datos
🚀 API escuchando en http://localhost:3000/api
```

Prueba en el navegador: http://localhost:3000/api/health

---

## 📜 Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor en desarrollo (se reinicia al guardar) |
| `npm run build` | Compila a JavaScript en `dist/` |
| `npm start` | Ejecuta la versión compilada |
| `npm run typecheck` | Revisa los tipos sin compilar |
| `npm run lint` | Revisa el código con oxlint |
| `npm run migration:run` | Aplica las migraciones pendientes |
| `npm run migration:revert` | Deshace la última migración |
| `npm run migration:generate -- src/database/migrations/NombreDelCambio` | Genera una migración comparando tus entidades con la BD |
| `npm run migration:create -- src/database/migrations/NombreDelCambio` | Crea una migración vacía (SQL a mano) |
| `npm run seed` | Crea el administrador inicial |
| `npm run migration:run:prod` / `npm run seed:prod` | Igual, pero desde `dist/` (producción) |

---

## 🔌 Endpoints

Base: `http://localhost:3000/api`. Las rutas protegidas necesitan el header `Authorization: Bearer <token>`.

### Auth

| Método | Ruta | Acceso | Body |
| --- | --- | --- | --- |
| POST | `/auth/register` | Público | `{ name, email, password, phone? }` → crea un **CLIENTE** |
| POST | `/auth/login` | Público | `{ email, password }` |
| GET | `/auth/me` | Con sesión | Devuelve el usuario del token |

Login y registro responden `{ token, user }`.

### Personas, proveedores y productos

| Recurso | Ruta | Ver (GET) | Crear / editar / borrar |
| --- | --- | --- | --- |
| Personas (clientes y admins) | `/persons` | ADMIN | ADMIN |
| Proveedores | `/suppliers` | ADMIN | ADMIN |
| Productos | `/products` | Cualquier usuario con sesión | ADMIN |

Cada recurso tiene el mismo CRUD:

| Método | Ruta | Respuesta |
| --- | --- | --- |
| GET | `/products?page=1&limit=10` | `200` lista paginada |
| GET | `/products/:id` | `200` un registro |
| POST | `/products` | `201` registro creado |
| PATCH | `/products/:id` | `200` registro actualizado (envías solo lo que cambia) |
| DELETE | `/products/:id` | `204` sin contenido |

**Filtros:** `/persons?role=CLIENT` · `/suppliers?search=texto` · `/products?search=texto&supplierId=<uuid>`

**Bodies:**

```jsonc
// POST /persons
{ "name": "Luis Pérez", "email": "luis@correo.com", "password": "secreto1", "role": "ADMIN", "phone": "0999999999" }

// POST /suppliers
{ "name": "Distribuidora Andina", "taxId": "1790012345001", "email": "ventas@andina.com", "phone": "022222222", "address": "Quito" }

// POST /products  (supplierId es opcional)
{ "name": "Laptop", "description": "16 GB RAM", "price": 899.99, "stock": 5, "supplierId": "<uuid-del-proveedor>" }
```

> 💡 En [`api.http`](api.http) están **todas** las peticiones listas. Instala la extensión **REST Client** de VS Code y pulsa "Send Request".

### Formato de las respuestas

```jsonc
// Lista paginada
{ "data": [ ... ], "meta": { "page": 1, "limit": 10, "total": 25, "totalPages": 3 } }

// Error (siempre tiene "message")
{ "message": "Correo o contraseña incorrectos" }

// Error de validación (400)
{ "message": "Datos inválidos", "details": [{ "field": "email", "message": "Correo electrónico inválido" }] }
```

| Código | Cuándo |
| --- | --- |
| 400 | Datos inválidos |
| 401 | Sin token, token inválido o credenciales incorrectas |
| 403 | Tu rol no tiene permiso |
| 404 | No existe |
| 409 | Duplicado (correo o RUC ya registrado) |

---

## 🏛️ Arquitectura

### Las 3 capas

```
┌──────────────────────────────────────────────────────────┐
│  INFRASTRUCTURE   Express (controladores, rutas, Zod)    │
│                   TypeORM (entidades ORM, repositorios)  │
│                   bcrypt, JWT                            │
│   ┌──────────────────────────────────────────────────┐   │
│   │  APPLICATION   Casos de uso + DTOs               │   │
│   │   ┌──────────────────────────────────────────┐   │   │
│   │   │  DOMAIN   Entidades + reglas del negocio │   │   │
│   │   │           Interfaces de repositorios     │   │   │
│   │   └──────────────────────────────────────────┘   │   │
│   └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
        Las dependencias apuntan SIEMPRE hacia adentro →
```

| Capa | Qué contiene | Qué NO puede importar |
| --- | --- | --- |
| **domain** | Entidades (`Product`), sus reglas (precio ≥ 0) e interfaces (`ProductRepository`) | Express, TypeORM, nada externo |
| **application** | Casos de uso (`CreateProductUseCase`), DTOs | Express, TypeORM |
| **infrastructure** | Controladores, rutas, validación, entidades ORM, repositorios TypeORM | — |

**¿Por qué así?** El negocio (domain y application) no sabe qué base de datos ni qué framework usas. Puedes cambiar TypeORM por Prisma, o Express por Fastify, reescribiendo solo `infrastructure`.

### Recorrido de una petición

```
POST /api/products
  → product.routes.ts         authenticate + authorize(ADMIN)
  → product.controller.ts     valida el body con Zod
  → CreateProductUseCase      verifica que exista el proveedor
  → Product.create()          aplica las reglas del dominio
  → ProductRepository.save()  (interfaz)
  → TypeOrmProductRepository  guarda en PostgreSQL
  ← 201 + JSON
```

Si algo falla, se lanza un error del dominio (`NotFoundError`, `ConflictError`...) y el [`errorHandler`](src/shared/infrastructure/http/middlewares/error-handler.ts) lo convierte en el código HTTP correcto.

### Estructura de carpetas

```
src/
├── main.ts                     Arranque: conecta la BD y levanta el servidor
├── app.ts                      Composition root: crea dependencias y monta las rutas
├── config/
│   └── env.ts                  Variables de entorno validadas
├── database/
│   ├── data-source.ts          👉 Conexión a PostgreSQL (TypeORM)
│   ├── migrations/             Cambios versionados de la BD
│   └── seeds/                  Datos iniciales (admin)
├── modules/
│   ├── auth/                   Login, registro, perfil
│   ├── persons/                Personas: clientes y administradores
│   │   ├── domain/
│   │   │   ├── person.entity.ts          Entidad + reglas
│   │   │   └── person.repository.ts      Interfaz (puerto)
│   │   ├── application/
│   │   │   ├── dtos/                     Entrada/salida
│   │   │   ├── use-cases/                create, get, list, update, delete
│   │   │   └── person-response.mapper.ts
│   │   ├── infrastructure/
│   │   │   ├── http/                     controller, routes, schemas (Zod)
│   │   │   └── persistence/              orm-entity, mapper, repositorio TypeORM
│   │   └── persons.module.ts             Conecta todas las piezas del módulo
│   ├── products/               (misma estructura)
│   └── suppliers/              (misma estructura)
└── shared/                     Código común que NO conoce ningún módulo
    ├── domain/                 Errores, roles, paginación
    ├── application/            Puertos (PasswordHasher, TokenService)
    └── infrastructure/         Middlewares, bcrypt, JWT, utilidades TypeORM
```

---

## ➕ Cómo agregar un módulo nuevo (ejemplo: `categories`)

Copia la carpeta de `suppliers` como plantilla y sigue este orden:

1. **domain/**: `category.entity.ts` (clase con `create`, `fromPersistence` y `update`) y `category.repository.ts` (interfaz).
2. **application/**: DTOs, `category-response.mapper.ts` y un caso de uso por acción.
3. **infrastructure/persistence/**: `category.orm-entity.ts` (con `@Entity`), el mapper y `typeorm-category.repository.ts`.
4. **infrastructure/http/**: `category.schemas.ts` (Zod), controlador y rutas.
5. **`categories.module.ts`**: conecta casos de uso, controlador y rutas.
6. Registra la entidad ORM en [`src/database/data-source.ts`](src/database/data-source.ts) (array `entities`).
7. Crea el repositorio y monta la ruta en [`src/app.ts`](src/app.ts): `api.use('/categories', ...)`.
8. Genera y aplica la migración:
   ```bash
   npm run migration:generate -- src/database/migrations/AddCategories
   npm run migration:run
   ```

---

## 🔗 Conectar el frontend (auth-app)

En el `.env` del frontend:

```env
VITE_USE_MOCK_API=false
VITE_API_URL=http://localhost:3000/api
```

Reinicia el frontend. El backend ya acepta peticiones desde `http://localhost:5173` (`CORS_ORIGIN`).

---

## 🏭 Producción

```bash
npm ci
npm run build
npm run migration:run:prod
npm run seed:prod      # solo la primera vez
npm start
```

Configura las variables de entorno en tu plataforma (Render, Railway, VPS...) con `NODE_ENV=production`.

---

## ✅ Buenas prácticas aplicadas

- **Clean Architecture por módulos**: cada módulo es independiente y tiene sus 3 capas.
- **Inversión de dependencias**: los casos de uso dependen de interfaces (`ProductRepository`, `PasswordHasher`), no de TypeORM ni bcrypt.
- **Entidades de dominio separadas de las de TypeORM**, con mappers entre ambas.
- **Inyección de dependencias manual** en un solo lugar (`app.ts` y `*.module.ts`), sin "magia".
- **Validación en el borde** con Zod, con mensajes en español.
- **Manejo centralizado de errores**, con respuestas consistentes `{ message }`.
- **Migraciones versionadas** en vez de `synchronize` (que puede borrar datos).
- **Seguridad**: contraseñas con bcrypt, JWT con expiración, roles, Helmet, CORS restringido, mismo mensaje en login fallido (no revela qué correos existen), la contraseña nunca sale en las respuestas.
- **Configuración validada al arrancar**: si falta una variable, el servidor lo dice y no arranca.
- **Paginación** con límite máximo para proteger la base de datos.

### Siguientes pasos sugeridos

- Tests unitarios de los casos de uso (son fáciles: solo necesitas un repositorio en memoria).
- Límite de intentos de login (`express-rate-limit`).
- Documentación con Swagger / OpenAPI.

---

## 🐬 ¿Usar MySQL en vez de PostgreSQL?

1. `npm uninstall pg && npm install mysql2`
2. En `data-source.ts`: `type: 'mysql'` y quita la línea `ssl` si no la necesitas.
3. `DATABASE_URL=mysql://USUARIO:CONTRASEÑA@localhost:3306/auth_app`
4. En las entidades ORM cambia `timestamptz` por `datetime`.
5. Borra la migración incluida y genera una nueva: `npm run migration:generate -- src/database/migrations/InitialSchema`
6. En `error-handler.ts` el código de duplicado de MySQL es `ER_DUP_ENTRY` (en PostgreSQL es `23505`).
