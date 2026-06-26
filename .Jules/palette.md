## 2024-05-24 - Calculator Accessibility
**Learning:** Using `disabled` on calculator inputs prevents screen reader access and keyboard focus. Symbol-only buttons like '←' and '±' are often misread by assistive technologies.
**Action:** Always use `readonly` with an `aria-label` for display inputs, and explicitly add `aria-label` to buttons relying on mathematical symbols or icons.
