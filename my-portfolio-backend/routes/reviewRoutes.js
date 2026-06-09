const express = require("express");
const {
  submitReview,
  getApprovedReviews,
  getAllReviews,
  approveReview,
  deleteReview,
} = require("../controllers/reviewController");

const reviewRouter = express.Router();

// Public routes
reviewRouter.post("/", submitReview);
reviewRouter.get("/", getApprovedReviews);

// Admin routes (for now open - you can protect later with authMiddleware)
reviewRouter.get("/all", getAllReviews);
reviewRouter.patch("/:id/approve", approveReview);
reviewRouter.delete("/:id", deleteReview);

module.exports = reviewRouter;
