import { expect, userEvent, waitFor, within } from "storybook/test";

/** Default story: label is associated with the select via for/id, the
 *  decorative arrow is hidden from AT, and no aria-invalid is rendered. */
export async function testSelectLabelAssociation(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const select = canvas.getByRole("combobox") as HTMLSelectElement;
  const label = canvasElement.querySelector("label.cui-select-label");

  expect(label).not.toBeNull();
  expect(label!.getAttribute("for")).toBe(select.id);
  expect(select.id).toMatch(/^cui-select-/);
  expect(select.getAttribute("aria-label")).toBeNull();
  expect(select.hasAttribute("aria-invalid")).toBe(false);

  const arrow = canvasElement.querySelector(".cui-select-arrow");
  expect(arrow?.getAttribute("aria-hidden")).toBe("true");
}

/** WithError story: error state is exposed via aria-invalid, the message is
 *  announced (role=alert) and referenced through aria-describedby. */
export function testSelectErrorState(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const select = canvas.getByRole("combobox") as HTMLSelectElement;
  const alert = canvas.getByRole("alert");

  expect(select.getAttribute("aria-invalid")).toBe("true");
  expect(select.className).toContain("cui-select--error");
  expect(select.getAttribute("aria-describedby")).toContain(alert.id);
  expect(alert.className).toContain("cui-select-error-message");
}

/** PreSelected story: the value prop preselects the matching option. */
export function testSelectPreselected(canvasElement: HTMLElement) {
  const select = within(canvasElement).getByRole("combobox") as HTMLSelectElement;
  expect(select.value).toBe("option2");
  expect(select.selectedOptions[0]?.textContent?.trim()).toBe("Option 2");
}

/** WithoutLabel story: no <label> is rendered and aria-label provides the
 *  accessible name instead. */
export function testSelectAriaLabelFallback(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const select = canvas.getByRole("combobox") as HTMLSelectElement;

  expect(canvasElement.querySelector("label")).toBeNull();
  expect(select.getAttribute("aria-label")).toBeTruthy();
}

/** Keyboard users get a visible focus ring on the select. */
export async function testSelectKeyboardFocus(canvasElement: HTMLElement) {
  const select = within(canvasElement).getByRole("combobox") as HTMLSelectElement;
  await userEvent.tab();
  expect(select).toHaveFocus();
  // `transition: all` animates the outline in, so wait for it to settle
  await waitFor(() => {
    const styles = getComputedStyle(select);
    expect(styles.outlineStyle).toBe("solid");
    expect(styles.outlineWidth).not.toBe("0px");
  });
  select.blur();
}

/** Disabled story: the select is not focusable and carries disabled. */
export async function testSelectDisabled(canvasElement: HTMLElement) {
  const select = within(canvasElement).getByRole("combobox") as HTMLSelectElement;
  expect(select.disabled).toBe(true);
  select.focus();
  expect(select).not.toHaveFocus();
}

/** Required story: required attribute is set and the asterisk is aria-hidden. */
export function testSelectRequired(canvasElement: HTMLElement) {
  const select = within(canvasElement).getByRole("combobox") as HTMLSelectElement;
  expect(select.required).toBe(true);
  expect(select.name).toBeTruthy();
  const asterisk = canvasElement.querySelector("label span[aria-hidden]");
  expect(asterisk?.getAttribute("aria-hidden")).toBe("true");
}
