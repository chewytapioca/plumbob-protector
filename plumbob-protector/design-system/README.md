# Plumbob Protector — design system

Plumbob Protector is a safe-modding guide for Sims players, built from research on Reddit modding communities (INFO 410, Autumn 2026, Stephanie Lee and Christina Nguyen). The look is **cottagecore and kawaii**: cream paper, soft sage, stitched dashed borders, little daisies, a few sparkles and kaomoji faces. The job is serious (security advice), so the cute layer never gets in the way of readable, accessible text.
## Content fundamentals

- **Voice:** a friendly Simmer who knows their stuff. Plain words, short sentences, second person ("you").
- **Calm, not scary.** Explain the risk, then the fix. No ALL-CAPS warnings, no "hackers will steal everything."
- **Lead with the action:** "Back up your saves before every update," not "It is recommended that…"
- **Name real community tools** (ModGuard, Scarlet's Realm) instead of competing with them.
- **Keep it short.** Cut filler lines; if a sentence doesn't help someone act, drop it. Community quotes go in the report, not the guide.
- **Numbers come from the research.** Never invent a statistic; show `[TBD]` until it's confirmed.
- **Define acronyms the first time:** CC (custom content), NIST CSF (Cybersecurity Framework).
- Don't: emoji, exclamation stacks, jargon without a plain explanation.

## Visual foundations

### Color
- **Cream and sage, all flat.** Page is `paper`; cards and the header are `card`; section panels and the footer are `meadow`. **No gradients anywhere.**
- **No pink or brown.** Text is `ink` (deep green-slate), headings `green-display`. The only warm colors are the warning set (`caution`, `danger`) and tiny decorative `daisy-center` / `hoop`.
- **Status has three cues:** color + icon + word (Normal, Be careful, Red flag). Cheat-sheet cards carry no colored stripe.
- **CSF tags** keep their color coding: each `csf-*-soft` fill with its `csf-*` text, in sentence case.

### Shape
- **No pills.** Buttons are soft rectangles (`radius-md`), tags and labels are nearly square (`radius-sm`), cards `radius-lg`, panels `radius-xl`.
- **Stitched borders:** cards get a 2px dashed `stitch` border; selected or checked items switch to a solid `stitch-strong` border.
- No shadows.

### Type
- **Display: Anonymous Pro** (700) for headings, the lowercase logo "plumbob protector", tags and file names.
- **Body: DM Sans** (400/500/700), 16px minimum.
- **No small uppercase labels.** Section labels are lowercase or sentence case ("step 1").

### Decoration: daisies, sparkles, kaomoji
- **The flower** (`assets/Icons/flower.svg`): a 7-petal flower with separate round petals and a **solid cream center** (`card`), filled `stitch-strong` (white petals with a `stitch` center inside the hero hoop). Use it for the logo, the top corner of cards, beside section headings, as list bullets and in the footer. Not the ✿/❀ text characters, not a petal-outline daisy. Leafy **sprigs** peek over the top edge of panels.
- **Alignment:** the flower (tight square viewBox) or a kaomoji beside text sits in a flex row with `align-items: center` and `line-height: 1`; headings put their text in its own span.
- **Sparkles:** a few `stitch` four-point stars on the hero hoop, plus text sparkles like ✧ and ˖⁺‧₊˚. Never a field of them.
- **Kaomoji:** one per heading or card at most, e.g. (ᵔᴥᵔ), (•̀ᴗ•́)و, (・ω・)ノ, (ﾉ◕ヮ◕)ﾉ*:・ﾟ✧ when the checklist is complete. Always `aria-hidden="true"` so screen readers skip them, and in `ink-muted` or `green-display`.
- **Alignment rule:** a symbol beside text sits in a flex row with `align-items: center` and `line-height: 1`, never inline on the baseline. Headings are `display: flex; align-items: center; column-gap: 12px` with the text in its own span.
- **Hero:** an embroidery hoop (`hoop` ring, dashed inner circle, `meadow` fill) holding daisies, sprigs and a kaomoji.

### Motion
- Buttons lift 2px and tilt -1° on hover (180ms); nav links get a stitched underline.
- Checking a checklist item pops the row and bounces the checkbox; steps fade up when the troubleshooting path changes.
- Stars never animate. Under `prefers-reduced-motion`, only colors change.

## Iconography

- `assets/Icons/star-4pt.svg` — filled four-point star (brand mark, heading accent).
- `assets/Icons/star-4pt-outline.svg` — outline star for empty or optional states.
- `assets/Icons/sparkle-pair.svg` — one large and one small star, for hero corners only.
- All are single-ink SVGs drawn with `currentColor`. Other UI icons are simple 2px stroke icons (check, triangle, X, shield, wrench) in the same ink as their text.

## Accessibility rules

- Text meets **4.5:1** on its ground (3:1 for text 24px and up, control borders, focus rings and meaningful icons). Every `usage` note in the tokens names where a color passes.
- Keyboard focus: 2px emerald `focus-ring` outline, 2px offset, on every link, button and checkbox.
- Real `<button>`, `<a>`, `<input>` with `<label>`. Decorative SVGs get `aria-hidden="true"`.
- Status and CSF meaning never rely on color alone.

## Components

Static HTML patterns (no JavaScript bundle). Each card's preview shows the markup to copy:
- **Button** — primary (`leaf` rectangle), secondary (`card` + dashed `stitch-strong` border).
- **CsfTag** — the five NIST CSF function tags (square, not pills).
- **StatusLabel** — Normal / Be careful / Red flag.
- **Card** — the white content card with an optional star accent.
- **ChecklistItem** — a tappable checkbox row with a CSF tag.
- **Callout** — a stitched "did you know" box.
