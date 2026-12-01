import { Resend } from "resend";

const esc = (s: string) =>
    s.replace(
        /[&<>"']/g,
        (c) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[c]!,
    );

/** True when the inquiry mailbox (Resend + from/to addresses) is set up. */
export const mailConfigured = () =>
    Boolean(
        process.env.RESEND_API_KEY &&
            process.env.QUOTE_FROM_EMAIL &&
            process.env.QUOTE_TO_EMAIL,
    );

type Inquiry = {
    subject: string;
    /** Label/value rows shown in the email, in order. */
    fields: Record<string, string | undefined>;
    /** Customer email, so sales can simply hit reply. */
    replyTo?: string;
};

/**
 * Emails a customer inquiry to the sales mailbox.
 * Used by the quote form and by the chat assistant.
 * Throws if the mailbox is not configured or the provider rejects it.
 */
export async function sendInquiryEmail({ subject, fields, replyTo }: Inquiry) {
    if (!mailConfigured()) throw new Error("Mail is not configured");

    const html = Object.entries(fields)
        .map(
            ([label, value]) =>
                `<p><strong>${esc(label)}:</strong> ${esc(value || "").replace(/\n/g, "<br>")}</p>`,
        )
        .join("");

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
        from: process.env.QUOTE_FROM_EMAIL!,
        to: process.env.QUOTE_TO_EMAIL!,
        ...(replyTo ? { replyTo } : {}),
        subject,
        html,
    });

    if (error) throw new Error(`Email provider failed: ${error.name}: ${error.message}`);
}
