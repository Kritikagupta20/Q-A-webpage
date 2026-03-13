# Interactive Q&A Webpage

An FAQ-style webpage where answers toggle visibility when questions are clicked.
Built with semantic HTML, CSS transitions, and Object-Oriented JavaScript.

---

## File Structure

```
├── index.html   — Markup structure of the Q&A page
├── style.css    — Styling for layout, visibility, and animations
├── script.js    — JavaScript logic with OOP and interactivity
└── README.md    — This file
```

---

## How to Run

1. Download or clone all four files into the same folder.
2. Open `index.html` in any modern web browser.
3. No build tools or dependencies required.

---

## Features

- **Semantic HTML** — uses `<main>`, `<header>`, `<footer>`, and `<div>` elements with ARIA attributes.
- **Answers hidden by default** — controlled via `max-height: 0` in CSS.
- **Smooth transitions** — CSS cubic-bezier transitions handle expand/collapse.
- **Visual cues** — a `+` icon rotates into `×` when an answer is open.
- **Keyboard accessible** — questions are focusable and respond to Enter/Space.
- **OOP design** — all Q&A logic lives inside the `QATerm` class.

---

## OOP Design: `QATerm` Class

| Member            | Type     | Description                                      |
|-------------------|----------|--------------------------------------------------|
| `question`        | Property | Stores the question text                         |
| `answer`          | Property | Stores the answer text                           |
| `isOpen`          | Property | Tracks open/closed state (boolean)               |
| `toggle()`        | Method   | Flips `isOpen` and calls the update methods      |
| `updateVisualCue()` | Method | Updates the `+` / `×` cue icon                  |
| `updateVisibility()` | Method | Adds/removes the `.open` CSS class             |
| `render()`        | Method   | Builds and returns the DOM element for this item |

Instances are stored in the `qaTerms` array and dynamically rendered with `.forEach()`.
