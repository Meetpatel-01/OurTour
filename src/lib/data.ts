import path from "path";
import fs from "fs/promises";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";

export const BOOKINGS_FILE = path.join(process.cwd(), "bookings.json");
export const EMAILS_FILE = path.join(process.cwd(), "emails.json");

let aiClient: GoogleGenAI | null = null;
export function getGemini(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

let mailTransporter: nodemailer.Transporter | null = null;
export function getTransporter() {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS;

  if (!mailTransporter) {
    if (user && pass) {
      console.log(`[SMTP] Initializing transporter for user: ${user}`);
      if (process.env.EMAIL_SERVICE) {
        mailTransporter = nodemailer.createTransport({
          service: process.env.EMAIL_SERVICE,
          auth: { user, pass },
        });
      } else {
        mailTransporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT) || 587,
          auth: { user, pass },
        });
      }
    } else {
      console.warn(
        "[SMTP] Missing credentials (EMAIL_USER/PASS or SMTP_USER/PASS). Email will be simulated.",
      );
    }
  }
  return mailTransporter;
}

export interface SendEmailResult {
  success: boolean;
  simulated: boolean;
  error?: string;
}

export async function sendRealEmail(
  to: string,
  subject: string,
  html: string,
): Promise<SendEmailResult> {
  const mailer = getTransporter();
  if (mailer) {
    try {
      if (!to || !to.includes("@"))
        return {
          success: false,
          simulated: false,
          error: "Invalid to email address format.",
        };
      const fromEmail =
        process.env.EMAIL_FROM ||
        process.env.EMAIL_USER ||
        process.env.SMTP_USER;
      const info = await mailer.sendMail({
        from: fromEmail,
        to,
        subject,
        html,
      });
      console.log(
        `Real email sent via SMTP to ${to}. MessageId:`,
        info.messageId,
      );
      return { success: true, simulated: false };
    } catch (err: any) {
      console.error("Exception handling SMTP email:", err);
      return {
        success: false,
        simulated: false,
        error: err.message || String(err),
      };
    }
  } else {
    console.log(
      `[SMTP Not Configured] Simulated email sent to ${to} with subject "${subject}"`,
    );
    return { success: true, simulated: true };
  }
}

export async function readJsonFile<T>(
  filePath: string,
  defaultValue: T,
): Promise<T> {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return JSON.parse(content) as T;
  } catch (error: any) {
    if (error.code === "ENOENT") return defaultValue;
    console.log(`Error reading ${filePath}:`, error);
    return defaultValue;
  }
}

export async function writeJsonFile<T>(
  filePath: string,
  data: T,
): Promise<void> {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.log(`Error writing ${filePath}:`, error);
    throw error;
  }
}
