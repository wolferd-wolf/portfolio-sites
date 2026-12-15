# DESIGN.md — cafe-site (Fern & Kettle)

> Written by the build agent after the first build (degraded in-thread pass; no documenter subagent was run).

## World: Botanist's Kitchen
A neighborhood café told in three materials: greenish-white plaster, fern-green joinery, oak brown. The page behaves like the room — light, restrained, with green doing the structural work.

## Tokens
| Role | Value | Use |
|---|---|---|
| Ground | `#E9EFDF` (greenish white) | page ground, ~80% |
| Ground 2 | `#DFE7D2` | story and "good to know" bands |
| Ink | `#24301F` | body text on light ground |
| Green | `#2F5D3A` / deep `#24472E` | buttons, info band, menu section (~10%) |
| Green line | `#3E6B47` | rules inside green sections |
| Brown | `#5C3B24` / deep `#3E2617` | prices emphasis, labels, footer (~10%) |
| Paper | `#F7F9F3` | text on green |
| Menu book | cover `#2F5D3A`→`#24472E`, pages `#E9EFDF`, cards `#F2F7E8` | four-page book inside the green menu field |

## Type
- Display: **Marcellus** (roman inscriptional, café-signage character), headings only, tight leading, `-.01em` tracking.
- Body/UI: **Karla**, 17px base, 1.6 line height. Prices use tabular numerals. No mono.

## Components
- Sticky translucent header with hairline rule; scroll-spy underlines the active section.
- Split hero: copy left, full-bleed photo right with caption chip; stacks photo-first under 60rem.
- Green info band: "today" facts in one baseline-aligned row.
- Menu: a **four-page book** on the deep-green counter. Green hard cover (radius 28px, paper hairline, layered shadow, darkened spine edges) holds index tabs, the page block and the turn controls. Tabs sit on the cover; the active tab becomes page stock, loses its bottom radius and merges into the leaf. Each page is greenish-white `#E9EFDF` with a green spine shade, radius 17px, a Marcellus section title and a brown page kicker over a green hairline, and a page-note foot line with a green page word. Body: 2×2 dish cards on `#F2F7E8` with a 14px radius and 1px green hairline; uniform 16:10 cover-cropped photo, then name + brown tabular price on one baseline, then the description and an optional green `v` box. Page four swaps its fourth card for a green "from the counter" note. All pages share one grid cell, so the block height never jumps between turns; a striped edge under the block reads as page thickness. Foot on the cover: Back / Page n of 4 (live) / Turn, with an accessible tablist and arrow-key support. ≤46rem each card becomes a full-width row (photo 42% left); ≤34rem it returns to a stacked card, tab numerals drop, and the turn buttons go icon-only.
- Gallery: two-up (1.25fr / 1fr) with 4:3 crops and staggered baselines, hover scale 1.025, brown captions.
- Weekly rhythm: hairline-row day list (display-face day, bold green event, brown time).
- Quote band: full-width green field, oversized Marcellus pull quote, small centered cite.
- Story: photo left, copy right on deeper plaster band.
- House rituals: green field, three hairline-headed columns (flight / sparkle / first cup), researched from café practice.
- Good to know: 3-column (2/1 responsive) green-dot fact list with hairlines.
- Visit: address/contact left, hairline-ruled hours table right.
- Footer: deep brown, three-column grid (blurb / site links / contact) + baseline row.

## Motion
One orchestrated entrance: `.reveal` elements fade-rise 18px via IntersectionObserver, `cubic-bezier(.22,.61,.36,1)`. On load the hero headline rises line-by-line from clipped masks, lede/facts/actions follow in stagger.
Ambient layer: fixed `#motes` canvas — soft green/brown specks drifting upward with a gentle cursor wake; header **FX ACTIVE/PAUSED** toggle pauses it. Ticker band scrolls continuously, pauses on hover. Menu book: a turn rotates the outgoing leaf ±92° about its spine edge with a deepening shadow while the incoming page settles from ±7°, roughly 620 ms — driven by tabs, the turn buttons, arrow keys and touch swipe; dish cards lift 2px and their photo scales 1.03 on hover. Rhythm rows slide and green on hover.
All of it is disabled under `prefers-reduced-motion` (menu turns become instant swaps). Nothing else moves.

## Craft details (browser chrome themed)
Selection = green/paper; scrollbar = green thumb on plaster track; focus rings = brown, 2px offset 3px; underlines offset 3px with brown decoration.

## Provenance
All rasters are AI-generated or Wikimedia Commons stock; per-file origins are in `.impeccable/ASSET-PROVENANCE.md`. Sample content is labeled in-page; real data lands where code comments mark `TODO(real data)`.
