# FiberMax

FiberMax is an iPhone app that helps people reach 30 g of fibre a day. You tell Max, the mascot, what you ate, by voice or text. Max tallies the fibre, suggests small swaps, and feeds a colony of gut microbes that lights up as your plant variety grows.

It was built as a product case study. The iPhone app is the main deliverable. The web apps around it are a landing page, a marketing gallery and a challenges prototype.

## What is real and what is mocked

- **Real, end to end:** onboarding. Voice runs on Deepgram, with short-lived tokens issued by the API. The meal tally and the suggested swaps are made by Claude through the API, and the plan is built from them.
- **Mocked on the device:** Today, Plan, Collections, Challenges and Ask Max run on sample data in client-side stores, so every screen can be explored without an account.
- **Device only:** the camera, which needs a real iPhone.
- **No real personal or health data** is used anywhere.

## How the pieces fit

```mermaid
flowchart LR
  subgraph phone[iPhone]
    mobile[apps/mobile<br/>Expo app]
  end
  subgraph cf[Cloudflare Workers]
    host[apps/app-host<br/>Expo Go manifest]
    api[apps/api<br/>Hono API]
    landing[apps/landing]
    assets[apps/marketing-assets<br/>+ R2 films]
    challenges[prototype/challenges]
  end
  contract[packages/api-contract<br/>Zod schemas]
  ds[packages/design-system]
  mobile -- loads bundle --> host
  mobile -- tally, tweaks, voice token --> api
  api --> claude[Claude API]
  api --> deepgram[Deepgram]
  contract -.-> mobile
  contract -.-> api
  ds -.-> mobile
  landing -- Get the app --> host
```

The app and the API share one contract, `packages/api-contract`. Each request and response is a Zod schema, so both sides validate against the same types.

## Repository map

| Path                     | What it is                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/mobile`            | The Expo (React Native) app. Routes live in `app/`, features in `src/features/*`, shared code in `src/shared/*`.                                |
| `apps/api`               | A Cloudflare Worker on Hono with three routes: `POST /onboarding/tally`, `POST /onboarding/tweaks` and `POST /voice/token`, plus `GET /health`. |
| `apps/app-host`          | A Worker that serves the exported app to Expo Go and sends browsers to the landing page.                                                        |
| `apps/landing`           | The landing page (Vite + React).                                                                                                                |
| `apps/marketing`         | Short films and slide decks, made with Remotion.                                                                                                |
| `apps/marketing-assets`  | A gallery of those films and decks. The films are served from R2.                                                                               |
| `packages/api-contract`  | Request and response schemas and route names shared by the app and the API.                                                                     |
| `packages/design-system` | Tokens, theme, motion, icons, primitives and components, including the mascot and the gut colony.                                               |
| `packages/repo-checks`   | Custom checks for this repository's own rules.                                                                                                  |
| `prototype`              | The HTML prototype the app was matched against, plus the challenges prototype.                                                                  |

### Inside a feature

Each feature in `apps/mobile/src/features` keeps its screen, components, hooks, store, utils and tests together. The file suffix says what a file is:

```
today/
  Today.screen.tsx          screen
  TodaySheet.component.tsx  component
  useFeeding.hook.ts        hook
  today.utils.ts            pure logic, unit tested
  today.test.ts
  index.ts                  the only import path other modules use
```

The API follows the same pattern. Each route is a module under `src/routes`, and code shared between routes is under `src/shared`. `createModelRoute` handles body limits, validation, the model call and error mapping in one place, so each route only declares its schemas and prompt.

## Rules the checks enforce

Running `bun run check` (also run in CI on every push to `main`) covers:

- **Formatting and lint:** Prettier, and ESLint with zero warnings.
- **Types:** strict TypeScript in every workspace, through Turbo.
- **Tests:** Vitest in every workspace.
- **Architecture:** [fallow](https://fallow.tools) blocks circular dependencies, unused code and imports that cross a boundary in the wrong direction:
  - in the design system, each layer imports only from the layers below it: tokens, then theme, motion, interactions and icons, then primitives, then components
  - in the app, routes → features → shared → design system
  - in the API, entry → routes → shared
- **Repo rules** (`packages/repo-checks`):
  - file and folder naming
  - every module has an `index.ts`
  - files stay under 400 lines
  - no comments in code
  - no markdown, except this README

## Running it

You need [Bun](https://bun.sh) 1.3.4. Running on the simulator also needs Xcode.

```bash
bun install
```

**API.** Put the keys in `apps/api/.dev.vars`, which is gitignored:

```
ANTHROPIC_API_KEY=...
DEEPGRAM_API_KEY=...
```

```bash
bun run --cwd apps/api dev
```

**App.** Set `EXPO_PUBLIC_API_URL` in `apps/mobile/.env` to the API's address (local: `http://localhost:8787`), then:

```bash
bun run mobile        # Expo dev server, opens in Expo Go
bun run mobile:ios    # native build on the iOS simulator
```

**Web apps:**

```bash
bun run --cwd apps/landing dev
bun run --cwd apps/marketing-assets dev
bun run --cwd apps/marketing studio
```

**Checks:**

```bash
bun run check
```

## Deploying

Each Worker deploys with Wrangler from its own folder, for example `bun run --cwd apps/api deploy`. The API's keys are set as Worker secrets with `wrangler secret put`. The app is exported by `apps/app-host` (`bun run build`) and served to Expo Go from `exps://fibermax-app.zomdu-web.workers.dev`.

## Known limits

These were left out on purpose for a case study, and would come next in a real product:

- **The API has no auth or rate limiting.** CORS is open, so anyone with the URL can call the model routes. Next would be device attestation (App Attest), per-device rate limits and a spend cap.
- **There is no backend storage.** After onboarding, data lives on the device. Next would be accounts and a stored meal log. Fibre per food would then come from a nutrition database rather than the model, with the model only matching what was said to foods.
- **The model is trusted for grams.** The API checks the model's answer against the schema (0–40 g per food), drops any food whose words weren't actually said, rounds the grams and recomputes the total. It does not check the grams against reference data yet.
