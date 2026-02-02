# rxjs-dom-typed

Typed, compiler-free DOM rendering with RxJS.

## What this repo contains

- Minimal DOM binding runtime (text / attr / prop / on / region / keyedList)
- Tagged-template DSL: `html<Model>\`...\``
- Type Check Block (TCB) generator
- TypeScript-based template type checking
- Diagnostic mapping back to original templates

## Core idea

Templates are translated into TypeScript.
TypeScript is the compiler.
rxjs-dom is the runtime.

Run:

```bash
pnpm typecheck
```

to type-check all rxjs-dom views.
