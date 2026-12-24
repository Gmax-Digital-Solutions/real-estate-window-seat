/** A field people never see. Only bots fill it in. */
export function Trap() {
  return (
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
  );
}
export const trapped = (form: HTMLFormElement) => String(new FormData(form).get("website") ?? "");
