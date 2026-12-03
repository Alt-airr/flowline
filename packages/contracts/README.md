# @flowline/contracts

TypeScript types generated from the API's OpenAPI document. Never edited by
hand.

```bash
make contracts     # dump the schema, then regenerate
```

`src/schema.d.ts` is generated; `src/index.ts` re-exports the handful of aliases
the application actually uses, so a rename on the back end surfaces as a
compile error in one file instead of fifty.
