Stack:
    ·Next.js, TypeScript, Tailwind CSS y Bases de Datos Relacionales
Objetivo:
    ·Sistema de gestión de sedes y dispositivos médicos.
Herramientas:
    - El proyecto utiliza Supabase como proveedor de PostgreSQL y de autenticación
    - Pnpm: Gestor de paquetes
    - Zod: validación de formularios en el servidor

Ideas que no se implementaron (pendientes de decidir):
    - GraphQL como lenguaje de APIs
    - Documentación con Contentlayer u otra herramienta

Lógica de Negocio y Server Actions:

    La persistencia de datos usa Next.js Server Actions (src/app/actions.ts).
    Cada acción valida la sesión de administrador con verifyAdminSession() antes de tocar la base
    y valida los datos con Zod.


Diseño de bd:
    · Name DataBase = SGI
    Tables:
        companies:
            · id
            · nombre
            · NIT
            · fecha_creacion
        locations:
            · id
            · company_id (FK)
            · nombre_sede
            · ciudad
            · direccion
            · estado (activa/inactiva, boolean)
        devices:
            · id
            · serial
            · location_id (FK, opcional: un dispositivo puede no tener sede)
            · fecha_asignacion (opcional: solo existe si el dispositivo tiene sede)
            · descripcion (opcional)

Autenticación:
    · Supabase Auth con correo y contraseña.
    · El rol de administrador vive en app_metadata.role (ver README para crear usuarios).

Estructura y organizacion del proyecto:
    Ver README.md
