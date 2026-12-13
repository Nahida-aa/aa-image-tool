/* Editable surfaces (input, textarea, select trigger) are wells, not plates:
   the page is pressed in, so the style owns the depth (--field-shadow) and the
   focus mark (--field-focus-*). Keeping one string means the three controls
   can never drift apart, and a new style only moves tokens, not classes.

   Focus is an outline rather than a ring: the gap in a ring-offset is painted
   with one fixed colour, which would show on top of a card, while an outline
   offset leaves the local surface visible. */
export const fieldStyles = [
  "w-full rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background text-sm",
  "text-foreground shadow-field transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:outline-[length:var(--field-focus-width)] focus-visible:outline-[color:var(--field-focus-color)] focus-visible:outline-offset-[length:var(--field-focus-offset)]",
  "data-[invalid]:border-destructive data-[invalid]:focus-visible:outline-[color:var(--destructive)]",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
].join(" ");
