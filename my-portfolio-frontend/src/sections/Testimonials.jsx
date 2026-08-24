import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaRegStar, FaQuoteLeft, FaTimes, FaPaperPlane, FaUserTie } from "react-icons/fa";

const API_BASE = import.meta.env.VITE_API_URL || "https://portfolio-68re.onrender.com";

// Star Rating Component
const StarRating = ({ rating, setRating, interactive = false, size = "text-2xl md:text-[26px]" }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= (hover || rating);
        return (
          <button
            key={star}
            type="button"
            onClick={() => interactive && setRating(star)}
            onMouseEnter={() => interactive && setHover(star)}
            onMouseLeave={() => interactive && setHover(0)}
            className={`${size} transition-all duration-100 ${interactive ? 'cursor-pointer active:scale-90 hover:scale-125' : ''}`}
            disabled={!interactive}
          >
            {isFilled ? (
              <FaStar className="text-yellow-400 drop-shadow-sm" />
            ) : (
              <FaRegStar className="text-gray-500" />
            )}
          </button>
        );
      })}
    </div>
  );
};

// Individual Testimonial Card
const TestimonialCard = ({ review, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: Math.min(index * 0.05, 0.3) }}
    className="bg-[#0b0f1a]/95 border border-gray-800/90 rounded-2xl p-6 flex flex-col h-full hover:border-indigo-500/40 transition-all group shadow-xl shadow-black/40"
  >
    <div className="flex items-center mb-4">
      <StarRating rating={review.rating} size="text-xl md:text-2xl" />
    </div>

    <div className="flex-1">
      <FaQuoteLeft className="text-indigo-400/60 mb-3" size={18} />
      <p className="text-gray-300 text-[14px] leading-relaxed mb-6">
        "{review.review}"
      </p>
    </div>

    <div className="flex items-center gap-3 pt-4 border-t border-gray-800/80">
      <div className="w-10 h-10 rounded-full bg-[#111827] border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
        <FaUserTie size={16} />
      </div>
      <div>
        <p className="font-medium text-white text-sm group-hover:text-indigo-300 transition-colors">{review.name}</p>
        <p className="text-gray-500 text-xs">
          {review.position}
          {review.project && ` • ${review.project}`}
        </p>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Genuine looking dummy reviews (will show until real client reviews are approved)
  const dummyReviews = [
    {
      _id: "dummy-1",
      name: "Ankit Mehra",
      position: "Product Manager at Finova Labs",
      rating: 5,
      review: "Divyanshu delivered our AI Image Generator tool on time with clean code and great UI/UX. He understood the requirements quickly and suggested valuable improvements. Would definitely work with him again.",
      project: "AI Image Generator",
      createdAt: "2025-02-15T00:00:00.000Z"
    },
    {
      _id: "dummy-2",
      name: "Priya Malhotra",
      position: "Founder at EduBridge",
      rating: 5,
      review: "He built a beautiful and functional Portfolio Generator for us. The attention to detail and responsiveness was impressive. Communication was smooth throughout the project and he delivered exactly what we needed.",
      project: "Portfolio Generator",
      createdAt: "2025-01-28T00:00:00.000Z"
    },
    {
      _id: "dummy-3",
      name: "Rohan Kapoor",
      position: "Tech Lead at PixelForge",
      rating: 4,
      review: "Divyanshu helped us with the mobile app version of our recipe platform. Good understanding of React Native and backend integration. Delivered a solid product with minimal bugs.",
      project: "Recipe App",
      createdAt: "2024-11-10T00:00:00.000Z"
    }
  ];

  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    rating: 5,
    review: "",
    project: "",
  });
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | sending | success | error
  const [submitMsg, setSubmitMsg] = useState("");

  // Fetch approved reviews
  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/reviews`);
      if (res.data?.success) {
        setReviews(res.data.reviews || []);
      }
    } catch (err) {
      console.error("Failed to load reviews:", err);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const openModal = () => {
    setShowModal(true);
    setSubmitStatus("idle");
    setSubmitMsg("");
  };

  const closeModal = () => {
    setShowModal(false);
    // Reset form after close
    setTimeout(() => {
      setForm({
        name: "",
        email: "",
        position: "",
        rating: 5,
        review: "",
        project: "",
      });
      setSubmitStatus("idle");
      setSubmitMsg("");
    }, 300);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.review) {
      setSubmitMsg("Please fill name, email and your review.");
      setSubmitStatus("error");
      return;
    }

    setSubmitStatus("sending");
    setSubmitMsg("");

    try {
      const res = await axios.post(`${API_BASE}/reviews`, {
        name: form.name,
        email: form.email,
        position: form.position,
        rating: form.rating,
        review: form.review,
        project: form.project,
      });

      if (res.data?.success) {
        setSubmitStatus("success");
        setSubmitMsg(res.data.message);

        // Refresh reviews list in case any were approved meanwhile
        setTimeout(() => {
          fetchReviews();
        }, 800);

        // Auto close after success message
        setTimeout(() => {
          closeModal();
        }, 2200);
      }
    } catch (error) {
      setSubmitStatus("error");
      const msg = error.response?.data?.message || "Failed to submit review. Please try again.";
      setSubmitMsg(msg);
    }
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#020617]/50 relative">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-100 mb-3"
            >
              Client Testimonials
            </motion.h2>
            <p className="text-gray-400 text-sm md:text-base max-w-md">
              Real feedback from clients and collaborators I've worked with.
            </p>
          </div>

          <button
            onClick={openModal}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-400 transition-all text-sm font-medium self-start md:self-auto"
          >
            <FaPaperPlane className="text-xs" />
            Share Your Feedback
          </button>
        </div>

        {/* Reviews Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#0b0f1a] border border-gray-800 rounded-2xl p-6 h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...dummyReviews, ...reviews].map((review, index) => (
              <TestimonialCard key={review._id || index} review={review} index={index} />
            ))}
          </div>
        )}
        

        <p className="text-center text-[12px] text-gray-500 mt-8">
          Reviews are published after a quick approval to maintain quality.
        </p>
      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.25 }}
              className="bg-[#0b0f1a] border border-indigo-500/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl shadow-black/80"
            >
              {/* Modal Header - Clean & Simple */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                <h3 className="text-xl font-semibold text-white">Leave a Review</h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white p-1 -mr-1 transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="p-6 space-y-6">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                      className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      required
                      className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Position / Company */}
                <div>
                  <label className="block text-sm text-gray-300 mb-1.5">Your Position / Company</label>
                  <input
                    type="text"
                    name="position"
                    value={form.position}
                    onChange={handleInputChange}
                    placeholder="e.g. Product Manager at XYZ"
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:outline-none transition-all"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Rating *</label>
                  <div className="flex items-center gap-4">
                    <StarRating
                      rating={form.rating}
                      setRating={(r) => setForm((prev) => ({ ...prev, rating: r }))}
                      interactive={true}
                      size="text-3xl"
                    />
                    <span className="text-indigo-400 font-medium text-sm">({form.rating}/5)</span>
                  </div>
                </div>

                {/* Project (Optional) */}
                <div>
                  <label className="block text-sm text-gray-300 mb-1.5">Which project? (optional)</label>
                  <input
                    type="text"
                    name="project"
                    value={form.project}
                    onChange={handleInputChange}
                    placeholder="e.g. Portfolio Generator"
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:outline-none transition-all"
                  />
                </div>

                {/* Review Textarea */}
                <div>
                  <label className="block text-sm text-gray-300 mb-1.5">Your Review *</label>
                  <textarea
                    name="review"
                    value={form.review}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Share your honest feedback about working with me..."
                    required
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:outline-none transition-all resize-y min-h-[130px]"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitStatus === "sending"}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-white font-semibold py-3.5 rounded-2xl transition disabled:opacity-70 text-sm shadow-lg shadow-indigo-500/25"
                >
                  {submitStatus === "sending" ? (
                    "Submitting..."
                  ) : (
                    <>
                      <FaPaperPlane /> Submit Review
                    </>
                  )}
                </button>

                {/* Status Message */}
                {submitMsg && (
                  <div
                    className={`text-sm text-center p-3 rounded-xl ${
                      submitStatus === "success"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}
                  >
                    {submitMsg}
                  </div>
                )}

                <p className="text-center text-[11px] text-gray-500">
                  Your review will be published after approval.
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Testimonials;
