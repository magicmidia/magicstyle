---
"@magic-style/css": patch
---

Tinted feedback backgrounds (soft alerts, badges and toasts in the success tone, among others) scale their chroma in `oklab` instead of `oklch`. Recent Chromium versions returned no hue for the success tint, so it was drawn pink.
