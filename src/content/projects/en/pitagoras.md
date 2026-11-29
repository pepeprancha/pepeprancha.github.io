---
title: Pitágoras
tagline: A study app that plans what to learn next and adapts reviews to what you forget.
year: 2026
role: Creator
status: Prototype v0.6
field: Education
stack: [React, TypeScript, Node.js, Supabase, Claude API, KaTeX]
links: []
video:
  src: /video/pitagoras-demo.mp4
  poster: /video/pitagoras-demo-poster.jpg
order: 2
brand:
  bg: '#F8FAFC'
  fg: '#0F172A'
  muted: '#475569'
  accent: '#2563EB'
  font: jakarta
  wordmark: Pitágoras
  logo: ../../../assets/brands/pitagoras/mark.svg
  art: screenshot
  screenshot: ../../../assets/brands/pitagoras/screen.png
---

## Why I built it

Pitágoras started in September 2026 as a planner for my own engineering courses; its first name was "Pitágoras Engenharia". Most study tools either store notes or quiz flashcards. I wanted one that answers two questions: what should I study now, and how do I know I actually learned it? Later it opened up to any subject, from high school to university.

## How it works

Pitágoras turns any subject into a plan and walks you through it one session at a time.

- **Today** suggests the next session from your plans, picking up where you stopped.
- **Subjects** turn a topic, your own material (PDFs, photos, notes) or both into a plan, with sessions scheduled around your real availability. AI suggestions only enter the plan after you accept them.
- **Lessons** go through four stages: understand, apply, your own attempt, and consolidate. A tutor is available on every screen, and math is rendered properly.
- **Agenda** shows planned, done and overdue sessions. Rescheduling previews every change before saving and never moves what you already completed.

![Pitágoras home screen](../../../assets/brands/pitagoras/screen.png)

## The hard part

Deciding what counts as evidence that you learned something. A correct answer you produced is strong evidence. Picking the right multiple-choice option is weaker, because it could be a guess. Saying "I remembered" is weaker still, and "I didn't remember" should pull the topic back. So every answer carries a weight, mastery moves slowly, a single right answer is never "mastered", and reviews come back on a schedule driven by your real history: a mistake or a "didn't remember" returns the next day, "partly" within two days. No machine learning, no rule per subject, just one evidence model shared by the app and the server.

## Where it is now

Version 0.6 runs locally. It has 141 automated checks, a pipeline that reads PDFs and images (with OCR) into a subject, and it was tried on three very different subjects: Calculus, Japanese and Anatomy. Accounts, sync between devices and a public release are next.
