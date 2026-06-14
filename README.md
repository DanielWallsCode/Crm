# CRM Odontologico

Monorepo inicial para un CRM de gestion de consultorios odontologicos.

## Stack

- Frontend: Next.js, React, Tailwind CSS.
- Backend: Node.js, Express.js, TypeScript.
- Base de datos: Supabase/PostgreSQL.
- Paquetes compartidos: tipos de dominio en `packages/shared`.

## Estructura

```txt
apps/
  api/     API REST con Express
  web/     Frontend con Next.js
packages/
  shared/  Tipos y contratos compartidos
```

## Primer MVP sugerido

1. Pacientes: alta, busqueda, historial basico y datos de contacto.
2. Turnos: agenda diaria/semanal, estados y reprogramacion.
3. Tratamientos: odontograma simple, plan de tratamiento y evolucion.
4. Cobros: presupuesto, pagos, saldo y medios de pago.
5. Usuarios: roles para recepcion, odontologo y administrador.

## Configuracion local

1. Instalar dependencias:

```bash
npm install
```

2. Crear variables de entorno:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

3. Ejecutar backend:

```bash
npm run dev:api
```

4. Ejecutar frontend:

```bash
npm run dev:web
```

## Supabase

Crear un proyecto en Supabase y completar:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` en backend.
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` en frontend.

El backend debe usar la service role key solo en servidor. Nunca exponerla en el frontend.
