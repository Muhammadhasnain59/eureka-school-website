import { Router } from "express";
import { validate } from "../middleware/validate";
import { formRateLimiter } from "../middleware/rateLimiter";
import { contactSchema } from "../validation/contactSchema";
import { createContactMessage } from "../controllers/contact.controller";

const router: Router = Router();

router.post("/", formRateLimiter, validate(contactSchema), createContactMessage);

export default router;
