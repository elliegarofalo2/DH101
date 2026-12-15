# Accessibility

## Specific Changes

- Used semantic `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer` elements so the page has a clear document structure.
- Used descriptive navigation labels and an ordered H1 → H2 → H3 heading hierarchy on the main portfolio page.
- Added keyboard-operable menu and theme-toggle buttons with `aria-label` and `aria-expanded` states.
- Included descriptive alternative text for the make images and titles for media and PDF embeds.
- Added light and dark themes with persistent selection, while retaining visible text labels and buttons rather than relying on color alone.
- Used responsive grid and flex layouts so the portfolio, CV, make cards, and navigation remain usable on smaller screens.
- Added visible focus styles, readable text sizes, and internal anchors for navigation and returning to the top.

## Ongoing Review

The project is designed for keyboard and screen-reader use, but accessibility is not a one-time check. I will continue to test the live GitHub Pages deployment at desktop and mobile widths, verify that modal dialogs close and navigate by keyboard, check color contrast, and add improved descriptions if any content remains ambiguous.

## Feedback

Users who encounter missing alternative text, difficult contrast, keyboard traps, or unclear navigation can report the issue through the GitHub repository or the course contact on the CV.