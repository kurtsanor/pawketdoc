import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

if (!apiKey) {
  throw new Error("RESEND_API_KEY is not configured");
}

const resend = new Resend(apiKey);

const fromEmail = process.env.RESEND_FROM_EMAIL;

if (!fromEmail) {
  throw new Error("RESEND_FROM_EMAIL is not configured");
}

export const resendFromEmail: string = fromEmail;

export default resend;
