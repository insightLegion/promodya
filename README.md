# Pramodya Group — website (A/B design program)

Five complete designs of the same site, one shown per visitor, switchable from
the "Design" drawer at the bottom of every page.

- Plan, hypotheses and A/B mechanics: [DESIGNS.md](DESIGNS.md)
- Per-design specs: `src/designs/<a|b|c|d|e>/DESIGN.md`
- All copy and numbers: `src/content.ts`

```
npm install
npm run dev        # http://localhost:5173/?v=a   (a|b|c|d|e)
npm run build
```
