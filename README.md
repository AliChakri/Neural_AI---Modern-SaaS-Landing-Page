# NeuralAI Landing Page

A modern, animated landing page for an AI automation SaaS. Built with **React**, **Tailwind CSS**, **Framer Motion** and **Lenis**, with a dark/light theme and motion designed around the product story: *describe the work, NeuralAI runs it.*

## Tech stack

- React + Tailwind CSS
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- Lucide React for icons
- Fonts: Bricolage Grotesque (headings), Manrope (body)

## Design system

- **Palette:** deep ink background with an iris accent and a mint "signal" colour. No purple-pink gradients.
- **Theming:** dark and light themes run from CSS variables (`--bg`, `--surface`, `--text`, `--muted`, `--line`, `--accent`, `--signal`). The theme is set with `data-theme` on `<html>`.
- **Layout:** left-aligned editorial headings, joined bordered grids, and one visual per card instead of repeated gradient boxes.
- **Details:** subtle dot grid, film grain overlay, pointer-following border highlights on cards.
- **Accessibility:** keyboard-focusable controls, ARIA labels and states, `prefers-reduced-motion` support.

## Sections and animations

| Section | Design | Animation |
| --- | --- | --- |
| **Loader** | Full-screen counter with status text | Percentage counts to 100, then the screen lifts away like a curtain |
| **NavBar** | Floating pill with dropdown and full-screen mobile menu | Shrinks on scroll, sliding hover indicator, active-section highlight, magnetic CTA, circular reveal for the mobile menu |
| **Hero** | Giant headline plus a live workflow stage | Masked line reveal, cursor-following glow, a prompt that types itself and builds a workflow node by node with data packets travelling between them, count-up stats |
| **Features** | Bento grid with a unique visual per card | Drawing learning curve, growing speed bars, staggered compliance checks, pulsing route map, infinite marquee |
| **How it works** | Step list with a live preview panel | Auto-advancing steps with progress line, animated visual for each step |
| **Integrations** | Joined tile grid | Two partner marquees scrolling in opposite directions |
| **Use cases** | Industry list with a detail panel | Sliding selection bar, animated panel transitions |
| **Security** | Sticky intro with feature grid | Live audit log that streams new entries |
| **Pricing** | Three plans, featured plan inverted | Sliding Monthly/Annual toggle, prices count between values |
| **Stats** | Joined grid of large numerals | Count-up on scroll |
| **Testimonials** | Large quote with customer tabs | Direction-aware slides, autoplay progress line, pause/play |
| **FAQ** | Sticky search and filters, accordion | Smooth expand and collapse, animated category pill, live filtering |
| **CTA** | Large closing panel | Masked headline reveal, cursor-following glow |
| **Footer** | Newsletter, links, socials | Inline signup confirmation, outlined wordmark |

Global: scroll progress bar, smooth scrolling with animated anchor links, staggered scroll reveals.

## Getting started

```bash
npm install
npm install framer-motion lenis lucide-react
npm run dev
```

## Project structure

```
src/
├── App.jsx              # Loader + page mount
├── LandingPage.jsx      # Theme, smooth scroll, scroll progress
├── landing.css          # Theme tokens, fonts, shared effects
└── Components/
    ├── NavBar.jsx  Hero.jsx  Features.jsx  HowItWorks.jsx
    ├── Integrations.jsx  UseCases.jsx  Security.jsx  Pricing.jsx
    ├── Stats.jsx  Testimonials.jsx  FAQ.jsx  CTA.jsx  Footer.jsx
    └── Magnetic.jsx  SectionHead.jsx  CountUp.jsx   # shared helpers
```

## Customizing

- **Colours and fonts:** edit the tokens at the top of `src/landing.css`.
- **Copy and data:** each section keeps its content in a constant at the top of its file.
- **Placeholder content:** customer quotes, metrics, partner names and contact details are sample data. Replace them before launch.

## License

MIT
