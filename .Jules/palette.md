## 2023-10-24 - Calculator Accessibility Improvements
**Learning:** Calculator displays using `disabled` inputs prevent screen readers from reading the current value and block users from copying the result. Additionally, buttons relying purely on mathematical symbols (like `±` or `←`) are opaque to assistive technologies without explicit ARIA labels.
**Action:** Always use `readonly` instead of `disabled` for text inputs that display output intended to be read or copied. Ensure all icon-only or symbol-only interactive elements possess descriptive `aria-label` attributes.
