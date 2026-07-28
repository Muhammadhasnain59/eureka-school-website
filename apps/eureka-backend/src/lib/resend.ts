import { Resend } from "resend";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

const NOTIFY_EMAIL = process.env.SCHOOL_NOTIFICATION_EMAIL ?? "";

interface AdmissionsEmailData {
  childName: string;
  parentName: string;
  phone: string;
  email: string;
  program: string;
  message?: string;
}

interface ContactEmailData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export async function sendAdmissionsNotification(data: AdmissionsEmailData) {
  const resend = getResendClient();
  if (!resend || !NOTIFY_EMAIL) {
    console.warn("RESEND_API_KEY or SCHOOL_NOTIFICATION_EMAIL not set — skipping email send.");
    return;
  }

  await resend.emails.send({
    from: "Eureka School System <onboarding@resend.dev>", // swap for your verified sending domain
    to: NOTIFY_EMAIL,
    replyTo: data.email,
    subject: `New Admissions Inquiry — ${data.childName} (${data.program})`,
    html: `
      <h2>New Admissions Inquiry</h2>
      <p><strong>Child:</strong> ${data.childName}</p>
      <p><strong>Program:</strong> ${data.program}</p>
      <p><strong>Parent/Guardian:</strong> ${data.parentName}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.message ? `<p><strong>Message:</strong> ${data.message}</p>` : ""}
    `,
  });
}

export async function sendContactNotification(data: ContactEmailData) {
  const resend = getResendClient();
  if (!resend || !NOTIFY_EMAIL) {
    console.warn("RESEND_API_KEY or SCHOOL_NOTIFICATION_EMAIL not set — skipping email send.");
    return;
  }

  await resend.emails.send({
    from: "Eureka School System <onboarding@resend.dev>",
    to: NOTIFY_EMAIL,
    replyTo: data.email,
    subject: `New Contact Message — ${data.subject || "General Inquiry"}`,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>From:</strong> ${data.name} (${data.email})</p>
      <p><strong>Subject:</strong> ${data.subject || "—"}</p>
      <p>${data.message}</p>
    `,
  });
}
