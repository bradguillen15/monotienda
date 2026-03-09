# monotienda

Monorepo base para tiendas costarricenses modernas. Cada cliente es una app independiente que consume componentes y lógica desde los packages compartidos. Cada app tiene su propio build y deploy; el código de una app no se incluye en el bundle de otra.

## Stack

- **Turborepo** — monorepo
- **React 19 + TypeScript** — UI
- **Tailwind CSS v4** — estilos (tema vía CSS custom properties)
- **TanStack Query** — server state
- **React Router v6** — navegación
- **Vite** — bundler
- **Firebase** — backend (Fase 2)

## Estructura

```
monotienda/
├── apps/
│   └── demo/              # App de demostración (thin shell)
├── packages/
│   ├── ui/                # Componentes reutilizables (Tailwind)
│   ├── core/              # Hooks y lógica de negocio
│   ├── firebase/          # Integración Firebase (Fase 2)
│   └── types/             # Tipos TypeScript
└── tooling/
    ├── tsconfig/          # Configuración TS base
    └── tailwind/          # Preset Tailwind (theme tokens)
```

Cada app solo contiene: configuración de tienda (`store.config.ts`), datos mock o fuentes de datos, páginas y rutas. Los componentes visuales viven en `@tienda/ui`.

## Setup

```bash
pnpm install
pnpm dev
```

Por defecto `pnpm dev` arranca todas las apps con script `dev`. Para solo la demo:

```bash
pnpm dev:demo
```

## Build y deploy por app

Cada app se construye y despliega por separado. El código de otras apps no entra en el bundle.

```bash
# Solo la app demo
pnpm build:demo
# o
pnpm exec turbo run build --filter=@tienda/demo

# Para un futuro cliente (ej. apps/techstore)
pnpm exec turbo run build --filter=@tienda/techstore
```

## Crear nuevo cliente

1. Crear una nueva app en `apps/` (ej. `apps/techstore`).
2. Añadir `package.json` con dependencias de `@tienda/ui`, `@tienda/core`, `@tienda/types`, React, React Router, Tailwind.
3. Configurar Vite (y opcionalmente `vite.config.mts` si usas `@tailwindcss/vite`).
4. Definir `store.config.ts`, páginas y datos; componer con componentes de `@tienda/ui`.
5. En el CSS de la app, definir las variables `--store-primary`, `--store-secondary`, etc., e importar `@tienda/tailwind/theme.css`.

## Fases

- [x] **Fase 1** — Librería compartida + app demo con Tailwind
- [ ] **Fase 2** — Firebase (Firestore, Auth, Functions)
- [ ] **Fase 3** — Panel Admin
- [ ] **Fase 4** — SINPE Móvil + Stripe
- [ ] **Fase 5** — Envíos
