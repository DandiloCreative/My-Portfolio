// Sends an enquiry to the email inbox (via Web3Forms, delivered to dandilodigitals@gmail.com) and Dandilo CRM, and records it as a lead in every tracking tool.
import { getAttributionFields } from "./attribution";
import { trackLead } from "./metaPixel";
import { trackAdsLead, trackEvent } from "./analytics";

const FORM_ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms access key (public by design). Emails go to the address it was created for: dandilodigitals@gmail.com
const WEB3FORMS_KEY = "2bfb63e5-a086-4b2c-87a7-9172f001522d";
// Dandilo CRM's server (Leads + Inbox). Enquiries are sent here as well as by email.
export const CRM_API_URL = "https://dandilo-crm-api.vercel.app";

export type LeadFields = {
  name: string;
  email: string;
  phone?: string;
  website?: string;
  budget?: string;
  [extra: string]: string | undefined;
};

/** Throws if the message couldn't be sent. `formName` shows up in the email subject and analytics. */
export async function submitLead(fields: LeadFields, formName: string, turnstileToken = "") {
  const body: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value) body[key] = value;
  }
  Object.assign(body, getAttributionFields(), {
    Form: formName,
    access_key: WEB3FORMS_KEY,
    subject: `${formName}: ${fields.name}`,
    from_name: "Dandilo Digitals website",
    replyto: fields.email,
  });

  // Send to the email inbox and the CRM at the same time; the enquiry counts as sent if either works
  const [email, crm] = await Promise.allSettled([sendEmail(body), sendToCrm(fields, formName, turnstileToken)]);
  if (email.status === "rejected" && crm.status === "rejected") throw email.reason;

  trackLead({ email: fields.email, phone: fields.phone, name: fields.name }, formName);
  trackEvent("generate_lead", { method: formName });
  trackAdsLead(fields.email, fields.phone);
}

async function sendEmail(body: Record<string, string>) {
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  const result = await res.json().catch(() => null);
  // Web3Forms returns success: true when the email was accepted
  if (!res.ok || String(result?.success) !== "true") {
    throw new Error(result?.message || `Request failed (${res.status})`);
  }
}

/** Creates the lead (plus contact and Inbox conversation) in Dandilo CRM. */
async function sendToCrm(fields: LeadFields, formName: string, turnstileToken: string) {
  const a = getAttributionFields();
  const send = () => fetch(`${CRM_API_URL}/api/public/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    signal: AbortSignal.timeout(10_000),
    body,
  });
  const body = JSON.stringify({
    name: fields.name,
    email: fields.email,
    phone: fields.phone || undefined,
    website: fields.website || undefined,
    budget: fields.budget || undefined,
    platform: fields.platform || undefined,
    intent: fields.intent || undefined,
    message: fields.message || undefined,
    formName,
    source: a["Lead source"],
    medium: a["Medium"],
    campaign: a["Campaign"],
    keyword: a["Keyword"],
    landingPage: a["First page visited"],
    turnstileToken: turnstileToken || undefined,
  });
  let res: Response;
  try {
    res = await send();
  } catch (err) {
    // A dropped connection (common on mobile data) never reached the CRM, so try once more.
    // A timeout is not retried: the CRM may already have saved the lead.
    if (err instanceof DOMException && (err.name === "TimeoutError" || err.name === "AbortError")) throw err;
    await new Promise((r) => setTimeout(r, 1500));
    res = await send();
  }
  if (!res.ok) throw new Error(`CRM request failed (${res.status})`);
}

/** "What can we help you with?" choices. The CRM keeps "offering-services" out of the lead pipeline. */
export const INTENT_OPTIONS: [value: string, label: string][] = [
  ["new-website", "A new website"],
  ["redesign", "Redesign my current website"],
  ["online-store", "An online store"],
  ["seo", "Get found on Google (SEO)"],
  ["care", "Website care or fixes"],
  ["custom-app", "A custom web app"],
  ["other", "Something else"],
  ["offering-services", "I'm offering services / partnership"],
];

export const BUDGET_OPTIONS = [
  "$300 – $600",
  "$600 – $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
  "Not sure yet",
];
