import { Router } from "express";
import { validate } from "../middleware/validate";
import { formRateLimiter } from "../middleware/rateLimiter";
import { admissionsSchema } from "../validation/admissionsSchema";
import { createAdmissionsInquiry } from "../controllers/admissions.controller";

const router: Router = Router();

router.post("/", formRateLimiter, validate(admissionsSchema), createAdmissionsInquiry);

export default router;
