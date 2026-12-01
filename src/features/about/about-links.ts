/**
 * A click on a modal dialog's backdrop targets the dialog itself, outside its box.
 */
export function isOutside(
  box: Pick<DOMRectReadOnly, "left" | "right" | "top" | "bottom">,
  x: number,
  y: number,
): boolean {
  return x < box.left || x > box.right || y < box.top || y > box.bottom;
}
