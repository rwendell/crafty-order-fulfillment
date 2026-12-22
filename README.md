# Problem Information


## Assumptions

- varialbes conform to the TypeScript types
- Quantities are non-negative finite numbers.
- Missing inventory keys are treated as 0 
- `fulfilledOrder` is uses delivered products 
- `updatedInventory` keeps all inventory 


# Bun TypeScript app

To install dependencies:

```bash
bun install
```

To run:

```bash
bun src/index.ts
```

To type check:

```bash
bun check
```

To test:

```bash
bun test
```

To build (outputs `dist/index.js`):

```bash
bun run build
```

Run `bun lint` to find problems in the code and `bun fmt` to format it.
