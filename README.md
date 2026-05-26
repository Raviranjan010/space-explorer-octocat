# Space Explorer Octocat 🚀

> An original Octocat variant for the GitHub Drawing Contest.

**Mission designation:** `OCTOCAT-1`  
**Orbital altitude:** 408 km  
**Status:** nominal

---

## What is this?

A fully hand-coded, custom Octocat variant imagining GitHub's mascot as an astronaut drifting in deep space. Every shape — helmet, tentacles, suit, planets, stars — is drawn in raw SVG. No image editors, no AI generation tools, no external graphics libraries.

The interactive web page adds:
- A procedural twinkling star field (Canvas)
- Floating animation with mouse parallax — grab and toss the Octocat
- Live HUD telemetry (O₂ drifts slightly over time)
- Scroll-triggered section reveals

## Design details

| Feature | Detail |
|---|---|
| Eight tentacles | Each star-tipped, floating in zero gravity |
| EVA suit | White suit with shoulder grip handles |
| Mission patch | GitHub logo in black & white on the chest |
| Life support panel | Shows O₂, altitude, temperature readings |
| Helmet | Sealed bubble helmet with visor glare |
| Freckles | Because every Octocat needs freckles |
| Background | Deep space: ringed purple planet, blue moon, hand-placed stars |

## Technologies

- **SVG** — all artwork is raw SVG paths and shapes
- **HTML5** — semantic structure
- **CSS3** — keyframe animations, grid, custom properties
- **Vanilla JavaScript** — Canvas star field, parallax, IntersectionObserver

No frameworks. No build tools. No dependencies. Just a browser.

## File structure

```
space-explorer-octocat/
├── index.html          ← interactive showcase page
├── assets/
│   └── octocat.svg     ← the artwork (submit this file)
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## View locally

Just open `index.html` in any modern browser. No server needed.

```bash
git clone https://github.com/YOUR_USERNAME/space-explorer-octocat
cd space-explorer-octocat
open index.html
```

## Inspiration

Drawn from the ISS orbit (408 km), NASA EVA suit design, and the original Octodex. The tentacle star-tips reference bioluminescent deep-sea creatures — because space and the ocean are both vast, dark, and full of things we haven't found yet.

---

*Created for the [GitHub Octodex Drawing Contest](https://octodex.github.com/) · Hand-coded with love and mild spaceflight anxiety*
