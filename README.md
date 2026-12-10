<p align="center">
  <a href="https://bowls.dev"><img src="https://bowls.dev/opengraph-image" alt="bowls.dev" width="720" /></a>
</p>

<h1 align="center">A bowl full of good UI.</h1>

<p align="center">
  77 free, minimal, animated React components and 14 blocks from <a href="https://bowls.dev">bowls.dev</a>.<br/>
  Copy them in, make them yours. MIT licensed.
</p>

<p align="center">
  <a href="https://bowls.dev/components">Browse live demos</a> ·
  <a href="https://bowls.dev/docs">Docs</a> ·
  <a href="https://bowls.dev/pricing">Pro</a>
</p>

---

Built with **React 19**, **Tailwind CSS v4** and **Motion**. Every component is a single file you own: no wrapper package, no lock-in.

## Install

```bash
npx shadcn@latest add @bowls/jelly-button
```

That's it. Swap `jelly-button` for any component name below. Blocks start with `block-`, e.g. `@bowls/block-login`.

<details>
<summary>Getting "Unknown registry @bowls"?</summary>

Add the registry to your `components.json` once, then run the command again:

```json
{
  "registries": {
    "@bowls": "https://bowls.dev/r/{name}.json"
  }
}
```

</details>

Prefer not to use a CLI? Copy the file from [`registry/`](./registry) into your project. Each folder has the component and a `demo.tsx` showing it in use.

## Components

### Buttons

| Component | What it does |
| --- | --- |
| [Jelly Button](https://bowls.dev/components/jelly-button) | A chunky button that squashes like jelly when you press it. |
| [Pour Toggle](https://bowls.dev/components/pour-toggle) | Tip the bowl: a splash falls, and the new theme ripples out from where it lands. |
| [Spring Toggle](https://bowls.dev/components/spring-toggle) | A switch with a little squish in its step. |
| [Hold Button](https://bowls.dev/components/hold-button) | For actions that need a moment's thought: press and hold while a fill sweeps across, and it only fires once it's full. |
| [Morph Submit](https://bowls.dev/components/morph-submit) | A submit button that shrinks into a spinner while it works, then opens back out with a tick, or shakes with a cross if it fails. |
| [Border Beam Button](https://bowls.dev/components/border-beam-button) | A dark button with a comet of light running laps around its border. The beam speeds up on hover. |

### Text effects

| Component | What it does |
| --- | --- |
| [Aurora Text](https://bowls.dev/components/aurora-text) | Text filled with slowly drifting colour. |
| [Typewriter](https://bowls.dev/components/typewriter) | Types, holds and deletes a list of words, each in its own colour. |
| [404 Page](https://bowls.dev/components/not-found) | A calm 404: chunky rounded digits that lean towards the pointer, with a small blue moon orbiting the number and passing behind it. Drop your own buttons underneath. |
| [404 Terminal](https://bowls.dev/components/not-found-terminal) | A developer-tool 404: the request and its 404 response typing out line by line in a quiet terminal. |
| [404 Search](https://bowls.dev/components/not-found-search) | A helpful 404 with just a search field and a short list of popular pages. |
| [Text Scramble](https://bowls.dev/components/text-scramble) | Glyph-shuffling reveal on mount or hover. |
| [Number Ticker](https://bowls.dev/components/number-ticker) | A number whose digits roll like an odometer whenever it changes. Commas and decimals stay put. |
| [Marker Highlight](https://bowls.dev/components/marker-highlight) | Words that get swiped with a highlighter pen as they scroll into view, slightly uneven like a real marker. |
| [Shimmer Text](https://bowls.dev/components/shimmer-text) | A soft band of light that sweeps across the words, for shiny headlines or a “thinking…” label. Pure CSS. |
| [Word Roller](https://bowls.dev/components/word-roller) | One word in a sentence keeps changing: the old one rolls up and out, the new one rolls in, and the gap stretches to fit. |
| [Blur In](https://bowls.dev/components/blur-in) | Text that comes into focus word by word, or letter by letter, as it scrolls into view. |
| [Scribble](https://bowls.dev/components/scribble) | Circle, underline, box or cross out a word by hand: the pen stroke draws itself when it scrolls into view. |
| [Magnet Weight](https://bowls.dev/components/magnet-weight) | Letters swell and thicken as the cursor passes over them, like a magnet pulling on the type. Shines with variable fonts. |
| [Roll Hover](https://bowls.dev/components/roll-hover) | Hover and each letter rolls up and away while a fresh copy rolls in from below, one after another. Made for nav links and buttons. |

### Backgrounds

| Component | What it does |
| --- | --- |
| [Fade Grid](https://bowls.dev/components/fade-grid) | A hairline grid that fades out towards the edges and drifts very slowly behind your hero. |
| [Pulse Rings](https://bowls.dev/components/pulse-rings) | Hairline rings that ripple slowly out from the centre, like a quiet radar behind your content. |
| [Pixel Trail](https://bowls.dev/components/pixel-trail) | The cursor paints chunky pixels onto a hidden grid, cycling through colours, and each one fades like a retro screen. A sprite paints on its own when you're away. |
| [Silk Waves](https://bowls.dev/components/silk-waves) | Dozens of fine threads rippling like a sheet of silk in a breeze, shading from one colour to the next. They part around the cursor. |
| [Ripple Dots](https://bowls.dev/components/ripple-dots) | A dotted grid like a still pond. Moving drops pebbles in it, and rings of swelling dots spread out and fade. |
| [Warp Stars](https://bowls.dev/components/warp-stars) | A starfield flying towards you. Press and hold to jump to warp speed and watch the stars stretch into streaks. |
| [ASCII Field](https://bowls.dev/components/ascii-field) | A drifting field of characters, like weather drawn in a terminal. The cursor carries a lens that lights up the text under it. |
| [Life Grid](https://bowls.dev/components/life-grid) | Conway's Game of Life as a background: gliders, blinkers and still lifes that evolve on their own, and you can draw new life with the cursor. |
| [Dot Grid](https://bowls.dev/components/dot-grid) | A quiet dotted background that wakes up around the cursor. |

### Cards

| Component | What it does |
| --- | --- |
| [Mac Window](https://bowls.dev/components/mac-window) | A macOS-style window with real traffic lights: symbols appear on hover, close fades it out, minimise tucks it into a pill, and zoom grows it to fill the space. |
| [Flip Card](https://bowls.dev/components/flip-card) | Click to flip it over in 3D and see the back. |
| [Swipe Deck](https://bowls.dev/components/swipe-deck) | A pile of cards you drag and throw left or right. Each one tucks back in at the bottom of the pile. |
| [Ticket Stub](https://bowls.dev/components/ticket-stub) | A paper ticket with a perforated stub. Drag the stub down to tear it off, and a new one slots back in. |
| [Expand Card](https://bowls.dev/components/expand-card) | A row of cards that grow smoothly into a full panel when clicked, and shrink back into place when closed. |
| [Tilt Card](https://bowls.dev/components/tilt-card) | A card that tilts in 3D to follow the pointer. |

### Navbars

| Component | What it does |
| --- | --- |
| [Pill Navbar](https://bowls.dev/components/pill-navbar) | A full-width navbar that gathers itself into a floating, blurred pill once you scroll, and spreads back out at the top. |
| [Hover Navbar](https://bowls.dev/components/hover-navbar) | A navbar where one soft highlight glides after the cursor from link to link, and the current page keeps a dot. |
| [Mega Navbar](https://bowls.dev/components/mega-navbar) | A Stripe-style navbar: one dropdown glides between menus, morphing its size while the content slides in from the side. |
| [Autohide Navbar](https://bowls.dev/components/autohide-navbar) | Slips out of the way when you scroll down to read and slides back the moment you scroll up, with a progress line. |
| [Tab Bar](https://bowls.dev/components/tab-bar) | A mobile app's bottom tab bar: a bubble slides to the tab you tap, the icon hops and its label appears. Badges bounce in. |

### Navigation

| Component | What it does |
| --- | --- |
| [Breadcrumb Trail](https://bowls.dev/components/breadcrumb-trail) | Breadcrumbs that stay tidy on deep pages: the middle folds into a … menu, and a soft highlight slides under each crumb. |
| [Stepper](https://bowls.dev/components/stepper) | Progress through a multi-step flow: the line fills as you advance, finished steps get a drawn tick and the current one pulses. |
| [Sliding Tabs](https://bowls.dev/components/sliding-tabs) | Tabs with a pill that glides between them, and a panel that slides in from the side you're moving towards. |
| [Stretch Dots](https://bowls.dev/components/stretch-dots) | Pagination dots for carousels and onboarding. The current dot stretches into a pill that squeezes across as you move. |

### Inputs & forms

| Component | What it does |
| --- | --- |
| [Spice Slider](https://bowls.dev/components/spice-slider) | A range slider that heats up from green to red, with a value bubble. |
| [Range Slider](https://bowls.dev/components/range-slider) | A two-thumb range slider with floating value bubbles and an optional histogram that lights up inside the range. |
| [Number Stepper](https://bowls.dev/components/number-stepper) | A − / + quantity picker: the number rolls as it changes, holding a button speeds up, and limits answer with a shake. |
| [Tag Input](https://bowls.dev/components/tag-input) | Type and press Enter or comma to turn words into chips, with suggestions, duplicate shakes and a two-step backspace. |
| [Radio Group](https://bowls.dev/components/radio-group) | Radio buttons on real inputs: the ring fills, the dot settles in, and arrow keys move between options. Plain rows or bordered option cards, with descriptions, prices and disabled options. |
| [Swatch Picker](https://bowls.dev/components/swatch-picker) | A row of colour dots in a soft tray. A lens glides to the one you pick, the dot draws a tick and the colour's name slides in. A proper radio group, arrow keys included. |
| [Star Rating](https://bowls.dev/components/star-rating) | Stars that light up as you hover, then pop and throw sparks when you pick one. A proper radio group underneath. |
| [One-time Code](https://bowls.dev/components/otp-input) | Paste-aware OTP input that auto-advances. |

### Loaders

| Component | What it does |
| --- | --- |
| [Ring Text Loader](https://bowls.dev/components/ring-text-loader) | Your brand name set around a slowly turning ring, with a spinner arc chasing the other way inside it. |
| [Letter Wave Loader](https://bowls.dev/components/letter-wave-loader) | A quiet loader: a soft wave passes through your brand name, lifting each letter into focus in turn. |
| [Liquid Fill Loader](https://bowls.dev/components/liquid-fill-loader) | Your brand name in outline, filling up with rippling liquid. Pass real progress, or let it loop. |
| [Pulse Mark Loader](https://bowls.dev/components/pulse-mark-loader) | A logo mark breathing in the middle while soft rings ripple out from it, like sonar. Calm enough for a splash screen. |
| [Orbit Loader](https://bowls.dev/components/orbit-loader) | Calm, planetary loading state. |

### Overlays

| Component | What it does |
| --- | --- |
| [Zoom Modal](https://bowls.dev/components/zoom-modal) | A dialog that grows out of the button you clicked and shrinks back into it, so it's always clear where it came from. |
| [Hover Card](https://bowls.dev/components/hover-card) | A rich preview that blooms out of a link after a short hover, like profile cards on social sites. You can move into it. |
| [Bottom Sheet](https://bowls.dev/components/bottom-sheet) | A mobile-style sheet that slides up from the bottom. Drag the handle down or flick it to dismiss. |
| [Spring Tooltip](https://bowls.dev/components/spring-tooltip) | A tooltip that pops up on a spring and leans after the cursor as you move, like it hangs from a thread. |

### Toasts

| Component | What it does |
| --- | --- |
| [Promise Toast](https://bowls.dev/components/promise-toast) | A pill that follows a promise: a spinner while it runs, then it grows into the result with a drawn tick, or flips to an error. |
| [Undo Toast](https://bowls.dev/components/undo-toast) | “Deleted. Undo?” with a ring that runs down. Hover to pause it, ⌘Z to undo, and it commits when time is up. |
| [Achievement Toast](https://bowls.dev/components/achievement-toast) | A game-style unlock: the badge spins in, sparks burst, a shine sweeps across and the XP counts up. |
| [Swipe Stack](https://bowls.dev/components/swipe-stack) | Toasts that pile up neatly, fan out on hover or tap with their timers paused, and fly away when you swipe them. |
| [Stacked Toasts](https://bowls.dev/components/stacked-toasts) | Notifications that pile up politely. |

### Data display

| Component | What it does |
| --- | --- |
| [Bar Chart](https://bowls.dev/components/bar-chart) | Colourful bars that grow in, with a tooltip on hover. |
| [Leaderboard](https://bowls.dev/components/leaderboard) | A live ranking: when scores change, rows slide past each other into place and movers flash a green or red arrow. |
| [Gauge](https://bowls.dev/components/gauge) | A semicircle dial whose needle swings past the value on a spring and settles, with coloured zones for good and bad. |
| [Activity Rings](https://bowls.dev/components/activity-rings) | Concentric progress rings, fitness-app style, that wind up as they scroll into view and lap round when you beat a goal. |
| [Stat Sparkline](https://bowls.dev/components/stat-sparkline) | A KPI card: the number counts up, a badge shows the change, and a sparkline draws itself that you can scrub. |
| [Contribution Heatmap](https://bowls.dev/components/contribution-heatmap) | A GitHub-style activity calendar whose squares ripple in column by column, with a tooltip for each day. |
| [Donut Chart](https://bowls.dev/components/donut-chart) | A donut whose slices sweep in one after another. Hover a slice or its legend row to pop it out and see its share. |

### Scroll & motion

| Component | What it does |
| --- | --- |
| [Parallax Layers](https://bowls.dev/components/parallax-layers) | A scene of layers that drift at different speeds as it scrolls past: far things move slowly, near things rush by. |
| [Cursor Follower](https://bowls.dev/components/cursor-follower) | A soft blob that trails the cursor, swells over links and shows a label over anything with data-cursor. Off on touch screens. |
| [Scroll Reveal](https://bowls.dev/components/scroll-reveal) | Wrap a list or grid and each child eases in one after another as it scrolls into view. Rise, blur, scale or slide. |
| [Scroll Progress](https://bowls.dev/components/scroll-progress) | Shows how far through a page you are: a springy bar across the top, or a ring that turns into a back-to-top button. |

## Blocks

Whole sections, built from the components above.

| Block | What it is |
| --- | --- |
| [Pricing](https://bowls.dev/blocks/pricing) | Three plans with a monthly / yearly switch: prices roll to the new number, the saving shows as a badge, and the popular plan stands out. |
| [Navbar](https://bowls.dev/blocks/navbar) | Full width at the top, then tucks into a floating pill as you scroll. Links fold into a menu on phones. |
| [Stats](https://bowls.dev/blocks/stats) | A dark band of big numbers that count up as they scroll into view, each with a line of context. |
| [Testimonials](https://bowls.dev/blocks/testimonials) | A wall of quotes in three columns that tilt toward the cursor, with one featured quote on a dark card. |
| [FAQ](https://bowls.dev/blocks/faq) | Questions that open with a smooth height animation, the + turning into ×, beside a heading and a contact nudge. |
| [Call to action](https://bowls.dev/blocks/cta) | A dark closing band with a big line, a colour-shifting phrase, an email field that morphs as it sends, and three reassurances. |
| [Footer](https://bowls.dev/blocks/footer) | Link columns that roll on hover, a newsletter line, socials, and a giant wordmark rising in at the bottom that lights up in colour under the cursor. |
| [Footer · Minimal](https://bowls.dev/blocks/footer-minimal) | One quiet row: logo, a handful of links and the copyright. Stacks neatly on phones. |
| [Footer · Columns](https://bowls.dev/blocks/footer-columns) | An Apple-style directory: five tight link columns, a hairline, then fine print with legal links and a region switch. |
| [Login](https://bowls.dev/blocks/login) | A quiet, centred sign-in: Google and GitHub, or email and password with a show toggle. A spinner while it works and a gentle shake if it fails. |
| [Register](https://bowls.dev/blocks/register) | Create an account with name, work email and a password whose four checks tick off as you type. Disabled until it passes and the terms are ticked. |
| [Forgot password](https://bowls.dev/blocks/forgot-password) | Ask for an email, then a calm “check your inbox” step with a resend link that counts down before it unlocks. |
| [Product grid](https://bowls.dev/blocks/product-grid) | Product cards that grow into a quick view with a quantity picker and add to cart. |
| [Contact](https://bowls.dev/blocks/contact) | A heading with a hand-drawn circle, ways to reach you, topic chips and a form whose button morphs as it sends. |

## More

These are the free pieces of [bowls.dev](https://bowls.dev). The full library, with Pro components, full-page blocks and templates, lives on the site.

Found a bug or have an idea? [Open an issue](https://github.com/BowlPulp/bowls/issues), or suggest a component at https://bowls.dev.

## License

[MIT](./LICENSE) © BowlPulp. Use them in personal and commercial projects.
