## 2026-06-15 - Calculator Display and Symbolic Buttons Accessibility
**Learning:** Screen readers skip `disabled` inputs, preventing users from reading the calculator's current result. Using `readonly` fixes this while keeping the input uneditable. Also, purely symbolic buttons (like '+', '-', 'C') are not consistently read by screen readers without explicit `aria-label` attributes.
**Action:** Always use `readonly` instead of `disabled` for inputs meant only to display information, and always add descriptive `aria-label` attributes to buttons containing only symbols.
