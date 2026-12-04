/**
 * Form submission. Forms will post to Gravity Forms in WordPress (Justin, 2026-12-04);
 * he installs the plugin later. Until then nothing is sent, and the forms say so.
 */

export type SubmitResult = { ok: true } | { ok: false; reason: "not-connected" | "failed" };

// TODO(step 10): post to the Gravity Forms REST/GraphQL endpoint once the plugin and form IDs exist.
export async function submitStartProject(_data: FormData): Promise<SubmitResult> {
  return { ok: false, reason: "not-connected" };
}

// TODO(step 10): same, for the Contact form.
export async function submitContact(_data: FormData): Promise<SubmitResult> {
  return { ok: false, reason: "not-connected" };
}

// TODO(step 10): same, for the domain purchase form.
export async function submitDomainPurchase(_data: FormData): Promise<SubmitResult> {
  return { ok: false, reason: "not-connected" };
}

export const START_PROJECT_EVENT = "jstn:start-project";

/** Opens the Start a project modal from anywhere on the page. */
export function openStartProject() {
  window.dispatchEvent(new Event(START_PROJECT_EVENT));
}
