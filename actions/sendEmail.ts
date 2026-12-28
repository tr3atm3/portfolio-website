"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async function (formData: FormData): Promise<void> {
  const senderEmail = formData.get("senderEmail") as string;
  const message = formData.get("message") as string;

  const { error } = await resend.emails.send({
    from: "Tushar's Portfolio Contact Form <onboarding@resend.dev>",
    to: "padhna.wala@gmail.com",
    replyTo: senderEmail,
    subject: "Message from contact form",
    html: `<p>${message}</p>`,
  });

  if (error) {
    console.error("Email sending failed:", error);
    return;
  }

  console.log("Email sent successfully!");
};
