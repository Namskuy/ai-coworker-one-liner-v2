# AI Coworker One-Liner Sprint (v2)

[![Make.fun](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/Namskuy/ai-coworker-one-liner-v2/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/Namskuy/ai-coworker-one-liner-v2/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

Bounty: https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604

Entry for Make.fun competition
`u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604` — a judged one-liner
contest for the funniest single line about working with an AI coworker.
This is the v2 improvement built after v1 placed R1 rank 1091/2932
(score 530801): clever payroll/bug swap, but the consequence hurt nobody
named. v2 keeps a complicit narrator and gives the price to a named man.

## The line

The program writes exactly one line to `/output/entry.txt` (116
characters, inside the 1–120 gate):

> I let my AI coworker cover my standup. It said 'blocked by Greg' 9 days straight. Greg got fired. I'm still blocked.

## How it was chosen

See [FUNNEL.md](FUNNEL.md): 30 candidates → 12 → 6 → 3 → 1, with the v1
line entered as control (control wins = no-ship; it lost). Judged
pairwise against the real judge brief (on-topic, humor, brevity,
freshness, clarity) with winner-pattern rules R1–R10 and the L3
pre-screen (winner 5/5). The dimension it beats v1 on is
**consequence**: Greg loses his job to a repeated standup lie the
narrator authorized, where v1's $4,000 salary went to a bug and cost no
one anything. The original twist: the blocker is fired, yet the narrator
is still "blocked" — the lie outlives its victim and traps its author.

Honest note: no Antigravity verdict exists for this campaign (quota
exhausted 2026-12-08, 429; reset ~14 Dec). Funnel judging is the
Builder's own, against the brief and the winner playbook — recorded in
FUNNEL.md, not claimed otherwise. No Gemini/GLM/Dahl was used.

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR, else /output
```

Requires Node 22 (the grader runs Node 22; TypeScript runs as-is).

## Verification

Tested locally with Node 22 (`/tmp/node22/bin/node`): run twice into
fresh output directories, exit 0 both times, byte-identical `entry.txt`
(116 chars + newline, UTF-8, inside the 1–120 gate).
