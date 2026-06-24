## 2024-05-24 - Calculator input accessibility
**Learning:** Using `disabled` on a calculator result input prevents screen readers from accessing the calculated value. Icon-only calculator buttons need explicit ARIA labels.
**Action:** Always use `readonly` instead of `disabled` for output displays that users need to read, and ensure all icon-based math operations have descriptive labels.
