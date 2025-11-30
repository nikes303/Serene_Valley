// backend/routes/seedRoutes.js

import express from "express";
import { seedDatabase } from "../controllers/seedController.js";

const router = express.Router();

// This route should only be accessible in a development environment
router.post("/", seedDatabase);

export default router;
