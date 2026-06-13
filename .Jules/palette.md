## 2024-05-18 - Calculator Input Accessibility
**Learning:** The calculator display input was using the `disabled` attribute to prevent typing, which completely hides it from screen readers and prevents keyboard focus.
**Action:** Changed to `readonly` and added `aria-label="Calculator display"` so users can focus it, and screen readers can announce its value while still preventing direct text entry.
