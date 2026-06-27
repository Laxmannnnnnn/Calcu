## 2024-06-27 - Calculator A11y
**Learning:** Purely visual calculator interfaces often lack semantic meaning for symbol buttons like `←`, `±`, and operator signs. Standard `disabled` attributes on result displays also prevent screen reader access to the calculated output.
**Action:** When auditing custom UI controls, always replace `disabled` with `readonly` on output fields, and ensure icon-only or symbol-only buttons have descriptive `aria-label` attributes for context.
