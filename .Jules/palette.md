## 2026-06-16 - Calculator Display Semantics
**Learning:** The 'disabled' attribute on text inputs completely hides them from many screen readers and prevents keyboard focus, making them inaccessible.
**Action:** When a display field is meant to be read but not manually typed into, use 'readonly' instead of 'disabled' and provide a clear 'aria-label' so it can be focused and read by assistive technologies.
