# Team plan — who presents what

One presentation, **Waterfall & V-Model vs Agile**: 17 slides, 4 speakers, about **15–16 minutes** (≈ 4 min each).
The slides don't show who presents, so use this table to know when it's your turn.

| Speaker | Slides | Topic | Time |
|---|---|---|---|
| **Member 1** | 1 → 4 | Title, roadmap, "bridge vs app" hook, the Waterfall model | ~3.5 min |
| **Member 2** | 5 → 8 | Waterfall in practice (Gantt), Waterfall strengths & limits, the V-Model, V-Model strengths & limits | ~4 min |
| **Member 3** | 9 → 12 | Cost of change, Agile Manifesto, how Agile works, value over time | ~4 min |
| **Member 4** | 13 → 17 | Numbers, big companies, comparison table, decision helper, conclusion | ~4.5 min |

**What the teacher asked for, and where it is:**

| Requirement | Slides |
|---|---|
| Waterfall cycle (cycle en cascade) | 4–6 |
| V-cycle (cycle en V) | 7–8 |
| vs Agile methods | 9–15 |
| Strengths and limits of each approach | 6, 8, 12–15 |
| When to choose which | 16–17 |

---

## Controls during the talk

| Key | Action |
|---|---|
| `→` / `Space` / `PageDown` | Next slide (works with presentation clickers) |
| `←` / `PageUp` | Previous slide |
| `N` | Show/hide **speaker notes** (the script for the slide) |
| `O` | Overview of all slides (click one to jump to it) |
| `F` | Fullscreen |
| `Esc` | Back to the home page |

**Presenting online:** whoever shares their screen presses `F`. Each slide has its own link (for example `…/#/classic/9` opens slide 9), so each speaker can jump straight to their first slide.

**Interactive slides — practise them before the talk:** slide 9 (click the cost bars), slide 12 (toggle the curves), slide 14 (open 2–3 company cards), slide 16 (click the scenarios).

---

## Member 1 — Intro & Waterfall (slides 1–4)

1. **Title.** Welcome the audience and introduce the team. "We compare plan-driven methods with Agile. The goal isn't to crown a winner — it's to know when each one fits."
2. **Roadmap.** Five parts: classic models, cost of change, the agile mindset, real results, how to choose.
3. **Bridge vs app.** Ask the room: *would you build a bridge like a mobile app?* A bridge has fixed requirements and can't be delivered in halves, so you plan everything. An app is uncertain and can ship in small pieces. "The project decides the method."
4. **Waterfall.** Five phases in strict order. Each phase is signed off and produces a document. Royce described it in 1970 and already warned that the purely sequential version is risky. Main consequence: the customer only sees software at the end. → *hand over to Member 2.*

## Member 2 — Waterfall in practice & V-Model (slides 5–8)

5. **Gantt example.** An illustrative 12-month payroll project. Development starts in month 5 and users see the product in month 11. A rule change in month 6 means going back to design, which costs time and money.
6. **Waterfall strengths & limits.** Strengths: structure, predictable budget, documentation. Limits: late feedback, expensive change, late testing, big-bang risk. Best fit: short projects with a frozen scope.
7. **V-Model.** The left side defines, the right side tests, and each level has a pair. Tests are written *at the same time* as the requirement (the brakes example).
8. **V-Model strengths & limits.** Traceability and certification, but rigid and heavy. Used in cars (ISO 26262), aircraft (DO-178C), medical devices (IEC 62304) and railways (EN 50128). → *hand over to Member 3.*

## Member 3 — Cost of change & the agile way (slides 9–12)

9. **Cost of change.** Click Requirements and then Production: 1× → 100×. Classic models get their feedback in the expensive zone. "That's the problem Agile solves."
10. **Agile Manifesto.** Written in 2001 in Snowbird, Utah, by 17 practitioners: 4 values and 12 principles. Read the 4 values. The right side still matters, just less.
11. **How Agile works.** Sprints of 1–4 weeks, each ending with working software. Example: a food-delivery app. Scrum, Kanban and XP are frameworks that apply these ideas.
12. **Value over time.** Toggle the curves. Waterfall delivers zero value until month 12; Agile delivers value from month 1. Read the 5 key improvements on the right. → *hand over to Member 4.*

## Member 4 — Results & when to choose (slides 13–17)

13. **Numbers.** CHAOS Report 2015 (about 10,000 projects). Agile: 39% succeeded and 9% failed. Waterfall: 11% succeeded and 29% failed. So Agile was 3.5× more likely to succeed and 3× less likely to fail.
14. **Companies.** Click ING, Microsoft and the FBI (plus Amazon if there's time). Lesson: Agile is a change of culture, not just tooling.
15. **Comparison table.** Go through the rows quickly. Predictive vs adaptive is the core difference.
16. **Decision helper.** Live demo: startup app → Agile, pacemaker → V-Model, small fixed-spec site → Waterfall. Then flip one toggle to show the result change.
17. **Conclusion.** No silver bullet. Stable and critical projects → classic models; uncertain and fast projects → Agile; hybrids are common. Thank the audience and take questions.

---

## Likely questions (and short answers)

- **"Is Agile always better?"** No. Safety-critical, regulated or fixed-scope projects often fit Waterfall or the V-Model better. Context decides.
- **"What's the difference between Waterfall and the V-Model?"** Both are sequential, but the V-Model plans a matching test level for every design level from the start.
- **"Can Agile work with a fixed budget?"** Yes. Fix time and cost and let the scope flex: the customer picks the most valuable features first.
- **"Does Agile mean no documentation?"** No. It means *just enough* documentation; working software is the main measure of progress.
- **"What is a hybrid approach?"** For example, plan and contract the project the classic way, then build it in sprints ("Water-Scrum-Fall").
- **"Is the CHAOS report reliable?"** It's widely cited but debated (self-reported data, its definition of "success"). Treat it as a trend, not an exact number.

## Sources

- W. Royce, *Managing the Development of Large Software Systems*, 1970
- *Manifesto for Agile Software Development*, agilemanifesto.org, 2001
- B. Boehm, *Software Engineering Economics*, 1981 (cost-of-change curve)
- Standish Group, *CHAOS Report 2015*
- ING agile transformation: McKinsey interview, *ING's agile transformation*, 2017
- FBI Sentinel: U.S. DOJ Office of the Inspector General reports, 2010–2012
- Amazon deployment frequency: J. Jenkins, *Velocity Culture*, O'Reilly Velocity Conference, 2011
- Spotify model: H. Kniberg & A. Ivarsson, *Scaling Agile @ Spotify*, 2012
