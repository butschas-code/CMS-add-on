import type { CmsSubmissionType } from "@/cms/types/enums";
import { cmsBranding } from "@/cms-kit/branding";

const inboxFallback = process.env.CMS_CONTACT_INBOX_EMAIL?.trim() ?? "hello@example.com";

/**
 * Optional duplicate notify pipeline for contact-type submissions via Formspark.
 * Set `FORMSPARK_CONTACT_FORM_ID` + `CMS_CONTACT_INBOX_EMAIL`; tune subjects below per deployment.
 */
export async function notifySiteContactInbox(opts: {
  type: CmsSubmissionType;
  payload: Record<string, string>;
  fileUrls: string[];
  turnstileToken?: string;
}): Promise<void> {
  if (opts.type !== "contact" && opts.type !== "executive_search") return;

  const { payload, fileUrls } = opts;
  const submitterEmail = payload.email?.trim();
  const host = cmsBranding.publicSiteHost;

  const formsparkId = process.env.FORMSPARK_CONTACT_FORM_ID?.trim();
  if (!formsparkId) {
    console.warn("[notifySiteContactInbox] FORMSPARK_CONTACT_FORM_ID unset — skipping external notify.");
    return;
  }

  try {
    const res = await fetch(`https://submit-form.com/${formsparkId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        "Intended inbox (info)": inboxFallback,
        Type: opts.type,
        "Form ID": payload.formId ?? "",
        Name: payload.name ?? "",
        Company: payload.company ?? "",
        Email: payload.email ?? "",
        Phone: payload.phone ?? "",
        Message: payload.message ?? "",
        "File URLs": fileUrls.length ? fileUrls.join("\n") : "none",
        ...(opts.turnstileToken ? { "cf-turnstile-response": opts.turnstileToken } : {}),
        "_email.from": submitterEmail || payload.name || host,
        "_email.subject": `[${host}] ${opts.type}: ${payload.name || payload.email || "Kontakt"}`,
      }),
    });
    if (!res.ok) {
      const err = await res.text().catch(() => "");
      console.error("[notifySiteContactInbox] Formspark failed:", res.status, err);
      throw new Error("FORMSPARK_CONTACT_FAILED");
    }
  } catch (e) {
    console.error("[notifySiteContactInbox] Formspark failed:", e);
    throw e;
  }
}
