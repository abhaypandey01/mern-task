import express from "express";
import {
    addReview,
    getReviewsByCompany,
    likeReview
} from "../controllers/review.controller.js";

const router = express.Router();

router.post("/", addReview);
router.get("/:companyId", getReviewsByCompany);
router.patch("/:id/like", likeReview);

export default router;
