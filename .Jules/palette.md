## 2024-12-04 - Calculator Display Accessibility
**Learning:** Using `disabled` on input fields prevents screen readers from reading the result and users from copying it. It makes the element completely inaccessible.
**Action:** Use `readonly` instead of `disabled` for result displays to ensure they remain accessible and selectable while preventing direct user text input.