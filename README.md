# SGI — Sistema de Gestión de Inventario

Aplicación web para gestionar compañías, sedes y dispositivos médicos, y la asignación de cada dispositivo a una sede. El acceso está restringido a usuarios con rol administrador.

## Stack

- Next.js 16 (App Router y Server Actions) y React 19
- TypeScript y Tailwind CSS 4
- Supabase (PostgreSQL y autenticación) con `@supabase/ssr`
- Zod para validar los formularios en el servidor
- pnpm como gestor de paquetes

## Requisitos

- Node.js 20 o superior
- pnpm
- Un proyecto de Supabase con las tablas `companies`, `locations` y `devices` (ver [develop.md](develop.md))

## Configuración

1. Clona el repositorio e instala las dependencias desde la carpeta `sgi/`:

   ```bash
   cd sgi
   pnpm install
   ```

2. Copia `.env.example` a `.env` y completa los valores (Supabase → Project Settings → API):

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

## Crear un usuario administrador

La app no tiene registro público. Los usuarios se crean en Supabase y el rol se guarda en `app_metadata`, que solo se puede modificar desde el servidor (nunca desde el navegador).

1. En Supabase: Authentication → Users → Add user → Create new user (marca "Auto Confirm User").
2. En el SQL Editor, asigna el rol:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'correo@ejemplo.com';
   ```

3. Si el usuario ya había iniciado sesión, debe cerrarla y volver a entrar: el rol viaja dentro del token.

Para ver los usuarios y sus roles:

```sql
select email, raw_app_meta_data->>'role' as role from auth.users;
```

## Scripts

Se ejecutan desde `sgi/`.

| Comando      | Qué hace                                                          |
| ------------ | ----------------------------------------------------------------- |
| `pnpm dev`   | Servidor de desarrollo                                            |
| `pnpm build` | Compilación de producción (detecta errores que `dev` no muestra)  |
| `pnpm start` | Sirve la compilación de producción                                |
| `pnpm lint`  | ESLint                                                            |

## Estructura

```
sgi/src/
├── app/
│   ├── (admin)/login/    Página de inicio de sesión
│   ├── (dashboard)/      Dashboard, compañías, sedes y dispositivos
│   └── actions.ts        Server Actions (escritura y sesión)
├── components/           Componentes de interfaz
├── hooks/                Hooks reutilizables
├── lib/
│   ├── dal.ts            Verificación de sesión de administrador
│   ├── dto/              Conversión de filas de la base a datos para el cliente
│   └── supabase/         Clientes de Supabase (navegador, servidor y proxy)
├── proxy.ts              Renueva la sesión y redirige a /login
└── types/                Tipos (supabase.ts se genera con la CLI de Supabase)
```

## Decisiones de diseño

- **Seguridad en capas:** el proxy redirige rápido a `/login`, pero la barrera real es `verifyAdminSession()`, que se llama en cada página y en cada Server Action.
- **DTOs:** las páginas convierten las filas de la base (ids numéricos, fechas) en objetos simples antes de pasarlos a los componentes de cliente.
- **Tipos:** el cliente de Supabase está tipado con `Database`, de modo que TypeScript detecta los desajustes con la base de datos.
- **Fechas:** la fecha de asignación de un dispositivo se maneja como texto `YYYY-MM-DD` para evitar desfases de zona horaria.

## Bitácora

La bitácora de desarrollo y el diseño de la base de datos están en [develop.md](develop.md).
