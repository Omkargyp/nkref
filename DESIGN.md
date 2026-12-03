# New Kanpur Refrigeration · design system

Extracted from the user's reference (a clean B2B logistics template) on 2026-12-03, applied to our own content, photos and WhatsApp flow. The tokens live at `:root` in `index.html`.

## Character
Quiet, warm and gridded. The page is a pale stone sheet with near-square corners, hairline rules and lots of air. Type does the work: big, light-weight headlines and small, grey body copy. Orange appears in small, deliberate places: the dot on each label, the step numbers, a highlighted grid cell and the primary button. There is one dark band for the photo-led section.

## Colour
| Token | Value | Use |
|---|---|---|
| `--color-paper` | `#F3F0EB` | Page background |
| `--color-paper-2` | `#E8E4DD` | Label chips, quiet buttons, input fills |
| `--color-plate` | `#FAF8F5` | Form panels, sheet, cards that sit on paper |
| `--color-photo` | `#F1E9DE` | Studio photo backdrop (photos are graded to this) |
| `--color-rule` | `#D9D3CA` | Hairlines: grid cells, rows, panel edges |
| `--color-ink` | `#1B1917` | Headlines, dark buttons |
| `--color-ink-2` | `#45403B` | Body copy on paper |
| `--color-muted` | `#77716A` | Small print, numbers, captions |
| `--color-band` | `#1C1A18` | The one dark section |
| `--color-accent` | `#CF4A1A` | Label dots, numbers, highlighted cell, primary button |
| `--color-wa` | `#25D366` | The WhatsApp disc only, never a whole button |

## Type
- Headlines: Inter Tight 500, tracking -0.035em, line-height 1.04, sentence case.
  - Display: `clamp(2.75rem, 3.4vw + 1rem, 4.75rem)`.
  - Section: `clamp(2.125rem, 2.2vw + 1rem, 3.5rem)`.
  - Section heads are centred; the about and hero heads sit left.
- Body: Inter 400/500.
  - Body copy is 15–16px in `--color-ink-2`.
  - Small copy is 13–14px in `--color-muted`.
- Numbers use tabular figures. Grid cells are numbered `01.` and slides are numbered `/ 01`.

## Shape and space
- Radii are near-square: 2px for chips, 4px for buttons, panels, images and grid frames, and 6px for the sheet. Only the WhatsApp disc and status dots are round.
- Hairlines are 1px `--color-rule`. Grids share their lines: the frame has one outer rule and the cells sit 1px apart on a rule-coloured ground.
- Layout:
  - Container: 1360px with a 48px gutter (24px at tablet, 16px on phones).
  - A 12-column grid with 32px gaps.
  - About text is indented so its paragraphs sit in columns 5–8 and 9–12.
- Space between sections is 160px on desktop, 96px at tablet and 72px on phones.

## Components
- **Label chip:** a 2px-radius `--color-paper-2` tag with a 6px orange dot and 12px text. It sits above every section head.
- **Buttons** are 4px radius, 48px tall (44px small):
  - Primary: orange fill.
  - Dark: ink fill, used in the nav and the about section.
  - Quiet: a `--color-paper-2` fill.
  - WhatsApp: the quiet fill plus a green disc.
- **Hairline grid:** numbered cells with the content at the bottom.
  - Category cells turn orange on hover or focus, as in the reference's highlighted card.
  - Product cells lift to `--color-plate` on hover.
- **Image panel:** a full-width photo at 4px radius. A plate spec card with the code, name, price and actions sits in the photo's empty half.
- **Dark band:** a centred head and one large photo panel switched by numbered tabs. The active tab draws an orange bar.
- **Rows:** questions are hairline rows with a square plus button that turns ink when open.
- **Form panel:** a plate background with a hairline edge, 4px radius, inputs on paper with hairline edges and an orange focus ring.

## Round 2 rules (2026-12-03)
- **Dark buttons:** they turn orange on hover.
- **Prices:** Inter Tight 500 at 1.625rem on spec panels and 1.375rem in product cells. That's a step above the names, never display size.
- **Photo panels:** the empty half always carries content. Name and specs (hairline `.rows`) go at the top; price and actions go at the foot.
- **Figures:** the digits roll like an odometer, one full turn per digit, when that figure is hovered.
- **Product sheet:**
  - Photos are cut out onto the sheet colour (`img/c-*.jpg`, made by the scratch `cutout.ps1`).
  - The price follows the options: per-foot models show rate × length, and the new total rolls in.
- **Step cards:** they share rows (CSS subgrid), so heads and text line up. On hover a card gets an orange tint, a top bar and a larger number.
- **Questions:** they open and close with a 280 to 380ms ease-out height animation.
- **Footer:** it uses the band's espresso colour, with the wordmark in paper and an orange full stop.

## Round 3 rules (2026-12-03)
- **WhatsApp buttons:** they turn black on hover. The green disc stays.
- **Orange as emphasis:** the `.hl` spans mark it in heads (for example "Deoria" in the about head).
- **Figures:** they turn orange while they roll.
- **Section motion:**
  - Each section rises 40px and fades in as it arrives (`.stage-in`).
  - Section titles fill word by word from pale to their colour as they scroll up the screen (`.fill .sw`).
- **Reviews:** this is the owner's IndiaMART block from source.pdf: 4.3 / 5, 19 buyers, the 5-to-1-star bars, Sonu Kumar (Barauni) and Ayush (Madhubani, shown once with "rated three times").
- **Cart:**
  - Products are added from the sheet and kept in localStorage (`nkr-cart`).
  - A toast rises in from the bottom-right with "View cart".
  - The cart drawer has a quantity stepper, a per-foot estimate and "Send cart on WhatsApp".

## Motion
- Ease-out `cubic-bezier(0.23, 1, 0.32, 1)` everywhere.
- Hover and colour changes take 200ms. Panels and photos take 420ms.
- Buttons press to `scale(0.97)`.
- Hover effects only apply on fine pointers.
- Sections fade up 8px once as they enter the screen.
- Trust marks scroll slowly in a marquee that pauses on hover.
- With reduced motion on, these all fall back to plain fades or nothing.
