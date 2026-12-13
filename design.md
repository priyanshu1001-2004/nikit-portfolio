# Design Guidelines

## Creative Visual Identity

Nikit Mathur's portfolio should feel like a digital editorial monograph rather than a template or SaaS landing page. The system combines cinematic restraint, expressive typography, considered asymmetry, and a premium black-and-paper visual language.

The initial reference establishes the atmosphere: a near-black presentation, subtle grain, centered editorial serif moments, and blur-based character reveals. It is a visual direction, not a final page layout or approved motion specification.

Use contrast deliberately:

- Generous negative space with occasional dense editorial details.
- Large expressive display type balanced by quiet metadata.
- High-contrast imagery with controlled crop and grain.
- Minimal ornament; no gradients, cards, glowing effects, or dashboard motifs unless a later brief explicitly requires them.

## Dark and Light Palettes

Theme switching is controlled by `data-theme="dark"` or `data-theme="light"` on the root element. Components must use semantic theme variables and must not contain theme-specific color values.

### Dark theme

- Primary background: near black.
- Surface and surface-muted colors: subtle lifts from the page background.
- Primary text: warm off-white.
- Secondary text: softened neutral gray.
- Accent: restrained warm editorial tone.
- Border: low-contrast neutral, strong enough for structural boundaries.
- Focus: high-contrast accent or a dedicated focus color.

The dark palette should feel cinematic and tactile rather than purely neutral or app-like.

### Light theme

- Primary background: warm paper or soft ivory.
- Surface and surface-muted colors: clean white and quiet warm gray.
- Primary text: near black.
- Secondary text: cool or warm gray with sufficient contrast.
- Accent: a deeper warm tone with a clearly legible hover state.
- Border: visible but restrained.
- Focus: a high-contrast counterpart to the accent.

Normal text should meet WCAG AA contrast. Accent text or accent backgrounds need intentional contrast checks; color must never be the only way to communicate state.

## Typography

Use a three-role typography system:

- **Editorial serif display:** expressive, intimate headings and feature moments.
- **Modern sans-serif:** interface labels, section headings, navigation, and body copy.
- **Monospace:** optional dates, indices, technical metadata, and small supporting labels.

Proposed font pairing:

- Display serif: `"Cormorant Garamond"` or `"Iowan Old Style"` / Georgia as a fallback.
- Sans: `"Manrope"` or `"Inter"` / system sans-serif as a fallback.
- Mono: `"IBM Plex Mono"` / platform monospace as a fallback.

These are proposal stacks, not final client-approved typography. The project should not add font packages or font libraries. Font loading can be limited to existing approved web assets or standard system fallbacks.

## Typography Hierarchy

Use centralized variables for type size and line height:

- Display: the largest expressive line, used sparingly for names or editorial statements.
- Heading 1: primary page or section title.
- Heading 2: major section title.
- Heading 3: project, role, or smaller feature title.
- Body large: introductions and short editorial copy.
- Body: standard reading content.
- Small: captions and secondary information.
- Metadata: monospace labels, dates, numbers, and category marks.

Display text should use serif faces and carefully controlled line height. Modern sans-serif text should remain neutral and readable. Avoid exaggerated tracking, artificial condensed text, or excessive all-caps.

## Spacing and Layout

Use a base-4 spacing scale for 4, 8, 12, 16, 24, 32, 48, 64, and 96 px. Larger editorial gaps may be larger but should remain reusable tokens rather than arbitrary values.

Create rhythm through:

- Consistent section spacing.
- Strong margins around major moments.
- Smaller gaps for labels and metadata.
- Asymmetric composition only when it strengthens hierarchy and remains readable.

Avoid generic equal-card grids and repeated SaaS-style feature blocks.

## Container and Responsive Rules

- Mobile minimum width: 320 px.
- Text and reading containers should remain narrower than full-bleed visual containers.
- Use a wide page container for portfolio composition and a narrow container for long editorial text.
- Gutters should grow at larger breakpoints instead of allowing content to touch the viewport edge.
- Stack complex compositions before a desktop breakpoint rather than shrinking every element.
- Use 640, 768, 1024, and 1280 px-style Tailwind breakpoints as practical responsive thresholds.
- Preserve fluid type and avoid fixed heights for text-heavy regions.

Content should be checked at 320, 375, 768, 1024, 1280, and wide desktop widths.

## Borders and Radius

Use borders for structure, not decoration:

- Hairline borders: 1 px neutral border.
- Section dividers: 1 px border using the border token.
- Surfaces: avoid heavy shadows or elevated card treatments.
- Radius should be restrained: 0-4 px for editorial controls and 6-10 px only for genuinely rounded elements.
- Avoid glass panels, large pill cards, or decorative gradients.

## Buttons and Links

Links should:

- Have a clear text or icon label.
- Use a subtle underline, offset line, or intentional weight change.
- Never rely on hover alone for discoverability.
- Preserve visible focus and a meaningful target size.

Buttons should:

- Use one clear hierarchy per control group.
- Use semantic text or accessible icons.
- Have consistent height, padding, and border behavior.
- Provide visible hover, active, and focus states.
- Reserve filled accent treatments for one clear primary action.

No button styling should be invented until the interaction's actual hierarchy is known.

## Image and Photography

Photography and project imagery should:

- Use strong subject, crop, and tonal consistency.
- Prefer editorial crops over generic stock compositions.
- Preserve aspect ratio and avoid excessive containers.
- Use restrained grayscale or controlled contrast when it supports the portfolio's cinematic direction.
- Use meaningful alternative text and an empty alternative for decorative assets.
- Avoid ornamental overlays that reduce image or text legibility.

Store approved production assets in `src/assets/` or public only when direct URL behavior is required. Add loading dimensions and sizing rules when real images are introduced.

## Animation and Interaction

Animation is not implemented at this stage. If approved later:

- Motion should direct attention, reveal continuity, or support interaction feedback.
- Use restrained duration and distance.
- Blur reveals must never hide essential content and must begin with readable fallback content.
- Grain should remain subtle and non-distracting.
- Avoid continuous parallax, looping text, cursor effects, or large scroll-linked transforms.
- Use `prefers-reduced-motion` to remove or simplify motion.
- Keep all content, navigation, and actions usable without animation.

## Accessibility

- Use semantic HTML and logical heading levels.
- Preserve visible keyboard focus with the central focus token.
- Maintain readable contrast in both themes.
- Keep touch targets comfortably sized.
- Do not communicate state by color alone.
- Preserve alternative text, link labels, and control names.
- Ensure animated, blurred, or overlay content remains accessible.
- Respect browser text sizing and 200% zoom.

## Tailwind CSS Usage

- Use Tailwind utilities for layout, spacing, typography, and component state.
- Use `src/styles/global.css` for reset, semantic theme variables, font stacks, typography line-height scales, container tokens, borders, and reduced-motion behavior.
- Reference semantic variables through CSS custom properties or Tailwind arbitrary values where needed.
- Prefer existing Tailwind scales and semantic CSS variables over arbitrary values.
- Do not duplicate theme colors, reset rules, or full component style blocks in global CSS.
- Do not add Tailwind plugins or custom utility classes for speculative design patterns.
