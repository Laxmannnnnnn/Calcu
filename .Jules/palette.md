## 2024-06-28 - Calculator Accessibility Improvements
**Learning:** Using `disabled` on important form inputs like calculator displays prevents screen readers from accessing the content and prevents keyboard focus. Using `readonly` allows the user to focus the element and read its value without modifying it.
**Action:** Always prefer `readonly` over `disabled` for displaying output data in input fields that need to be readable by screen readers. Always ensure interactive elements like buttons have a clear `:focus-visible` outline for keyboard navigation.
