# Animated Global Traffic Map

## Goal
Replace the phone in the homepage header with a polished animated world traffic visualization that fits the existing RAY design.

## Changes
- Remove the phone from the header’s left column.
- Build a compact, responsive world map with a pearl glass surface and RAY teal accents.
- Show animated traffic routes, pulsing destination points, and small live-volume indicators without competing with the center headline.
- Keep the existing live delivery feed on the right and preserve the current mobile stacking behavior.
- Remove the now-unused phone-specific code and animations where they are no longer needed.

## Technical details
- Use a lightweight inline SVG world map so the animation remains sharp and fast at every screen size.
- Animate route strokes and endpoint pulses with CSS, including a reduced-motion fallback.
- Verify the header at desktop and mobile widths and confirm there is no horizontal overflow.
