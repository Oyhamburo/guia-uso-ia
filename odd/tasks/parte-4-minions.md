# Parte 4 · Orquestador y minions

Adds Part 4 right after Part 3 (Engram): the orchestrator + minion subagents pattern, as three technical levels plus a final practice (game, then quiz).
Branch: `feat/parte-4-minions` (from `main` 8550519). Spanish (Rioplatense) content, dinosaur style, same patterns as Parts 2 and 3. Base material: the abandoned "La manada" Part 3 (`feat/parte-3-manada` at 3799fd2), moved to `parte-4/` and reoriented to the minion pattern.

## Specs

- **S1 · Topic.** User: "terminado emgram, seguimos con otro tema. Seria patron de orquestacion minion". User choice: "Orquestador + minions (subagentes)" = "Un agente principal reparte tareas chicas y acotadas a subagentes, que vuelven con resultados para que él los integre (como trabajo con Gentle o Claude Code)."
- **S2 · Placement.** User: "continua al terminar engram". Part 4 follows Part 3: Part 3's final "Próxima expedición" aside points to Part 4, the map adds the Part 4 stops after "Memoria entre sesiones", the header/layout know `parte-4`, the README lists it.
- **S3 · Structure (from La manada, decided under L3).** Routes `parte-4/nivel-1/`, `parte-4/nivel-2/`, `parte-4/nivel-3/`, `parte-4/practica/`; `parte-4/` redirects to nivel 1. Practice = "Armá la manada" game (drag/tap, no score, `game:complete`) then a quiz with the current `TechnicalQuiz` API.
- **S4 · Minion pattern content.** The levels must name and explain the pattern: a thin orchestrator that keeps the thread with the person; minions are short-lived subagents with a fresh context, one narrow task, limited tools and a condensed result; the handoff is by reference (the minion only knows what you pass it); parallel only for independent work; evidence before trusting a result; when not to delegate; the person keeps the final decision. Only verifiable tool facts (Claude Code subagents in `.claude/agents/`, own context, own tools, optional model).
- **S5 · House style.** "divertida, muy visual, con poco texto, gráficos y dinosaurios/avatares". Games keep drag plus an accessible tap/click/keyboard alternative. Presentation mode keeps navigating. `npm run build` (astro check + build) passes with 0 errors.

## Tasks

| ID | Specs | Route | Status | Commit |
| --- | --- | --- | --- | --- |
| T1 | S2, S3 | inline: restore La manada files under `parte-4/`, `src/data/part4.ts`, wiring (map, header, layout, Part 3 aside, README), quiz API | done (build: astro check 55 files 0/0, 23 pages) | see git log |
| T2 | S1, S4, S5 | inline: reorient levels 1-3, practice, game copy and quiz to the minion pattern | done (build 0/0, 23 pages; quiz 12 questions) | see git log |
| T3 | S5 | inline: build + visual check, evidence in Log | done (see L5) | see git log |

## Log

- **L1** (user, original request): "Quiero continuar armando ia aventuras de dinosaurios"
- **L2** (user): "la de emgram" → Part 3 Engram on `main` is the base; the uncommitted "Misión Sirenas" rework on `feat/parte-3-manada` was stashed (`stash@{0}`), not discarded.
- **L3** (user): "terminado emgram, seguimos con otro tema. Seria patron de orquestacion minion"; placement "continua al terminar engram". Per the earlier standing instruction (parte-3-manada L4: decide autonomously in super yolo), structure and content are decided without more questions.
- **L4** (routing): the `gentle-ai-explore` launch was rejected ("Foreign repository launch requires an interactive parent session") because the clone is outside the session workspace, so mapping and writing were done inline; the context backstop could not delegate for the same reason. Level 2's "Caso real" tells this honestly.
- **L5** (evidence): `npm run build` → astro check 55 files, 0 errors, 0 warnings; 23 pages. In-app browser on `astro preview`: nivel-1 renders the new "La vida de un minion" section and presentation mode moves 2/7 → 3/7 onto it; home map shows A1–A3 + ★ Práctica in purple after M (A1 label shortened to "Orquestador" after it touched M's label at 1157px); practice game accepts tap card + tap "Explorer" with the right feedback; quiz loads 12 questions with the "Tipos de minion" topic. Headless Chrome 390px: mobile trail continues M → A1 → A2 → A3 → ★; right-edge label clipping at 390px predates this branch (also in Part 1). Fixed a duplicated "· Expedición IA" in the practice title. Not checked: full game run to the end, every quiz answer. Commits: 1826d27 (T1), e099ea6 (T2), then this fix and doc. ~1.2k authored lines (mostly restored La manada material); delivery shape is the user's choice. Not pushed.
