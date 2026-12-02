import { expect, within } from "storybook/test";

/** ErrorState story: error state is exposed via aria-invalid, the message is
 *  announced (role=alert) and referenced through aria-describedby. */
export function testInputErrorState(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const input = canvas.getByRole("textbox") as HTMLInputElement;
  const alert = canvas.getByRole("alert");

  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.className).toContain("cui-input--error");
  expect(input.getAttribute("aria-describedby")).toContain(alert.id);
  expect(alert.className).toContain("cui-input-error-message");
}
