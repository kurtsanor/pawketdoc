import { injectable } from "tsyringe";
import resend, { resendFromEmail } from "../config/resend.js";

export type SendEmailOptions = {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
};

@injectable()
export class EmailService {
  /**
   * Sends an email using the Resend service.
   * @param options the email options including recipient, subject, and content
   */
  async send(options: SendEmailOptions): Promise<void> {
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL || "PawketDoc <onboarding@resend.dev>",
      to: options.to,
      subject: options.subject,
      html: options.html,
      ...(options.text ? { text: options.text } : {}),
    });

    if (error) {
      throw new Error(`Email could not be sent: ${error.message}`);
    }
  }
}
