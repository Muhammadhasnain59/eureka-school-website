import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { sendAdmissionsNotification } from "../lib/resend";
import { verifyTurnstile } from "../lib/turnstile";
import { AdmissionsInput } from "../validation/admissionsSchema";

export async function createAdmissionsInquiry(
  req: Request<unknown, unknown, AdmissionsInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const { website, turnstileToken, ...data } = req.body;

    // Honeypot tripped — pretend success so the bot doesn't learn anything.
    if (website) {
      return res.status(201).json({ ok: true });
    }

    const isHuman = await verifyTurnstile(turnstileToken, req.ip);
    if (!isHuman) {
      return res.status(400).json({ error: "Verification failed. Please try again." });
    }

    const inquiry = await prisma.admissionsInquiry.create({ data });
    await sendAdmissionsNotification(data);

    res.status(201).json({ ok: true, id: inquiry.id });
  } catch (err) {
    next(err);
  }
}
