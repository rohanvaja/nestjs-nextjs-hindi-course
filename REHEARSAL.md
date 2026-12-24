# Version rehearsal (24 Dec 2026)

A dry run of what episodes N1 (NestJS setup) and X1 (Next.js setup) run on camera.
Run outside this repo in a scratch folder, then once more inside a clone of this repo
(scaffolding into `apps/`), to see what the npm workspace changes.

- Node `v26.15.1`, npm `11.21.3` (via `nvm use 26`)
- macOS, cold npm cache for the first run of each scaffolder

## NestJS (N1)

Latest on npm: `@nestjs/cli` 12.1.0, `@nestjs/core` 12.7.6.

### Prompts `nest new api --package-manager npm --skip-git` shows (TTY)

1. `Would you like to set up @nestjs/observe (distributed tracing, auto-correlated logs, metrics and alarms - free for 300k events/month, ...)? (Y/n)` — default **Yes**
2. `Which coding agents should get the official NestJS agent skills?` — `all` (default), `agents`, `claude`, `cursor`, `none`
3. `Which module system would you like to use?` — `ESM (ES Modules) [ with vitest ]` (default), `CJS (CommonJS) [ with jest ]`

No package-manager prompt because `--package-manager npm` was given.

### Commands

```sh
npx @nestjs/cli@12 new api --package-manager npm --skip-git --type esm --no-observe --skip-skills --no-interactive
cd api
npm run build          # nest build
npm test               # vitest run
npm run test:e2e       # vitest run --config ./vitest.config.e2e.ts
npm run lint           # oxlint --type-aware src/ test/
PORT=3100 npm run start
curl localhost:3100    # -> Hello World!
npx nest --version     # -> 12.1.0
npm ls @nestjs/core @nestjs/cli typescript
```

### Results

| Step | Result | Time |
|---|---|---|
| `nest new` (flags above) | 17 files + install, exit 0 | 39 s cold cache, 13 s warm |
| `npm run build` | `dist/` written | 0.9 s |
| `npm test` | 1 file, 1 test passed (Vitest 5.1.2) | 1.0 s (Vitest: 271 ms) |
| `npm run test:e2e` | 1 file, 1 test passed | — |
| `npm run lint` | no findings, exit 0 | — |
| `npm run start` + `curl` | `HTTP/1.1 200 OK`, body `Hello World!`, `X-Powered-By: Express` | up in about 3 s |

Versions (`npm ls`): `@nestjs/core` 12.7.6, `@nestjs/platform-express` 12.7.6, `@nestjs/cli` 12.1.0,
`typescript` 6.0.3, `vitest` 5.1.2, `oxlint` 1.99.0. `@types/node` range `^24.0.0`.

Project facts: `"type": "module"` (ESM), `tsconfig` `module`/`moduleResolution` `nodenext`, target `ES2023`,
imports end in `.js` (`./app.module.js`), `main.ts` uses top-level `await bootstrap()` and reads `PORT`.
Test runner: **Vitest**. Linter: **oxlint** (type-aware, with `oxlint-tsgolint`), plus Prettier.
Files created: `.gitattributes .oxlintrc.json .prettierrc AGENTS.md README.md nest-cli.json tsconfig*.json
vitest.config.ts vitest.config.e2e.ts package.json src/{main,app.module,app.controller,app.service,app.controller.spec}.ts test/app.e2e-spec.ts`.
No `.gitignore` is created with `--skip-git` (the repo root one covers it).

## Next.js (X1)

Latest on npm: `create-next-app` 16.5.3, `next` 16.5.3.

### Flags in 16.5 (`create-next-app --help`)

`--ts --tailwind --eslint --biome --app --src-dir --rspack --react-compiler --cache-components --api --empty
--import-alias --use-npm --skip-install --yes --agents-md --agent-feedback --no-agent-feedback --disable-git`.
There is **no `--turbopack` flag**: Turbopack is the default and `--rspack` is the opt-out.
There is no App Router prompt; `--app` is still accepted.

**Any `--flag` on the command line switches off every prompt** (the CLI checks for any argument starting
with `--`) and prints "Using defaults for unprovided options".

### Prompts `create-next-app web` shows with no flags (TTY)

1. `Would you like to use the recommended Next.js defaults?` — `Yes, use recommended defaults`
   (TypeScript, ESLint, No React Compiler, Tailwind CSS, No src/ directory, Cache Components, AGENTS.md, **Agent feedback**) / `No, customize settings`
2. With "customize": TypeScript? · Which linter? (`ESLint`, `Biome`, `None`) · React Compiler? · Tailwind CSS? ·
   code inside `src/`? · Cache Components? · customize the import alias (`@/*`)? · include AGENTS.md? ·
   let agents prepare anonymized feedback (`experimental.agentFeedback`)?

### Commands

```sh
npx create-next-app@16.5 web --ts --tailwind --eslint --app --use-npm --disable-git
cd web
npm run build
npm run lint           # eslint
npm run dev -- -p 3200
curl localhost:3200    # -> 200, <title>Create Next App</title>
npm ls next react typescript tailwindcss
```

Defaults it printed for the flags not given: `--no-react-compiler --no-src-dir --cache-components --agents-md --no-agent-feedback --import-alias "@/*"`.

### Results

| Step | Result | Time |
|---|---|---|
| `create-next-app` | 350 packages, 0 vulnerabilities, 3 `npm warn ERESOLVE overriding peer dependency`, exit 0 | 75 s cold cache, 9.5 s warm |
| `npm run build` | `Next.js 16.5.3 (Turbopack)`, "Cache Components enabled", "Partial Prefetching enabled", routes `/` and `/_not-found` static | 5.3 s (compile 2.5 s, TypeScript 1.8 s) |
| `npm run lint` | no findings, exit 0 | — |
| `npm run dev -- -p 3200` + `curl` | `Ready in 293ms`, `GET / 200 in 203ms`, 16 KB HTML | — |

Versions (`npm ls`): `next` 16.5.3, `react` / `react-dom` 19.3.1, `typescript` 5.9.3 (range `^5`),
`tailwindcss` 4.3.3, `@tailwindcss/turbopack` 4.3.3, `eslint` 10.17.0, `eslint-config-next` 16.5.3. `@types/node` range `^20`.

Project facts: no `postcss.config.mjs`; Tailwind v4 runs through the `@tailwindcss/turbopack` loader set in
`next.config.ts` → `turbopack.rules["*.css"]`, and `app/globals.css` starts with `@import "tailwindcss";`.
`next.config.ts` also sets `cacheComponents: true` and `partialPrefetching: true`. ESLint uses a flat config
(`eslint.config.mjs`, `defineConfig` with `core-web-vitals` + `typescript`). No test runner is scaffolded.
`AGENTS.md` is created.

## Inside this repo (npm workspaces)

Clone of this repo, then the same two scaffold commands run from `apps/`:

- One `package-lock.json` and one `node_modules/` at the repo root; neither app gets its own lockfile.
- Root `node_modules/typescript` is 6.0.3 (Nest); `apps/web/node_modules/typescript` stays 5.9.3.
- `npm run build -w api`, `npm test -w api`, `npm run lint -w api`, `npm run build -w web`, `npm run lint -w web`: all exit 0.
- `PORT=3100 npm run start -w api` and `npm run dev -w web -- -p 3200` together: `Hello World!` and HTTP 200, no lockfile or workspace-root warning from Next.
- `git status` shows only `apps/api/`, `apps/web/` and `package-lock.json` (`node_modules` ignored).

## Plan mismatches (COURSE_PLAN_2027.md section 2 and 6)

1. `nest new` asks **three** questions, not one: observability (`@nestjs/observe`, default **Yes**), agent skills (default `all`), then ESM/CJS. On camera answer No / `none` / ESM, or pass `--type esm --no-observe --skip-skills`.
2. `nest new` still writes `AGENTS.md` with `--skip-skills`; `create-next-app` writes `AGENTS.md` by default (`--no-agents-md` turns it off). Decide whether beginners see these files.
3. The create-next-app "recommended defaults" include **Agent feedback = Yes**; the flag path defaults it to No. Pick "customize" or use flags.
4. Plan section 2 says "Turbopack"; there is no flag or prompt for it in 16.5 — it is simply the default (Rspack is the opt-in).
5. Any flag disables create-next-app prompts entirely, so the episode either shows the prompts (no flags) or shows the flags, not both.
6. Tailwind v4 is wired through `@tailwindcss/turbopack` in `next.config.ts`, not `@tailwindcss/postcss` + `postcss.config.mjs` as most older tutorials show.
7. `next.config.ts` also turns on `partialPrefetching: true`, which the plan does not mention.
8. "Vitest (both apps)": only Nest scaffolds Vitest. The Next app has no test runner; Vitest has to be added in an episode.
9. Next lints with **ESLint 10** (`npm run lint` = `eslint`), Nest with **oxlint**: two linters in one repo. ESLint 10 is outside the peer range of `eslint-plugin-import`, `jsx-a11y` and `react` (3 ERESOLVE warnings on install; `npm ls eslint` prints `invalid` and exits 1). `npm ls next react typescript tailwindcss` is clean (exit 0), so keep `eslint` out of the on-screen `npm ls`.
10. TypeScript: Nest 6.0.3, Next 5.9.3 — matches the plan's "raise Next to 6 in P1"; until then the workspace holds both.
11. `@types/node` is `^24` (Nest) and `^20` (Next) while the course runs Node 26.
12. Both apps default to port 3000 (Nest via `PORT ?? 3000`, Next dev). They cannot run together unchanged; assign ports in the episodes (for example API on 3001). Port 3000 was also busy on the rehearsal machine.
13. Matches the plan: Node 26.15.1, `@nestjs/core` 12.7.x, `nest --version` 12.1.0, ESM brings Vitest, oxlint, TS 6 in Nest, Express 5 (`express` 5.3.0 installed), Next 16.5.x, React 19.3, App Router, Cache Components on.

Not verified: the package-manager prompt of `nest new` without `-p`; the Next telemetry notice (telemetry was off for the rehearsal via `NEXT_TELEMETRY_DISABLED=1`); the CommonJS + Jest path.
