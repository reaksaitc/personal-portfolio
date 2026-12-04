# Phase 0 — Portfolio inspection and local preparation

Inspection date: 4 December 2026 (Asia/Phnom_Penh). Workspace: `D:\personal_portfolio`.

## Outcome and scope

The application installs, passes lint and strict TypeScript checks, builds, and serves locally in development and production. The original layout, personal content, colors, and animations are preserved. Only small validation fixes, development tooling, ignore rules, documentation, and a targeted dependency security update were made.

**The independent Git reset and initial commit were completed after the owner's explicit approval.** The original Git metadata and working changes were verified and preserved outside the project before replacement. The new local repository has `main` and `develop`, with `develop` selected and no remotes or upstream tracking. No GitHub repository, push, deployment, or Vercel configuration was created.

## Stack and configuration

| Area | Observed setup |
| --- | --- |
| Runtime | Node.js 24.16.0; npm 12.0.2 on Windows |
| Framework | Next.js 16.4.6, App Router, Turbopack |
| UI | React / React DOM 19.3.0 |
| Language | TypeScript 5.9.3 from the lock file; strict checking |
| Styles | Tailwind CSS / `@tailwindcss/turbopack` 4.3.3 installed; current UI primarily uses handwritten global CSS |
| Lint | ESLint 9.39.5, flat config, Next Core Web Vitals and TypeScript rules |
| Package manager | npm, `package-lock.json` version 3; use `npm ci` |
| Backend | None: no API routes, database, authentication, or email service |
| Animation | CSS keyframes/transitions, Canvas 2D, SVG SMIL, Web Animations API, browser observers and timers |

The installed Next.js package requires Node >=20.9.0. The current Node version satisfies its engine requirement and passed the checks below. PowerShell blocks `npm.ps1`; `npm.cmd` works without changing execution policy.

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, and applies the Tailwind Turbopack loader to CSS. Both flags are valid in the installed version; its bundled docs describe them as planned to become defaults in the next major release. The current navigation uses same-page anchors, so route prefetching has little practical effect here.

`tsconfig.json` uses ES2017 output targeting, DOM/esnext libraries, bundler module resolution, the React JSX transform, no emit, incremental checks, and the Next plugin. The `@/*` alias maps to `src/*`. Next-generated route types are included. `next-env.d.ts` and `*.tsbuildinfo` are generated and ignored.

Before editing code, the installed guides for installation, TypeScript, CLI/typegen, Cache Components, and Partial Prefetching were consulted under `node_modules/next/dist/docs/`. The managed instructions in `AGENTS.md` were retained, and their generator was verified at `node_modules/next/dist/server/lib/generate-agent-files.js`.

## Directory and component structure

```text
personal_portfolio/
  AGENTS.md                 Next.js agent instructions
  README.md                 Local commands + preserved template README
  docs/phase-0-preparation.md
  package.json / package-lock.json
  next.config.ts / tsconfig.json / eslint.config.mjs
  public/
    profile.png             Existing untracked replacement asset; currently unused
    file.svg, globe.svg, next.svg, vercel.svg, window.svg
  src/
    app/
      layout.tsx            HTML shell, metadata, initial theme script
      page.tsx              Single / route; section composition + pointer background
      globals.css           Section-scoped styles, themes, breakpoints, animation
      favicon.ico
    components/
      layout/
        Navbar.tsx
        Footer.tsx
      sections/
        Home.tsx
        About.tsx
        Skills.tsx
        Experience.tsx
        Projects.tsx
        Education.tsx
        Contact.tsx
    data/
      navigation.ts
      profile.ts
      technologies.ts
      experience.ts
      projects.ts
      education.ts
      social.ts
    hooks/useReducedMotion.ts
```

`layout.tsx` is the server layout. `page.tsx` declares a client boundary and composes Navbar → Home → About → Skills → Experience → Projects → Education → Contact → Footer. All sections are imported eagerly. Seven `<section>` elements, the header, and the footer form one document; hash links scroll within `/`.

The existing working tree already moved components out of tracked `src/app/sections/` into `src/components/`, extracted data and a hook, and updated page imports. Those changes belong to the pre-existing work and were preserved. Phase 0 did not perform that refactor.

## Major features

| Feature | Implementation and behavior |
| --- | --- |
| Navigation | `Navbar.tsx` consumes `NAV_ITEMS`; sticky header, anchor links, scroll-position active section, `aria-current`, and a moving underline controlled by CSS variables. Scroll work is scheduled with `requestAnimationFrame`. `ResizeObserver` keeps the underline aligned. Mobile menu closes on selection, outside click, Escape, or desktop resizing. |
| Hero | `Home.tsx` renders identity, role, introduction, CTA links and availability information. A timer types/deletes the role strings from `ROLES`. Most hero prose is still embedded in JSX. |
| Code terminal | `PROFILE_LINES` contains arrays of class/text tokens. An effect constructs syntax-colored spans and line numbers with DOM APIs and types token text using timers. A moving cursor follows the active token. Replay button and double-click restart it. Mouse position drives eased 3D tilt and highlights using CSS variables and animation frames. No code is executed by the terminal. |
| About | Portrait, biography, facts, and interest tags are embedded in `About.tsx`. An `IntersectionObserver` adds reveal classes, and mouse movement tilts the portrait. It currently requests the missing `/profile.jpg`. |
| Technology galaxy | `Skills.tsx` flattens `SKILL_DATA`. Canvas 2D draws projected rings and an icosahedron wireframe; normal HTML buttons are projected into the same coordinate system using yaw/pitch, perspective, scale, opacity, and z-index. It is a custom 3D projection, without Three.js or WebGL. Mouse drag, horizontal touch drag, inertia, hover/selection, category filters, pause, reset, and double-click reset are supported. Icons load from pinned Devicon 2.17.0 paths on jsDelivr; letter fallbacks are available. |
| Experience | `EXPERIENCE_ENTRIES` drives timeline articles, dates, metrics, stack tags, and contribution lists. Each contribution panel has independent React state, `aria-expanded`, `aria-controls`, and an inert collapsed body. CSS grid-row transitions animate expansion; an observer reveals entries on scrolling. |
| Project cards | `PROJECTS_DATA` and `PROJECT_CATEGORIES` drive category filtering, visible counts, stacks, metrics, and independent technical-detail accordions. The first project is featured when showing all projects. Filter entry effects use `Element.animate()`. `ProjectMetric` formats numeric-leading metric strings. No live GitHub project fetching is implemented. |
| Architecture diagrams | Each project selects one of four diagram kinds. Data maps provide four SVG node icons and labels. SVG paths connect the nodes; CSS animates dashed flow and SVG `animateMotion` moves signal dots. Hover emphasizes nodes/flow. The pause control pauses both CSS motion and SVG animation timelines. These are explanatory drawings, not connections to running project services. |
| Education | Degree details partly use `EDUCATION_ENTRIES[0]`; institution markup, year progression, and three academic milestones remain hardcoded. An observer triggers entry classes, timeline-line growth, and staggered milestone arrival. Additional data entries would not automatically render. |
| Contact | `CONTACT_CHANNELS` supplies link cards. Required fields, email type, maximum lengths, message count, draft preview, and status text are implemented locally. Submission prevents navigation and prepares a draft; copy uses the Clipboard API. Nothing is sent. Direct email links use `mailto:`. A pointer-position gradient decorates the editor. |
| Footer | Reuses `NAV_ITEMS`, but duplicates identity and social URLs in JSX. Includes the existing copyright notice, entry animation, client-year snapshot, and a back-to-top button with a reduced-motion-aware scroll behavior. The server-year fallback is fixed to 2026. |

## Themes, responsiveness, animation, and reuse

The theme is stored on `<html data-theme="dark|light">`. The layout's early inline script reads `localStorage['portfolio-theme']`, defaulting to dark, to limit an initial theme flash. Navbar uses `useSyncExternalStore`, a custom `portfolio-theme-change` event, and storage events to synchronize state and other tabs. There is no automatic system-color-scheme selection.

`globals.css` is about 1,060 lines and is divided into nine numbered section styles. Wrapper IDs `part-1` through `part-9` scope otherwise common class names such as `.inner`, `.heading`, and `.accent`. `.portfolio-part { display: contents }` avoids adding layout boxes. Each section repeats its own theme variables. Current colors are charcoal/amber/orange in dark mode and warm off-white/orange in light mode. Some decoration colors and Canvas colors are literal values, so a future palette change must address those as well as variables.

Responsive rules use CSS Grid, flex wrapping, `clamp()`, relative sizes, and viewport units. Important breakpoints:

| Width | Principal change |
| --- | --- |
| <=1100px | Mobile navigation and shorter header |
| <=980px | Hero stacks vertically |
| <=850px | Skills stacks; featured project switches to vertical |
| <=800px | Contact stacks; footer becomes two columns |
| <=760px | About and education stack |
| <=720px | Projects become one column |
| <=650px | Experience dates and records stack |
| <=480px | Footer becomes one column |
| <=440/420/380px | Smaller facts, controls, skill labels, project metrics, and spacing |

CSS handles blinking cursors, flow strokes, entry effects, hover borders, and accordion transitions. JavaScript handles typing, tilts, projected skills, SVG pause, scroll tracking, and reveal observers. A shared pointer handler in `page.tsx` reveals a masked grid behind the current section; it batches updates in an animation frame and disables that decoration for coarse pointers, touch, and reduced motion.

Reusable pieces include the section components, shared navigation data, `useReducedMotion()`, data-array-driven records, and `ProjectMetric` (currently private to Projects). This is not yet a generic UI component library: repeated headings, section wrappers, and theme variables are candidates for later consolidation, after visual baselines are available.

## Personalization map for a later phase

| File | What to review later |
| --- | --- |
| `src/data/profile.ts` | Rotating roles and terminal identity/focus/education |
| `src/data/technologies.ts` | Technology categories, names, and icon paths |
| `src/data/experience.ts` | Roles, organizations, dates, contributions, and metrics |
| `src/data/projects.ts` | Projects, categories, stacks, descriptions, contributions, and diagram maps |
| `src/data/education.ts` | Degree entries; currently only the first is used |
| `src/data/social.ts` | Contact details and links |
| `src/data/navigation.ts` | Labels and section destinations |
| `src/app/layout.tsx` | Page title and description |
| Navbar / Home / About / Education / Contact / Footer | Remaining embedded template names, prose, dates, academic details, social links, and asset paths |
| `public/`, favicon, `globals.css`, Canvas drawing | Approved portrait/CV/favicon and future visual tokens |

The future Data Science, Statistics, AI, Analytics, and Engineering focus, white/violet light theme, navy/violet dark theme, academic/research content, and `reaksaitc` GitHub integration are planning context only. None was implemented or populated with invented information.

## Git inspection, preservation, and completed initialization

Initial repository state:

- Current branch: `develop`, HEAD `2792cb9` (`first correct design`).
- Local `main`: `de11fc5`, tracking `origin/main`.
- `origin`: `https://github.com/Din-Rasy/portfolio_V2.git` for fetch and push.
- Remote refs: `origin/HEAD`, `origin/main`, `origin/develop`.
- A stale `branch.develop.vscode-merge-base=origin/main` setting is present.
- Effective commit identity: `Reaksa Din <reaksa.itc@gmail.com>`.
- Existing work: modified page, deleted old section/hook paths, deleted original CV DOCX and profile JPG, and untracked replacement components/data/hook/profile PNG. These were preserved as found.

Durable backup outside the project:

```text
D:\personal_portfolio-backups\personal-portfolio-phase0-20261204-123315\
  git-metadata\         Original complete .git, including objects, refs, config, index, reflogs
  working-tree\         All original working files, including untracked and ignored files
  original-status.txt   Original porcelain Git status
  working-tree.patch    Original binary-capable tracked working-tree diff
```

All 121 Git metadata files were hash-compared with the original: no differences. `git fsck --full` on the backup completed successfully; it reported two dangling blobs, which were retained and are not repository corruption. The backup's historical objects preserve files already absent from the working tree. A temporary copy also exists under the user's Temp directory. The ignored `.phase0-backup-path` records the durable location.

No existing source file was deleted by Phase 0. Comparison against the working-tree snapshot confirmed all original working files still exist. Generated Next/type-check files changed as expected.

After explicit approval, a fresh pre-reset snapshot was created and verified:

```text
D:\personal_portfolio-backups\personal-portfolio-phase0-20261204-123315\
  approved-baseline-20261204-125253\
    working-tree\          Current source, configuration, docs, and local metadata
    source-manifest.json   SHA-256 hashes for all 39 saved working files
    pre-reset-status.txt   Original repository status immediately before reset
    git-metadata\          Verified copy of all 136 current Git metadata files
    git-fsck.txt           Successful metadata integrity-check output
    original-git-live\     Original .git directory moved intact from the workspace
```

The original 121-file backup remained intact. The current metadata contained 15 additional Git object/ref files; the refreshed backup preserved these too. Every saved working file and metadata file matched its source hash, and the refreshed Git backup passed `git fsck --full`. Dependencies, build output, and the npm cache were left in place and excluded from the source snapshot; these are reproducible generated directories.

The completed local Git operation follows the approved plan:

1. Recheck working state and refresh the backup for any later edits.
2. Move the original `.git` into the external backup, preserving it rather than deleting it.
3. Run `git init --initial-branch=main` in this workspace.
4. Review every candidate file and staged diff; exclude caches, builds, local credentials and generated files.
5. Create the root commit `chore: prepare independent portfolio baseline` using the existing identity.
6. Create and switch to `develop` from that commit.
7. Verify `main` and `develop`, an empty `git remote -v`, no `refs/remotes`, no branch upstreams, no copied origin settings, and a clean working tree.

The committed baseline contains 36 files: the current application and assets, configuration, lock file, AGENTS instructions, README, and this report. Dependencies, caches, generated output, and backup metadata are excluded. The documentation was updated to record completion; application source and asset bytes were unchanged during Git initialization. Nothing was staged in the original repository.

The fresh repository starts a new history with one root commit, `chore: prepare independent portfolio baseline`. Both `main` and `develop` point to that commit. The commit identity is `Reaksa Din <reaksa.itc@gmail.com>`. There are no configured remotes, remote-tracking branches, or branch upstreams. The working tree is clean. The original history remains available in the external backups. Provenance in this document and the original copyright notice remain part of the source. Future remotes will be decided separately by the owner.

## Ignore rules and sensitive-file review

The original rules already excluded `node_modules`, `.next`, build/export output, coverage, logs, `.env*`, PEM files, Vercel state, TypeScript caches, and `next-env.d.ts`. Phase 0 added the local npm cache, backup pointer, private-key formats/names, local `.aws`, `.ssh`, `.codex`, npm/netrc credentials, Windows metadata, and Next profiling output. Sanitized `.env.example` files can be reviewed and committed; they must contain placeholders only. The local npm cache is also excluded from ESLint traversal.

No `.env` file, committed credential file, or recognizable private-key/token signature was found in the reviewed source. Signature checks across all six reachable historical commits also returned no matches. This is a heuristic review, not a guarantee that arbitrary secrets cannot exist. Template contact information and social URLs are intentional content and remain unchanged.

Generated files and downloaded dependencies are not initial-commit candidates. The unused create-next-app SVGs were retained in accordance with the source-preservation requirement.

## Changes made in Phase 0

- Added `npm run typecheck`: `next typegen && tsc --noEmit`, following the installed CLI guide.
- Typed the contact editor query as `HTMLElement`, fixing strict pointer-event listener typing.
- Wrapped two visible `// ...` JSX text strings in expressions, fixing lint without changing displayed text.
- Improved `.gitignore` and excluded the local package cache from linting.
- Added local instructions to README while preserving the original template README text.
- Updated only the existing `cross-spawn` package version, 7.0.6 → 7.1.2, within ESLint's existing `^7.0.6` range. npm also recorded six bundled dependency entries belonging to the existing optional Tailwind WASM package; no existing package other than cross-spawn changed version.

The original audit flagged Windows command/argument injection in cross-spawn. Both advisories identify 7.1.0 as patched: [command injection advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [argument injection advisory](https://github.com/advisories/GHSA-m6qr-m48x-3xhh). Application framework and direct dependency versions were retained.

## Validation results

| Check | Result |
| --- | --- |
| Original lock-file install | Passed: 358 packages installed with `npm.cmd ci` after a network-timeout retry |
| Updated lock-file install | Passed: clean `npm.cmd ci`, 358 installed packages |
| Lint | Passed, exit 0; initially two JSX text errors, fixed |
| Type checking | Passed, exit 0; initially two pointer-listener overload diagnostics, fixed |
| Production build | Passed, exit 0; Next.js 16.4.6 Turbopack, `/` and `/_not-found` prerendered |
| Development startup | Ready in about 0.7 seconds on `127.0.0.1:3000` |
| Development HTTP | `/` returned 200; all seven section anchors and footer present |
| Production startup / HTTP | Ready in about 0.3 seconds on port 3001; `/` returned 200 |
| Production assets | Referenced CSS and all seven external script chunks returned 200 |
| Missing-route behavior | Unknown route returned 404 |
| Existing asset links | `/profile.jpg` and `/DIN_Rasy_CV.pdf` returned 404; `/profile.png` returned 200 |
| Dependency audit after update | Passed: zero reported vulnerabilities on inspection date |
| Git whitespace check | Passed |

Both temporary servers were stopped after validation; HTTP checks confirmed that ports 3000 and 3001 no longer responded.

There is no configured unit/integration/browser test suite. No test framework was added for these small preparation fixes. Browser automation host was unavailable. Automatic approval review rejected binding the unrelated signed-in Facebook browser window, so it was left untouched. Consequently, visual layout, hydration/console behavior, theme clicks, mobile interactions, and animation controls have source inspection coverage only, not completed browser interaction tests.

Environment notes: dependency fetches needed network-enabled execution and one retry; no registry configuration was changed. npm 12's `allow-remote=none` rejected the existing optional Tailwind WASM URL during the targeted lock update. The command was retried with a command-scoped `--allow-remote=all`, after checking that every resolved lock URL used `registry.npmjs.org`; no persistent setting was weakened. Installation and subsequent audit succeeded. npm warns that ESLint 9.39.5 is unsupported; its major version was retained to avoid an unrelated tooling migration. Git emits LF-to-CRLF notices under existing settings; no global Git settings were changed.

## Existing issues and licensing concerns

1. **Missing portrait:** About requests `/profile.jpg`, which was already deleted. `profile.png` is present but unused. An approved asset choice is needed in a later phase.
2. **Missing CV:** Home requests `/DIN_Rasy_CV.pdf`; no such file exists. The deleted historical document was a DOCX, not the referenced PDF. No substitute CV was invented.
3. **Template reuse rights unresolved:** no LICENSE/COPYING/NOTICE file or template license declaration was found in this working copy or the reviewed history. The existing footer says `DIN Rasy. All rights reserved.` and was retained. The GitHub connector returned 404 for the original repository, which can indicate access restrictions or unavailability; upstream license terms could not be verified. Obtain the author's applicable license or written reuse permission before publishing a derivative. GitHub explains that absent a license, default copyright restrictions apply: [GitHub licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository). Dependency licenses do not grant rights to the template's custom code or assets. No replacement license was added.
4. **Motion accessibility gaps:** Home's terminal effect continues typing when reduced motion is enabled, despite hiding replay. The galaxy consults reduced motion for easing but continues rotation/orbits and drawing. Manual pause stops simulation progress but still redraws every frame, including off-screen. These should be addressed with browser verification later.
5. **Observer lifecycle:** Education creates an IntersectionObserver without returning cleanup from its effect; development Strict Mode and future remounts merit a small lifecycle fix in a later phase.
6. **Contact fallback mismatch:** clipboard failure reports that the draft was selected, but the code does not select it. Sending email remains intentionally unconnected.
7. **Maintenance coupling:** identity and academic content remain duplicated in JSX; education only consumes its first data entry; themes repeat across sections with literal decoration colors. Footer's server-year fallback is fixed to 2026 and does not subscribe to calendar changes.
8. **External icon dependency:** skill logos need jsDelivr access; fallbacks exist, but individual logo availability and appearance have not been browser-verified. Included brand assets may have their own terms.

## Local commands

From PowerShell:

```powershell
Set-Location D:\personal_portfolio
npm.cmd ci --cache .npm-cache
npm.cmd run dev -- --hostname 127.0.0.1
```

Visit `http://127.0.0.1:3000`. Stop with **Ctrl+C** in the same terminal, then `Y` if Windows asks to terminate the batch job. Binding to loopback keeps the development server local.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1
```

For an occupied port, append `--port 3001` after the command's `--`. Production `start` requires a successful build. No `.env` values are necessary at present. Do not run `npm audit fix --force` or broad upgrades as part of this baseline.

## Recommended next steps

1. Continue local work on `develop`; the approved independent Git baseline is complete.
2. Confirm template reuse rights and required notices with the original author.
3. Establish browser screenshots in both themes at desktop, tablet, and narrow-mobile widths; verify keyboard navigation, reduced motion, filtering, accordions, galaxy controls, theme persistence, and contact drafts.
4. Resolve asset paths with approved assets and repair the documented accessibility/lifecycle issues without redesigning.
5. Plan a single source of truth for identity and academic information, then review verified personal content before personalization.
6. In a separate authorized design phase, apply Data Science content and the requested palettes, preserving the interactive features. Add project/research evidence and later decide whether GitHub integration should be static or API-backed.

Publication, remotes, CI, Vercel, hosting, and deployment remain future owner decisions.
