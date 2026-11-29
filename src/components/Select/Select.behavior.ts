// Keyboard support for the native <select> element.
// Some browsers (e.g. Firefox on macOS) don't open the dropdown on Enter;
// showPicker() opens it programmatically where supported. Everywhere else
// this is a no-op and the native keyboard behavior (Space/ArrowDown) applies.
export function handleSelectKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Enter') return;
  const el = event.target as HTMLSelectElement | null;
  if (!el || el.tagName !== 'SELECT' || el.disabled) return;
  const showPicker = (el as HTMLSelectElement & { showPicker?: () => void }).showPicker;
  if (typeof showPicker !== 'function') return;
  try {
    showPicker.call(el);
    event.preventDefault();
  } catch {
    // Picker already open or not allowed: native behavior goes through
  }
}
