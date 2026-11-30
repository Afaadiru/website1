# Triks — logo & usage

**Idea:** "T." — the T is the brand, the full stop is *tuntas*. One trick, then done.

## Files

| File | Use |
|---|---|
| `public/brand/triks-mark.svg` | Master symbol, one colour. Used in the UI as a CSS mask. |
| `public/brand/triks-mark-white.svg` | Reversed symbol on dark photography/artwork. |
| `public/brand/triks-app-icon.svg` | App icon master (512): navy ground, white T, lime dot. |
| `public/brand/triks-app-icon-maskable.svg` | Maskable app icon (full-bleed, safe zone). |
| `public/icons/icon.svg` | Vector favicon, same as the app icon. |
| `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | PWA / home-screen icons. |
| `public/favicon.ico` | 16/24/32/48/64 favicon. |
| `brand/concepts/` | Exploration files (not shipped). |

## Colour

The symbol takes **one colour**. In the UI it is applied with `background`, and the T and dot are
knocked out, so they show the page behind the mark.

| Token | Hex | Where |
|---|---|---|
| Cobalt | `#002FA7` | Light UI (home, hub, auth) |
| Light blue | `#93B4FF` | Dark UI |
| Navy | `#0F172A` | App icon ground |
| Lime | `#DAFA9C` | App-icon dot; mark on the dark footer |

## Rules

- **Clear space:** at least the dot diameter (15.6% of the mark's width) on every side.
- **Minimum size:** 12 px in UI (16 px preferred); 22 px in headers. App icon 192 px and up.
- **Do not:** stretch, rotate, recolour individual parts, add shadows/gradients/outlines, or place the
  one-colour symbol on a ground below ~3:1 contrast. Use white or light blue on dark grounds.
- The wordmark is set in the page's display face — Onest (hub pages) and Helvetica Neue (home) —
  weight 600, tracking `-0.04em`. It is not customized or outlined in this pass.

## In code

```html
<span class="mark" data-mark="triks" aria-hidden="true"></span>
```

The mask lives in `public/assets/system.css`:

```css
.mark[data-mark="triks"] { --mark: url("/brand/triks-mark.svg"); }
```

Set the mark's colour with `background` on a context-scoped class (e.g. `.hub-brand .mark`).
The mark is precached by the service worker, so it renders offline.

## Open item

No trademark clearance has been done. Recommend a professional trademark search before launch.
