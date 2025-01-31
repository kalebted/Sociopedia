import express from "express";
import { login } from "../controllers/auth.js";

const router = express.Router();

router.post("/login", login); //use router.post instead of app.use

export default router;