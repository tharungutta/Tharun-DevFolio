# Design System — Gutta Tharun Portfolio

> **Direction (Unslop 5-Line Spec)**
> - **Product:** Personal portfolio for Gutta Tharun, a Java Full Stack Developer presenting engineering craft, frontend motion, and project case studies.
> - **Character:** Editorial, tactile, disciplined.
> - **World:** Warm architectural paper, charcoal ink, and silver-gelatin darkroom photography.
> - **Moments:** (1) The asymmetric hero aperture pairing Tharun's left-gazing B&W portrait with kinetic typography; (2) The darkroom Frontend Skills Signal Observatory with SVG animated beams and orbital topology.
> - **Signature:** Architectural index coordinates (`01`–`05`), registration hairlines, custom `TG` geometric monogram, and quiet mono keycaps (`[↓]`, `[↗]`).

---

## 1. Color Ramps

### Warm Ivory Light Ramp (Editorial Canvas)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--ivory-bg` | `#F4F0E8` | Primary editorial page background (matched to portrait plaster tone) |
| `--ivory-surface` | `#FAF8F3` | Elevated paper sheet / project plate |
| `--ivory-recessed` | `#EAE4D8` | Recessed surface, active hover state, keycaps |
| `--ivory-ink-primary` | `#181613` | Charcoal ink primary copy & display headlines |
| `--ivory-ink-secondary` | `#4D473F` | Editorial body paragraphs & descriptions |
| `--ivory-ink-muted` | `#787065` | Captions, mono indices, placeholder markers (contrast ≥ 4.5:1 on ivory) |
| `--ivory-hairline` | `rgba(24, 22, 19, 0.11)` | Crisp 1px architectural divider |

### Darkroom Charcoal Ramp (Skills Observatory, Featured Plate & Footer)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--charcoal-bg` | `#141311` | Darkroom canvas |
| `--charcoal-surface` | `#1C1A17` | Elevated node panel / dossier surface |
| `--charcoal-raised` | `#26231F` | Interactive skill node & raised input surface |
| `--charcoal-ink-primary` | `#F4F0E8` | Warm ivory display & primary darkroom text |
| `--charcoal-ink-secondary` | `#B3ACA0` | Supporting darkroom copy |
| `--charcoal-ink-muted` | `#878074` | Coordinates, mono tags & subtle grid labels |
| `--charcoal-hairline` | `rgba(244, 240, 232, 0.10)` | Quiet structural borders |

### Controlled Single Accent
| Token | Value | Role |
| :--- | :--- | :--- |
| `--accent-light` | `#B83E25` | Vermilion ink for light ivory (contrast ≥ 5.1:1 with `#FAF8F3`) |
| `--accent-dark` | `#E05D41` | Vermilion signal for darkroom surfaces & SVG beam pulses |
| `--accent-soft` | `rgba(184, 62, 37, 0.08)` | Subtle active selection tint |

---

## 2. Typography Scale

- **Display Serif:** `'Instrument Serif', Georgia, serif` — weight `400`, used strictly for oversized editorial display headlines (`56px–92px`), tracking `-0.03em`, line-height `0.98–1.05`. No fake italic emphasis.
- **Interface & Body Sans:** `'Instrument Sans', system-ui, sans-serif` — weights `400`, `500`, `600`. Body `16px–17px` (`line-height: 1.6`), hero subhead `18px–20px` (`max-width: 38rem`).
- **Technical Mono:** `'JetBrains Mono', monospace` — weights `400`, `500`, `tabular-nums`, used for section coordinates, technology tags, keycaps, and placeholder markers.

---

## 3. Spatial Grid & Radii (4px Base)

- **Grid:** 12-column editorial container (`max-width: 1280px`, horizontal gutter `clamp(20px, 4vw, 48px)`).
- **Spacing Scale:** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px`.
- **Radii (Nested Math):**
  - Keycaps & tags: `4px–6px`
  - Controls & buttons: `8px`
  - Skill nodes & inputs: `10px–12px`
  - Architectural frames & plates: `14px–16px`
  - Floating navbar bar: `12px` (never full pill clichés everywhere)

---

## 4. Motion Tokens

- **Primary Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (exponential deceleration).
- **Durations:** Micro-feedback `150ms`, Popovers/Drawers `220ms`, Editorial Entrances `450ms–650ms`.
- **Properties:** Exclusively `transform` and `opacity` (plus SVG `stroke-dashoffset` via Anime.js). Zero `transition: all`, zero `animate-pulse` on static chrome, full `prefers-reduced-motion: reduce` support.
