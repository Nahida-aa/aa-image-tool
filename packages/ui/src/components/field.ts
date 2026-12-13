/* Editable surfaces (input, textarea, select trigger) are wells, not plates:
   the page is pressed in, so the style owns the depth (--field-shadow) and the
   border colours. Keeping one string means the three controls can never drift
   apart, and a new style only moves tokens, not classes.

   Focus is painted on the border itself and nowhere else: the border changes
   to the focus colour. No outline, no ring, no offset — a second line outside
   the box would make the control look bigger than it is and would show two
   different colours for one edge. The global `:focus-visible` outline is
   suppressed for the same reason: it exists as a keyboard fallback for
   controls that have no border of their own, and here it would paint a second,
   offset ring in the ring colour on top of the border we just recoloured. */
export const fieldStyles = [
  "w-full rounded-[var(--control-radius)] border-[length:var(--border-width)] border-[color:var(--field-border)] bg-background text-sm",
  "text-foreground shadow-field transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
  "placeholder:text-muted-foreground",
  "focus-visible:outline-none focus-visible:border-[color:var(--field-focus-border)]",
  "data-[invalid]:border-[color:var(--destructive)] data-[invalid]:focus-visible:border-[color:var(--destructive)]",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
].join(" ");
