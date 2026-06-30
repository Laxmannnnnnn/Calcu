## 2024-06-30 - Form Display Accessibility and Semantic Symbols
**Learning:** Using `disabled` on calculator displays creates low contrast and skips screen reader focus. Furthermore, math symbols like '±' or '←' lack semantic meaning for screen readers.
**Action:** Always use `readonly` for non-interactive displays that need to be read, and provide explicit `aria-label` attributes for icon-like or symbol-only buttons.
