import { expect, userEvent, waitFor, within } from "storybook/test";

/** Default story: label is associated with the textarea via for/id and no
 *  aria-invalid is rendered when there is no error. */
export function testTextareaLabelAssociation(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const textarea = canvas.getByRole("textbox") as HTMLTextAreaElement;
  const label = canvasElement.querySelector("label.cui-textarea-label");

  expect(label).not.toBeNull();
  expect(label!.getAttribute("for")).toBe(textarea.id);
  expect(textarea.id).toMatch(/^cui-textarea-/);
  expect(textarea.getAttribute("aria-label")).toBeNull();
  expect(textarea.hasAttribute("aria-invalid")).toBe(false);
}

/** Required story: required attribute plus a visual (aria-hidden) asterisk. */
export function testTextareaRequired(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const textarea = canvas.getByRole("textbox") as HTMLTextAreaElement;

  expect(textarea.required).toBe(true);
  const asterisk = canvasElement.querySelector("label .cui-textarea-label span, label span[aria-hidden]");
  expect(asterisk?.getAttribute("aria-hidden")).toBe("true");
}

/** WithError story: aria-invalid, role=alert message and aria-describedby. */
export function testTextareaErrorState(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const textarea = canvas.getByRole("textbox") as HTMLTextAreaElement;
  const alert = canvas.getByRole("alert");

  expect(textarea.getAttribute("aria-invalid")).toBe("true");
  expect(textarea.className).toContain("cui-textarea--error");
  expect(textarea.getAttribute("aria-describedby")).toContain(alert.id);
}

/** WithMaxLength story: the character counter is a polite live region. */
export function testTextareaCounter(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const counter = canvasElement.querySelector(".cui-textarea-counter");

  expect(counter).not.toBeNull();
  expect(counter!.getAttribute("role")).toBe("status");
  expect(counter!.getAttribute("aria-live")).toBe("polite");
  expect(counter!.textContent?.trim()).toBe("9/50");
}

/** Keyboard users get a visible focus ring on the textarea. */
export async function testTextareaKeyboardFocus(canvasElement: HTMLElement) {
  const textarea = within(canvasElement).getByRole("textbox") as HTMLTextAreaElement;
  await userEvent.tab();
  expect(textarea).toHaveFocus();
  // `transition: all` animates the outline in, so wait for it to settle
  await waitFor(() => {
    const styles = getComputedStyle(textarea);
    expect(styles.outlineStyle).toBe("solid");
    expect(styles.outlineWidth).not.toBe("0px");
  });
  textarea.blur();
}
