# ShipLean documentation

The source for [docs.shiplean.app](https://docs.shiplean.app). Public pages explain how to set up and use ShipLean. This README is for documentation maintainers.

## Local preview

Use the Node version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` generates `dist/`, builds the Pagefind search index, and fails on broken internal Markdown or MDX links. `pnpm preview` serves the built site. `pnpm check` checks Astro and TypeScript files. The build workflow runs on pull requests and pushes to `main`.

The "Out of date" banner on agent inspection pages (older than 90 days) is computed at build time. The deploy workflow therefore also runs weekly (Mondays 03:00 UTC) so the banner appears without a docs push.

## Pages and links

Pages live in `src/content/docs/`. All initial pages use MDX so they can import components and shared configuration. Keep each page's slug and title when you replace its outline. `src/sidebar.ts` declares the seven sections and their order.

Use root-relative links with trailing slashes, such as `/start/quickstart/`. Link runnable examples to their file in `https://github.com/ShipLean/docs/blob/main/examples/` or to their download at `https://raw.githubusercontent.com/ShipLean/docs/main/examples/`. Repository files are not copied into the website automatically.

In MDX, import the published image value instead of writing it out again:

```mdx
import { image } from '@/config/site';

Use the <code>{image}</code> image.
```

Compose examples that run on their own may use the `SHIPLEAN_IMAGE` fallback. Keep that fallback in sync with `src/config/site.ts`.

## Screenshots

In an MDX page:

```mdx
import Shot from '@/components/Shot.astro';

<Shot name="ui-backlogs-overview" alt="The Stories backlog, with ranked work items, their states, and story points." />
```

The component reads `src/assets/shots/<name>-light.webp` and `<name>-dark.webp`. It follows the theme that Starlight has selected, including when that differs from the operating system. If either file is missing, the whole pair becomes a labelled placeholder, and the build prints a warning. Write descriptive alt text. CSS hides the inactive theme image from assistive technology.

The initial `ui-backlogs-overview` pair comes from the product's page-shot baselines at commit `0a9e4e139ce655f1f4ad457e7516fef3feef4bad`: `backlogs.spec.tsx-snapshots/backlog-{light,dark}-linux.png`. The pair is resized to 1440px and converted to WebP at quality 82. Keep each captured asset under 150 KB.

Two illustrations use product component-test fixtures at commit `3026840aedef50b41467bc2eabe827d8cddd4a55`: `src/ShipLean.Client/src/features/asks/AsksHeader.spec.tsx-snapshots/asks-waiting-{light,dark}-linux.png` and `src/ShipLean.Client/src/features/demos/DemoStatusBand.spec.tsx-snapshots/demo-band-ready-{light,dark}-linux.png`. They contain sample data, not live accounts. Their WebP pairs live in `src/assets/product-shots/` and are rendered with `ProductShot`; refresh both themes from the product baselines when those interfaces change. Three more pairs come from the product from ShipLean/ShipLean#176 (branch `fix/2278-timeline-polish` at `d326e4a4`; update to the squash-merge commit once merged) (the Feature timeline): `src/ShipLean.Client/src/pages/screenshots/featureTimeline.spec.tsx-snapshots/feature-timeline-selected-{light,dark}-linux.png`, `src/ShipLean.Client/src/features/timeline/ct/GanttChart.spec.tsx-snapshots/gantt-chart-finished-{light,dark}-linux.png` and `src/ShipLean.Client/src/features/timeline/ct/TimelineRail.spec.tsx-snapshots/timeline-rail-selected-{light,dark}-linux.png`. They are converted to `feature-timeline-selected`, `gantt-chart-finished` and `timeline-rail-selected` WebP pairs at 1440px maximum width and quality 82. Two more pairs come from the product at commit `c7701e35881f6639231a5053566caf15a868999b` (Task changes): `src/ShipLean.Client/src/pages/screenshots/taskChanges.spec.tsx-snapshots/task-changes-{light,dark}-linux.png` and `task-changes-task-{light,dark}-linux.png`. They are converted to `task-changes` and `task-changes-section` WebP pairs at 1440px maximum width and quality 82. The test masks the top bar's presence area in magenta; that box is filled with the top bar colour before conversion. One more pair, `touch-drawer`, comes from the product at commit `c7701e35881f6639231a5053566caf15a868999b`: `src/ShipLean.Client/src/touch/TouchTopBar.phone.spec.tsx-snapshots/touch-drawer-{light,dark}-linux.png` (the phone navigation drawer, 304px wide), converted to WebP at quality 82. The Rituals page (`ui/rituals`) uses three product page-shot baselines from ShipLean/ShipLean#234, merged as commit `780f42181c0f8e56ae9f68558fa9933c21b6162e`, all under `src/ShipLean.Client/src/pages/screenshots/rituals.spec.tsx-snapshots/`: `rituals-{light,dark}-linux.png`, `ritual-form-{light,dark}-linux.png` and `ritual-{light,dark}-linux.png`. They are converted to `rituals-list`, `ritual-form` and `ritual-runs` WebP pairs at 1440px maximum width (the baselines are 1280px, so they keep their size) and quality 82. The test masks the top bar's presence area in magenta; that box, with a few pixels around it, is filled with the top bar colour before conversion. Update the commit to the squash-merge commit once #234 is merged. The Cursor pairs (`agents/cursor-cloud`, `ui/instance`) use product page-shot baselines at commit `42550c03`, under `src/ShipLean.Client/src/pages/screenshots/`: `instanceAgents.spec.tsx-snapshots/instance-agents-cursor-{light,dark}-linux.png` and `cursor-agents-list-{light,dark}-linux.png`, and `agentPanelCapacity.spec.tsx-snapshots/agent-panel-capacity-{light,dark}-linux.png`. They are converted to `cursor-connection-form` (cropped to the form), `cursor-connections-list` (cropped to the panel) and `agent-panel-capacity` WebP pairs at quality 82. None of the six baselines has a magenta mask.

`ui/boards` and the Kanban guide use product baselines at `42550c03` under `src/ShipLean.Client/src/pages/screenshots/`: `boards.spec.tsx-snapshots/{board,epics-board,features-board-lanes,features-board-done-confirm}-{light,dark}-linux.png` and `boardTags.spec.tsx-snapshots/board-tags-menu-any-{light,dark}-linux.png`, saved as `ui-boards-{stories,epics-tags,lanes,confirm-done,tags-menu}` WebP at quality 82. `ui-boards-child-list` is a 624×320 crop (left 556, top 200) of the lanes picture. The magenta mask is filled from the neighbouring top bar pixels.

These product-test screenshots are separate from the seeded site-capture workflow below.

The Inspection pages (`ui/inspection`) use product page-shot baselines at commit `6578c588`, all under `src/ShipLean.Client/src/pages/screenshots/`: `inspectionOverview.spec.tsx-snapshots/inspection-{overview,overview-no-backfill,json}-{light,dark}-linux.png`, `inspectionLeadTime.spec.tsx-snapshots/inspection-{leadtime,leadtime-who}-{light,dark}-linux.png`, `inspectionPeriod.spec.tsx-snapshots/inspection-period-{light,dark}-linux.png`, `inspectionQuality.spec.tsx-snapshots/inspection-quality-{light,dark}-linux.png` and `inspectionCost.spec.tsx-snapshots/inspection-{cost,cost-off,cost-unavailable}-{light,dark}-linux.png`. They are converted to `inspection-overview`, `inspection-overview-low-coverage`, `inspection-json`, `inspection-lead-time`, `inspection-lead-time-who`, `inspection-period`, `inspection-quality`, `inspection-cost`, `inspection-cost-off` and `inspection-cost-unavailable` WebP pairs at 1440px maximum width and quality 82. The 1440 x 900 baselines are cropped by 38 px at the top to remove the top bar, where the test masks the presence area in magenta. The other baselines are 1280px wide and have no top bar.

The Design pages (`ui/design`, `ui/design-review`) use product page-shot baselines at commit `a5a7af5cb64a481d7c5ca4dad716f74798edda21` (main after ShipLean/ShipLean#232), under `src/ShipLean.Client/src/pages/screenshots/`: `design.spec.tsx-snapshots/design-{light,dark}-linux.png`, `design-tokens-{light,dark}-linux.png`, `design-mockups-{light,dark}-linux.png` and `design-settings-{light,dark}-linux.png`, and `designReview.spec.tsx-snapshots/design-review-threads-{light,dark}-linux.png`. They are converted to `design-overview`, `design-tokens`, `design-mockups`, `design-settings` and `design-review-threads` WebP pairs at 1440px maximum width and quality 82. All are 1440 x 900 and keep the top bar. The test masks the top bar's presence area in magenta, a box of about 49 x 15 px at the top right. Each box, with 3 px around it, is filled with the neighbouring top bar pixels from the same row before conversion, and no magenta is left in any of the ten files.

The agent-run pairs (`agent-run-*` in `src/assets/product-shots/`) come from the product at commit `6578c588f1cd009ef41b2a9f6693643ed5ea19ce` (Inspection). Five are product baselines under `src/ShipLean.Client/src/features/inspection/`: `AgentRunsSection.spec.tsx-snapshots/agent-runs-section-{default,down}-{light,dark}-linux.png` (`agent-run-section`, `agent-run-section-down`) and `EventTimeline.spec.tsx-snapshots/event-timeline-{codex-cli,cursor,truncated}-{light,dark}-linux.png` (`agent-run-codex-cli`, `agent-run-cursor`, `agent-run-truncated`). The product has no dark run page baselines and none for the span panel, the Agent setup tab, the project's Inspection settings or the health panel, so the other ten pairs (`agent-run-page`, `-zoomed`, `-search`, `-panel`, `-panel-hidden`, `-expired`, `-unreachable`, `-setup`, `-settings`, `-health`) were captured in a throwaway product worktree at that commit by a temporary component spec, not committed, that mounts `RunPage`, `AgentSetup`, `InspectionSettingsGeneral` and `InspectionHealthPanel` with the product's pinned fixtures (`src/ShipLean.TestSupport/Inspection/Shapes/`) in both themes at 1440×900, run inside `mcr.microsoft.com/playwright:v1.62.0-resolute` through `scripts/update-page-shots.sh`. The run page fixture's link source was set to tagged. All are cropped to their content and converted to WebP at 1440px maximum width and quality 82.

The hosted way to capture every screenshot is the `Capture screenshots` workflow (`.github/workflows/shots.yml`). It runs on `workflow_dispatch` and on a push to any `shots/**` branch. Hosted runners have Docker. The workflow generates a random disposable password and writes the private configuration under `$RUNNER_TEMP`. It then runs `pnpm shots --config` and uploads `src/assets/shots` as the `shots` artifact. Download it with `gh run download <run id> -n shots -D src/assets/shots`. The workflow pins `SHIPLEAN_IMAGE` to a product commit, so update that commit when the product changes. The runner lists each failed capture by name and fails the run, and the other captures still finish. A full run also fails if a `<Shot>` tag has no capture, so a deleted spec cannot leave an old image in place. Commit the artifact of a green run only, because a red run uploads a mix of new and old images. The same workflow has a `seed-test` job. It starts its own stack, runs `pnpm test:seed` against it, and removes the stack. It installs no browser and sets no Google values.

The Compose file sets `SHIPLEAN_GOOGLE_CLIENT_ID` and `SHIPLEAN_GOOGLE_CLIENT_SECRET` to placeholder values, so the sign-in page shows the Sign in with Google button. Nothing can sign in with them. The runner captures a `public: true` spec signed out, and no other ordinary spec opens the sign-in page. If you set either variable in your shell, set both, because ShipLean refuses to start with only one. Real values also turn on `/api/auth/google/start` and open signup on the local container. A `--no-stack` run against your own instance shows the button only if that instance has Google sign-in set, so `start-sign-in-google-button` fails otherwise.

To capture screenshots on a machine with Docker, install Chromium once with `pnpm exec playwright install chromium`. The runner starts its own disposable Compose stack, waits for `/health`, and signs in once. For each shot and theme, it copies that session into a new browser context, restores the demo fixtures, and selects the theme under **Appearance** in **Your profile**. Reusing the session avoids using up the per-email sign-in quota on every capture. Each browser context still has its own page state. When it finishes, the runner removes the stack and its volumes. This mode requires Docker Compose and does not use `examples/quickstart/`.

Store the disposable credentials in a private JSON file outside the repo, with permissions `0600`:

```json
{"admin":{"email":"docs@example.com","password":"choose-a-disposable-password"}}
```

```sh
pnpm shots --config /path/to/private-shots.json
pnpm shots --config /path/to/private-shots.json --page ui-backlogs
pnpm shots --no-stack http://127.0.0.1:8080 --config /path/to/private-shots.json
```

Use an isolated instance. Ordinary captures restore the seed's managed DEMO fixtures through the REST API. The seed makes retro points and Action items once. A reseed does not restore them, and a crash while it creates one can leave a duplicate. Keep the reserved `demo-fixture.json` attachment in capture steps. Restoring covers editable fixture fields, links, attachment content, ranks, sprint and capacity settings, and board settings. Append-only history and revisions, and server-relative labels, remain as they are. `SHIPLEAN_ADMIN_EMAIL` and `SHIPLEAN_ADMIN_PASSWORD` override the admin fields in the configuration. To use an existing instance, pass `--no-stack <baseUrl>`. The runner ignores other fields in a shared runtime JSON file. The runner prints the first 4 lines of a spec or seed error and never prints credentials. Do not put passwords on the command line. Set `SHIPLEAN_SHOTS_PORT` to change the loopback port of the disposable stack. The default is `18080`. `SHIPLEAN_IMAGE` overrides the stack's image. Use `--browser <executable>` or `PLAYWRIGHT_EXECUTABLE_PATH` to select a browser on hosts that cannot use the pinned Playwright download.

To check browser capture without credentials or a seed, run the public sign-in sample:

```sh
pnpm shots --no-stack http://127.0.0.1:8080 --page _sample
```

`_sample` is excluded from ordinary discovery. It skips the seed and sign-in. The public login page follows the emulated operating system theme because it has no theme control. Ordinary runs dynamically import `scripts/shots/seed.ts` and fail with a clear error if the file is missing.

Page specs export `shots: ShotSpec[]` from `scripts/shots/specs/<page>.ts` and import the common types from `scripts/shots/types.ts`. `--page` selects the exact basename, without `.ts`. Omit it to run every ordinary spec. Use globally unique names with a section prefix, such as `ui-backlogs-overview`, `start-guides-first-project`, and `work-research`. A spec name is the same as its `<Shot name>`.

```ts
import type { ShotSpec } from '../types';

export const shots: ShotSpec[] = [{
  name: 'work-ideas-feature',
  route: (ctx) => '/p/DEMO/items/' + ctx.features[0],
  // Optional: steps: async (page, ctx) => { ... }
}];
```

`SeedResult` uses item keys for its epic, feature, and story arrays, and UUIDs for `projectId`, `sprint`, and `boardId`. The array order is fixed. `features[0]` is **Guide new members through their first project**. Its goal is to help a new member create a first project and find the next action. Routes are relative to the application and start with `/`. Callbacks run after seeding. Steps wait for the visible UI state they need, and they can run again. A step that creates extra data must restore its own fixtures or use a rerunnable strategy that gives the same result on every run. Do not use fixed sleeps.

The runner waits for requests, fonts, and images before capture, and it disables screenshot animations. The browser uses UTC, English, a fixed clock for the run, and a 1440×900 viewport. Optional `clip` crops are fitted inside a 1440×900 canvas. Each theme is written to `src/assets/shots/` as a WebP file of at most 150,000 bytes. Encoding starts at quality 82 and lowers quality when needed. Very noisy captures also lose some image detail, but the file keeps its 1440×900 dimensions. Review generated images before you commit them. Screenshot assets are committed separately from this pipeline.

## Other checks and integrations

These commands name the scripts that implement them:

- `pnpm test:seed` runs `scripts/shots/seed.test.ts`.
- `pnpm check:config <product-readme-path>` runs `scripts/check-config.ts`.
- `pnpm test:config` runs `scripts/check-config.test.ts`.
- `pnpm check:site` runs `scripts/checks/run.ts`, which checks external links, mobile layout, and search.

Playwright, Sharp, and tsx are installed for capture and checks. Node's test runner is available through `tsx --test`. Install the pinned Playwright browser with `pnpm exec playwright install chromium` before you run browser checks.

`starlight-openapi` is pinned for the product's OpenAPI schema, which does not exist yet. The REST API page stays a stub until the schema exists. `astro-mermaid` and its Mermaid peer are pinned for diagram pages. Neither plugin is activated until its content exists. A diagram that a page needs can use static HTML, CSS, and SVG directly in MDX. The site maintainer makes changes to the core configuration.

## Brand assets

The mark and favicon are copied unchanged from `ShipLean/shiplean.app`. `src/styles/brand.css` maps that site's Nord Frost colors and Inter typography onto Starlight. Fonts are self-hosted through `@fontsource/inter`. Readers do not need a connection to Google Fonts.
