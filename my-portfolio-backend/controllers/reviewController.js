const Review = require("../models/Review");

// Public: Submit a new review (saved as pending)
const submitReview = async (req, res) => {
  try {
    const { name, email, position, rating, review, project } = req.body;

    if (!name || !email || !rating || !review) {
      return res.status(400).json({
        success: false,
        message: "Name, email, rating and review are required.",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const newReview = new Review({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      position: position ? position.trim() : "Client / Collaborator",
      rating: Number(rating),
      review: review.trim(),
      project: project ? project.trim() : "",
      status: "pending",
    });

    await newReview.save();

    // TODO: Optionally send email notification to yourself here (similar to contact)

    return res.status(201).json({
      success: true,
      message: "Thank you! Your review has been submitted and will be published after approval.",
    });
  } catch (error) {
    console.error("Review submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while submitting your review. Please try again.",
    });
  }
};

// Public: Get only approved reviews
const getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ status: "approved" })
      .sort({ createdAt: -1 })
      .select("name position rating review project createdAt");

    res.json({
      success: true,
      reviews,
    });
  } catch (error) {
    console.error("Fetch reviews error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
    });
  }
};

// Admin: Get all reviews (for moderation)
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch reviews" });
  }
};

// Admin: Approve a review
const approveReview = async (req, res) => {
  try {
    const { id } = req.params;
    const review = await Review.findByIdAndUpdate(
      id,
      { status: "approved" },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    res.json({ success: true, message: "Review approved", review });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to approve review" });
  }
};

// Admin: Delete a review
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    await Review.findByIdAndDelete(id);
    res.json({ success: true, message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete review" });
  }
};

module.exports = {
  submitReview,
  getApprovedReviews,
  getAllReviews,
  approveReview,
  deleteReview,
};
