// Keyboard support for interactive Cards (Twig/HTML consumers).
// Interactive cards render role="button", so they must be operable with the
// keyboard: Enter and Space trigger the click action.

export function handleCardKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const el = event.target as HTMLElement | null;
  if (!el || !el.classList.contains('cui-card--interactive')) return;
  if (el.getAttribute('role') !== 'button') return;
  event.preventDefault();
  el.click();
}

// Initialize keyboard support for interactive cards.
// Call once per page (delegated listener) or after rendering new content.
export function initCardKeyboard(root: ParentNode = document): void {
  root.addEventListener('keydown', (event) => {
    handleCardKeydown(event as KeyboardEvent);
  });
}
