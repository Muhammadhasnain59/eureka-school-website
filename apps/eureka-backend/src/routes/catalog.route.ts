import { Router } from "express";
import { getSubjects, getGrades, getTopics, getTopicBySlug } from "../controllers/catalog.controller";

const router: Router = Router();

router.get("/subjects", getSubjects);
router.get("/grades", getGrades);
router.get("/topics", getTopics);
router.get("/topics/:slug", getTopicBySlug);

export default router;
