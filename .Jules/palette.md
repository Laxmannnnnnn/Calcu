## 2024-06-22 - Calculator Display Input Accessibility
**Learning:** Using `disabled` on form inputs intended as read-only displays (like a calculator result) prevents screen readers from focusing on and announcing the content.
**Action:** Always use `readonly` instead of `disabled` for data-display inputs, and pair it with an `aria-label` so users know what the data represents.
