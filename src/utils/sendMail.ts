import nodemailer from "nodemailer";
import "dotenv/config";

interface MailOptions {
    to: string;
    subject: string;
    html: string;
}

const transporter = nodemailer.createTransport({
    service: 'gmail',
    secure: false,
    auth: {
        user: process.env.SMTP_AUTH_USER,
        pass: process.env.SMTP_AUTH_PASS
    }
});

export const sendMail = async ({ to, subject, html }: MailOptions) => {
    await transporter.sendMail({
        from: `"Library System" <${process.env.SENDER_EMAIL}>`,
        to,
        subject,
        html
    });
};