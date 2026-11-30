# Portfolio Testing & Verification Checklist — Ajay Mate

## 1. Automated Build & Compilation
- [x] TypeScript compiler check (`tsc -b`): Passed with 0 errors.
- [x] Vite production build (`vite build`): Completed in ~777ms with clean asset hashing (0 errors).
- [x] Dependency cache re-optimized (`vite --force`): Running cleanly with force refresh.
- [x] No missing Lucide exports or unsupported brand icon exceptions.
- [x] Custom SVG icons (`GithubIcon`, `LinkedinIcon`) render cleanly.

---

## 2. Responsive & Visual Layout Checks (Black & Red Editorial Theme)
- [x] **Mobile (360px – 480px)**:
  - Header collapses to compact navigation with accessible hamburger drawer and Escape key support.
  - Hero stacks vertically: introduction on red highlight block, portrait panel ("AM" typography composition), then numbered links.
  - Outlined "PORTFOLIO" background lettering scales smoothly with clamp font sizing without horizontal page scrolling.
  - Zero horizontal overflow (`overflow-x: hidden`).
- [x] **Tablet (768px – 1024px)**:
  - Introduction and portrait panel side-by-side; numbered index links below.
  - Clean two-column grid layouts in Skills and About.
- [x] **Desktop (1150px – 1440px)**:
  - Centered `max-w-[1280px]` container.
  - Three-column layout in Hero: Left (Ajay Mate bio & CTAs), Center (vivid red portrait panel with AM typography and corner brackets), Right (numbered index rows `01`, `02`, `03`).
  - Below-hero horizontal strip with quick jump links and section indicators.
  - 3-column project cards with aligned buttons and tags.

---

## 3. Interaction & Accessibility Checks
- [x] **Keyboard Navigation**:
  - Focus outlines are visible with `#FF453A` 2px ring.
  - Case study modal traps clicks inside card and closes with Close button or clicking backdrop.
  - Mobile drawer closes with `Escape` key and resets body scroll.
- [x] **Motion & Reduced Motion**:
  - `prefers-reduced-motion: reduce` resets animation durations and transitions to 0.01ms.
  - No flickering or rapid glitch animations.
  - Background effects (`BackgroundEffects.tsx`) uses `pointer-events-none` so it never intercepts clicks.
- [x] **Copy Email**:
  - Clicking "Copy Email" triggers clipboard copy and displays "Copied" feedback state.
  - Direct `mailto:` fallback link remains clickable.
- [x] **Back to Top**:
  - Working smooth scroll back to top of document.

---

## 4. Manual Review Checklist (For Ajay)
- [ ] View at `http://localhost:5173/` in desktop and mobile viewports.
- [ ] Confirm the black-and-red editorial aesthetic matches the reference styling.
- [ ] Replace placeholder GitHub / LinkedIn URLs in `src/data/portfolio.ts` with your actual handles when available.
- [ ] Provide your personal portrait photo when ready (to replace the typographic "AM" fallback in `Hero.tsx`).


---

## 5. Iteration 4 Animation & Performance Checks
- [x] **Continuous Hacker Background**:
  - Canvas renders faint scrolling hex strings, bytecode streams, and subtle red scanlines.
  - Dark gradient overlay keeps foreground text high-contrast and legible.
  - Pauses on tab blur/hidden via `visibilitychange`.
  - Pixel density capped at 1.5; throttled frame rate (~32 FPS) avoids CPU drain.
- [x] **Word-by-Word Scroll Reveals**:
  - Triggers once per element on scroll into view.
  - Completes within ~0.85 seconds.
  - Zero layout jumping/shifts (inline-block words with natural spacing).
  - Screen reader friendly: full sentence announced cleanly via `sr-only`.
  - Disables instantly and displays full text when `FX: OFF` or `prefers-reduced-motion` is active.
- [x] **Ghost Cursors**:
  - 4 subtle decorative cursors moving along paths with natural pauses.
  - Hidden on mobile (`hidden md:block`); completely hidden from screen readers (`aria-hidden="true"`).
  - Uses `pointer-events: none` so it never intercepts user clicks or buttons.
- [x] **Floating 3D Title**:
  - Layered dimensional depth with perspective and slow 10s floating motion loop.
  - Light shimmer sweep adds a metallic reflection.
  - Subtle pointer-responsive tilt enabled only on devices with fine pointers.
  - Clipped inside hero container without horizontal scrollbar overflow.
- [x] **Effects Toggle & Focus**:
  - Accessible `[FX: ON] / [FX: OFF]` button in Navbar with `aria-pressed`.
  - Project cards lift on hover (`-translate-y-1`) with red border glow.
  - Button arrows translate smoothly on hover.


---

## 6. Iteration 5 S&AI Assessment Content & Verification Checks
- [x] **Hero Section**:
  - Name: Ajay Mate.
  - Professional title matches exact specification.
  - Intro paragraph specifies Newton School of Technology, Pune.
  - 3 Buttons: "Explore My Work", "View GitHub" (`https://github.com/Ajaymate067`), "Contact Me".
- [x] **About Me Section**:
  - 4 natural paragraphs matching exact prompt text.
  - Highlights engineering mindset, boundary cases, and GitHub collaboration.
- [x] **Education Section**:
  - Newton School of Technology, Pune, Maharashtra, India.
  - B.Tech CSE (Artificial Intelligence and Machine Learning).
  - Status: First Year · Expected Graduation: 2030.
  - No invented CGPA or grades.
- [x] **S&AI Open-Source Contributions Section**:
  - Title and exact summary text present.
  - Links to original repo (`https://github.com/S-AI-Projects/algo`) and fork (`https://github.com/Ajaymate067/algo`).
  - All 10 PRs displayed:
    - [x] R61-T001: PHP 8 String Interpolation (PR #70)
    - [x] R61-T002: Left and Right Sum Differences (PR #71)
    - [x] R61-T003: Levenshtein Distance – Dynamic Programming (PR #72)
    - [x] R61-T004: Maximum-Sum Sliding Window (PR #73)
    - [x] R61-T005: Round Robin Scheduling (PR #74)
    - [x] R61-T006: Recursion Performance Comparison (PR #75)
    - [x] R61-T007: Greedy Graph Coloring (PR #76)
    - [x] R61-T008: Arguments vs Parameters (PR #77)
    - [x] R61-T009: C# Parameter Passing (PR #78)
    - [x] R61-T010: Number of Provinces (PR #79)
  - Displayed with status: "Submitted · View PR on GitHub" (no fake merged claims).
- [x] **Projects Section**:
  - [x] Project 1: VECTORVERSE – Inside the Mind of an LLM (`https://llm-pipelime.vercel.app/`, `https://github.com/Ajaymate067/LLM-pipelime`)
  - [x] Project 2: Dev Club Frontend Hackathon (`https://fronted-hackathon-dev-club.vercel.app/`, `https://github.com/Ajaymate067/Fronted-Hackathon---Dev-Club`)
  - [x] Project 3: LabelLens (`https://labellens-gy7f.onrender.com/`, NST ADYPU Hacktoberfest Hack Day, README & Slides 1–8 role, team disclaimer)
- [x] **Skills Section**:
  - 4 categories: Programming Languages, Web Development, AI and Machine Learning, Developer Tools.
  - Explicit proficiency levels: Fundamentals, Learning, Project Experience (no percentage bars).
- [x] **Achievements Section**:
  - S&AI Open-Source Contributions (10 PRs).
  - Hacktoberfest Hack Day (24–25 Oct 2026, NST ADYPU).
  - Dev Club Frontend Hackathon.
- [x] **Contact & Footer**:
  - Email: `mateajay6@gmail.com`
  - GitHub: `https://github.com/Ajaymate067`
  - LinkedIn: `https://www.linkedin.com/in/ajay-mate-7604ab322/`
  - Dynamic copyright year.
- [x] **Navigation & Responsiveness**:
  - Navbar links navigate to all 8 sections.
  - Mobile drawer closes when a link is clicked.
  - Zero horizontal scrollbar overflow.
