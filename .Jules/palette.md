## 2024-03-20 - Calculator Accessibility
**Learning:** Found that custom calculator interfaces often use ambiguous mathematical symbols ("C", "±", "←") without appropriate ARIA labels, rendering them difficult to use with screen readers. Additionally, `.btn` elements required explicit `:focus-visible` styles to ensure keyboard navigation visibility.
**Action:** Next time I encounter a custom input interface, I will systematically verify all icon-only buttons for `aria-label`s and ensure that interactive elements have a clear `:focus-visible` state.
