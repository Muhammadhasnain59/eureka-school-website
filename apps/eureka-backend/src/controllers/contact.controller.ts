import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { sendContactNotification } from "../lib/resend";
import { verifyTurnstile } from "../lib/turnstile";
import { ContactInput } from "../validation/contactSchema";

export async function createContactMessage(
  req: Request<unknown, unknown, ContactInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const { website, turnstileToken, ...data } = req.body;

    if (website) {
      return res.status(201).json({ ok: true });
    }

    const isHuman = await verifyTurnstile(turnstileToken, req.ip);
    if (!isHuman) {
      return res.status(400).json({ error: "Verification failed. Please try again." });
    }

    const savedMessage = await prisma.contactMessage.create({ data });
    await sendContactNotification(data);

    res.status(201).json({ ok: true, id: savedMessage.id });
  } catch (err) {
    next(err);
  }
}
