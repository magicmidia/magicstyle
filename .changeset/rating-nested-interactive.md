---
"@magic-style/vue": patch
"@magic-style/css": patch
---

`MsRating`: the stars are no longer `<button>` elements inside the `role="slider"` (nested interactive content, flagged by axe). They are pointer targets with a localized `title`; the slider stays the only keyboard and screen-reader control and now shows the focus ring itself.
