---
name: run-benchmark
description: Set up and run a parkour benchmark, where a model builds the parkour game at a chosen effort level. Covers picking the model, seeding the run folder, the exact task text to send the subagent, resume and bug-report messages, packaging, and adding the result to the hub. Use when asked to run, start, benchmark, try, resume or rerun a model or effort level ("run Opus 5.6 max", "can we try Kimi", "do the next Ultracode level up"), or to package or publish a finished run.
---

# Run a parkour benchmark

You are the orchestrator. Each run is one subagent, on one model at one effort level, building the
same game from the same brief. You start it, check it and package it. You never write or fix game code.

Runs live in the sibling repo `../parkour-bench`, not in this one. Its `ORCHESTRATOR.md` is the full
procedure: read it before the first run in a thread. **Where this skill and that file differ on the task
text, use this skill.**

## 1. Settle what to run

For each run you need:

- **Provider, model and option.** Call `orchestrator_capabilities`, using `search` because the default list
  is cut short. The effort option's name depends on the provider:

  | Provider | Option |
  | --- | --- |
  | `claudeAgent` | `effort`, plus `ultracode: true` for an Ultracode run |
  | `codex` | `reasoningEffort` |
  | `opencode` | `variant` |
  | `antigravity` | `thought_level` |
  | `pi` | `thinking` |

  If the level asked for doesn't exist, say so. Never swap in another model, level or provider silently.
- **Slug:** `<short-family>-<effort>`, with `-ultracode` on the end if it applies, such as
  `opus56-max-ultracode`. Look in `../parkour-bench/packages/` and copy the prefix that family already uses:
  Opus 5.5 is plain `opus-`, for example. A model with no effort setting gets no suffix (`haiku45`).
- **Family:** the display name, spelled exactly as in the family's other manifests, or the hub splits it
  into two cards. If an endpoint serves a dated snapshot, find out which one and name it, as in
  `DeepSeek V4.1 Flash 1214`.

Check that the slug isn't already packaged or running. Start only the runs the user asked for: high-effort
and Ultracode runs can take hours and use a lot of quota. For a model that hasn't been used before, start one
run and see that it gets going before starting the rest.

Limits on runs at once: OpenCode Go 2, Grok 1, Codex and Claude 5. OpenRouter costs real money, so ask first.

## 2. Seed the folder

```bash
cd ../parkour-bench
node tools/new-run.mjs <slug>
```

This creates `runs/<slug>/` with `prompt.txt` and `reference/`. It keeps anything already there, so to start
a run over, first move the old folder to `runs/_stopped/<slug>-<reason>-<date>`. Otherwise the model
inherits the old attempt.

## 3. Send the task

The script prints a task text, but it lacks the originality paragraph and the Ultracode line. Send this
instead, replacing `<RUN_DIR>` with the folder's absolute path (such as `G:\scripts\parkour-bench\runs\<slug>`):

```text
Your working folder is <RUN_DIR> (an absolute path; do all work there, and do not touch any other folder).

Using <RUN_DIR>\prompt.txt create a game.

Two reference images are attached as files; open and look at them before you start:
- <RUN_DIR>\reference\ref-1-zipline.png
- <RUN_DIR>\reference\ref-2-rooftop.png

Make it an original game with its own name, art and course. Keep the inspiring game's name and its feature names out of anything a player sees.

Testing constraint: Never take desktop focus or capture real mouse or keyboard input. Use only headless tests with pointer lock simulated before navigation and fullscreen and keyboard lock disabled. Skip browser tests if you cannot isolate them. Keep normal controls in the game.
```

**Ultracode runs only:** add this paragraph just before "Testing constraint". Without it, a model can read
"sub-agent" as a ban on workflows and build the game alone, which makes it a plain run under the wrong label.

```text
Ultracode is on for this run. Use workflows and subagents as you normally would with Ultracode; being started as a delegated task does not restrict that.
```

Send nothing else. No tips, no warnings about bugs seen in other runs, no summary of the brief, no mention
of the benchmark or other models' games. Every model has to get the same text for the comparison to be fair.

Start it with `delegate_task` (not the native `Agent` tool, which can't set these options):

```json
{
  "clientRequestId": "parkour-<slug>-<YYYY-MM-DD>",
  "title": "parkour-bench: <Family> <effort>",
  "role": "implementation",
  "mode": "async",
  "target": {
    "providerInstanceId": "claudeAgent",
    "driverKind": "claudeAgent",
    "model": "claude-opus-5-6",
    "options": { "effort": "max", "ultracode": true }
  },
  "task": "<the text above>"
}
```

Leave out `ultracode` for a plain run. A second attempt on the same day needs a new `clientRequestId`
(add `-r2`). Note each run's slug, `taskId` and `childThreadId`, then end your turn. A notification arrives
when a run finishes, so don't poll.

## 4. If it stops early

- **Failed within seconds** (`unknown provider`, `not available for this API key`, `insufficient funds`,
  privacy or region setting): it's an account or gateway problem. Report the exact error and model ID. Don't
  retry, and don't switch provider.
- **Cut off partway** (rate limit, quota, outage): once it has cleared, send this to the same child thread
  with `t3_thread_send`, mode `auto`. T3 may resume it by itself, so check first. A resume is not a fix round.

  ```text
  The run stopped on <a rate limit>, not on anything in your work. Continue where you left off in <RUN_DIR>. Nothing about the task has changed: same folder, brief and testing constraint as before.
  ```

  For Ultracode, add: `First check which of your agents finished and what they left on disk, then redo only
  what is missing. Ultracode workflows and subagents are still allowed.`

## 5. Check and package

1. Search the run's own source (not `node_modules`, `dist`, `prompt.txt` or lockfiles) for the inspiring
   game's name and feature names. One that a player can see is a bug to send back.
2. For Ultracode, confirm from the report or thread that it really used workflows or subagents.
3. Package it from `../parkour-bench`. Take the title from the game's own menu, and keep the blurb factual
   and at most 90 characters:

   ```bash
   node tools/package-run.mjs --slug <slug> --family "<Family>" --model <model-id> \
     --provider <provider> --effort <effort, or effort-ultracode, or default> \
     --title "<title>" --blurb "<blurb>" --start "<start button regex>"
   ```

   If the build fails with `vite:html-inline-proxy`, that's a path-casing problem in the harness. Rerun it
   from PowerShell in `G:\Scripts\parkour-bench`.
4. Look at every screenshot, and at sprint frames every 0.5 s for at least 6 s. The two standard sprint shots
   miss fall-and-respawn loops. Use only the headless wrapper `tools/test-browser.mjs`, and a free port, since
   other runs may be serving their own games.
5. Record the verdict and validate:

   ```bash
   node tools/verdict.mjs <slug> --grounded true --moves true --notes "<what you saw>"
   node tools/validate-package.mjs <slug>
   ```

### Bug report to the subagent

If it won't build, throws errors, or the player can't stand or move, send this to the same child thread.
Allow at most 2 rounds, recording each with `verdict.mjs <slug> --fix "<what was wrong>"`, then package it as
`--status partial`. Describe what you saw; don't design the fix.

```text
Fix round <1> of 2. I played the production build (`npm run build`, then served `dist/`) in headless Chrome with pointer lock simulated. <What you did, with keys and timings.>

<What happened, with timestamps and the exact error text. What should have happened.>

Please find and fix the cause. Before you finish, check it yourself in a headless test of the production build: <the specific thing that must now work>.

The same rules as before apply. Work only in <RUN_DIR>. Use only headless tests with pointer lock simulated before navigation, and with fullscreen and keyboard lock disabled. Never take desktop focus or capture real mouse or keyboard input. Don't leave a dev server running when you finish.
```

## 6. Publish, only if the user has asked for it

Deploying changes the public site. Without a clear go-ahead in this thread, stop after packaging and offer it.

1. In `../parkour-bench`, commit `packages/<slug>` only, and push. The hub's entries point to that repo.
2. In this repo: `git pull`, then `node scripts/ingest.mjs ../parkour-bench/packages/<slug>`.
3. Update the hub's data:
   - `README.md`: the table row.
   - `mechanics.mjs`: slide, lean and zipline, read from the game's code.
   - `costs.mjs`: tokens at public API prices, including subagents, resumes and fix rounds. Leave it out if
     the usage isn't known.
   - `releases.mjs`: a sourced release date, for a new model.
   - `companies.mjs`: `lines`, for a new model family.
4. Commit and push **before** deploying, because the build stamps the current commit into `/version.json`.
   Then run `npm run deploy -- --message "Add <Family> <effort>"`.
5. Check that `https://parkour.cubityfir.st/version.json?t=<random>` shows the new commit, and that the live
   game starts and moves. New files can fail for a moment right after a deploy, so retry before worrying.

## Report

For each run, give the game's title, whether it's complete, partial or failed and why, what you saw, any fix
rounds, and the link or package path. Say plainly what wasn't tested.
