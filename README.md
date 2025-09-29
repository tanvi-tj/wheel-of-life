# wheel-of-life 🌀💖

A React app to *gamify your life balance* — score different domains, brainstorm +1 actions, and track them like tasks.  
Inspired by a classic therapy exercise, rebuilt with code ✨

[Reel Link](https://www.instagram.com/p/DPEBhsMktWz/)
---

## What is this?

Instead of journaling, this app lets you **visualize your life like a radar chart**.  
You rate areas like Career, Health, Fun, and Relationships, then brainstorm small +1 steps to improve them.

It’s basically **Sims IRL 🎮** — but for your actual life.

---

## Files in this repo

- `components/ChartSection.jsx` → Radar chart + export/copy/reset
- `components/BrainstormSection.jsx` → Timer + tabs + brainstorming textarea
- `components/DomainsSection.jsx` → Add/remove domains
- `components/WeeklyNotes.jsx` → To-do list with checkboxes + done section
- `utils/storage.js` → save/load state in localStorage
- `utils/helpers.js` → clamp, exportJSON, copy, generateSummary
- `constants.js` → default domains + suggestion rules

---

## How to use

### 1. Install dependencies

### `npm install`

### 2. Start the app

### `npm start`

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

- 🌀 Radar chart of your life balance
- 🎯 Rate each domain (0–10) and set targets
- 📝 Brainstorm tiny +1 actions
- ✅ To-do list with checkboxes that move tasks to "Done"
- ➕ Add/remove domains to personalize
- 💾 Auto-saves progress in localStorage
- 📤 Export JSON or copy summary

---

## Example Flow

1. Score your domains → Career: 5, Fun: 3, Relationships: 2
2. Add brainstorm actions → *“Schedule interview”*, *“Play garba”*
3. Check off completed tasks → they move to *Done ✅*
4. Remove a domain → if it’s not your focus anymore
5. Watch the chart rebalance → dopamine unlocked 🚀

---

## Inspiration

This was inspired by my therapist giving me the **Wheel of Life** exercise.  
Instead of paper, I coded it, because why not gamify healing? 💖

---