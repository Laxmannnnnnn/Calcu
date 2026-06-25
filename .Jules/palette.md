
## 2024-06-25 - [Calculator Display Accessibility]
**Learning:** Using `disabled` for text inputs (like a calculator display) prevents screen readers from reading their contents and they cannot receive focus.
**Action:** Use `readonly` instead of `disabled` for non-editable but readable text inputs, combined with `aria-label` to provide context.
