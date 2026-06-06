## 2024-03-24 - Accessibility of Result Displays
**Learning:** Using `disabled` on form inputs intended for displaying results prevents them from receiving focus, making them inaccessible to screen readers and keyboard users.
**Action:** Use `readonly` instead of `disabled` for inputs that users need to read but not edit directly, allowing them to be focusable and readable.