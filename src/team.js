// Team names and parts. Not shown on the slides right now (the home-page team list is commented out in App.jsx).
// Who presents which slides is in TEAM_PLAN.md.
export const TEAM = [
  { name: 'Member 1', part: 'Intro & the Waterfall model (slides 1–4)', color: '#f5a524' },
  { name: 'Member 2', part: 'Waterfall in practice & the V-Model (slides 5–8)', color: '#a78bfa' },
  { name: 'Member 3', part: 'Cost of change & the agile way (slides 9–12)', color: '#34d399' },
  { name: 'Member 4', part: 'Results, comparison & when to choose (slides 13–17)', color: '#22d3ee' },
]

export const initials = (name) =>
  name.split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
