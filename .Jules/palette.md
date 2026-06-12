## 2024-06-12 - Calculator Input Accessibility
**Learning:** Using `disabled` on input fields prevents them from receiving focus, making them invisible to screen reader users navigating by keyboard. Icon-only buttons (like C, ←, ±) are meaningless to screen readers without descriptive text.
**Action:** Always use `readonly` instead of `disabled` for inputs that display information but shouldn't be edited directly. Always add descriptive `aria-label`s to buttons whose visual meaning relies entirely on symbols or icons.
