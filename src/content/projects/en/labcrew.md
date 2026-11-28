---
title: LabCrew
tagline: A crew of AI agents that runs the R&D cycle with cosmetic chemists.
year: 2026
role: Co-founder
status: Pilot
field: Chemistry + AI
stack: [Claude, Next.js, TypeScript, PostgreSQL, Supabase]
links: []
order: 1
brand:
  bg: '#0B1530'
  fg: '#FFFFFF'
  muted: '#A9B4CC'
  accent: '#1F5BFF'
  font: outfit
  wordmark: labcrew
  logo: ../../../assets/brands/labcrew/symbol.svg
  art: bubbles
---

## The problem

In a mid-size cosmetics manufacturer, a new product is born at the bench. A chemist writes a formula, weighs it, measures pH and viscosity, adjusts, and tries again, often for many rounds. The history of what was tried lives in spreadsheets and in people's heads, and the regulatory check against Anvisa's rules tends to come late, when a formula is already "done".

The big R&D platforms (Albert Invent, Uncountable, Coptis) are excellent, but they serve large global companies with long, expensive rollouts, and none of them covers Brazilian regulation, Portuguese and stability testing in one place. Mid-size Brazilian manufacturers are left with spreadsheets.

## How it works

LabCrew is a crew of six AI agents that works next to the chemists through the whole cycle, from the brief to the bench sheet. The agents do the work; the chemist approves every step.

1. **Goal.** The chemist sets the brief with numeric targets: pH, viscosity, cost per kg, claims.
2. **Plan.** The agents propose a concept and candidate ingredients from the company's own library, with sources.
3. **Round.** They design the formulas to test, with cost and the regulatory screening already checked.
4. **Bench sheet.** Weights, order of addition, temperatures, times and what to measure.
5. **Approve and run.** The chemist reviews, adjusts and runs it at the bench.
6. **Record.** Results go in by spreadsheet or photo.
7. **Analyze and decide.** The agents compare the samples against the targets and propose the next round, or move on to regulatory and launch.

The six agents are the Coordinator, Formulator, Experiment Planner, Quality, Regulatory and Critical Reviewer, each with its own tools: formula and cost calculation, bench sheets, results comparison, and screening against a catalog of Brazilian and European cosmetic rules.

## What I did

- **Started it alone.** In August 2026 I built the first prototype, then called Synthera: a local R&D workspace with traceable sources, real numerical tools (mass and cost, dilution, first-order kinetics, factorial design) and an experiment log. It began as a generic chemistry copilot with twelve agents.
- **Narrowed it down.** Talking to people in the industry, we cut it to one market, cosmetics, and six agents that execute real steps. The rule "the agent proposes, the chemist approves" came from that.
- **Built the platform with the team.** I created and own the main repository, where five of us work. My part has been the product flow end to end: the agent engine and its spending limit per company, the five phases from brief to launch checklist, the approval cards, the results comparison (tolerance per measurement, pH in units, replicates by average), the ingredient library, and a Researcher agent that finds substitute ingredients on the web with source, price and screening.
- **Tested it like a user.** I run the app the way a chemist would and turn what breaks into fixes, usually the same day.

## Where it is now

On November 25, 2026, the full cycle ran for the first time with a real model, driven through the browser like a chemist would: brief → formula with 11 ingredients → bench sheet with 3 samples, 7 steps and 8 measurements → results → the Quality agent picking the only sample inside the targets → screening against 1,506 Brazilian rules → launch checklist. No server or provider errors.

We are in a pilot with our first manufacturer. The number that will prove LabCrew is still ahead of us: bench rounds per approved formula, before and after.

## What's next

Run the pilot with real formulas, measure the rounds saved, and turn the first client into the second and third.
