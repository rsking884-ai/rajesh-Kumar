import React, { useState } from "react";
import { Star, MessageSquare, CheckCircle2, User, Send, Quote } from "lucide-react";
import { REVIEWS } from "../data";
import { Review } from "../types";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [commentText, setCommentText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) {
      setValidationError("Please fill out both your name and review details!");
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: authorName,
      rating: rating,
      comment: commentText,
      date: new Date().toISOString().split("T")[0],
      verified: true
    };

    setReviewsList([newReview, ...reviewsList]);
    setAuthorName("");
    setRating(5);
    setCommentText("");
    setValidationError("");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  // Helper to calculate average rating
  const avgRating = (reviewsList.reduce((acc, r) => acc + r.rating, 0) / reviewsList.length).toFixed(1);

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-100" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Aggregated Score & Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-secondary">
                Verified Reviews
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                What Our Customers Say
              </h2>
              <p className="font-sans text-slate-600 text-sm leading-relaxed max-w-lg mx-auto lg:mx-0">
                With over 15 years in business, we have built a legacy of authentic products, quick dispatch, and reliable recommendations for the Ghaziabad community.
              </p>
            </div>

            {/* Aggregated Score Badge */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between gap-4 font-sans max-w-sm mx-auto lg:mx-0">
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">{avgRating}</span>
                <span className="text-slate-500 font-medium text-xs block">Out of 5.0 Rating</span>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star 
                      key={s} 
                      className={`w-4.5 h-4.5 ${s <= Math.round(parseFloat(avgRating)) ? "fill-amber-500 text-amber-500" : "text-slate-200"}`} 
                    />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
                  Based on {reviewsList.length} local reviews
                </span>
              </div>
            </div>

            {/* Submit Feedback form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/50 shadow-md">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                <MessageSquare className="w-5 h-5 text-brand-primary" />
                <h3 className="font-display font-bold text-slate-900 text-base">Write a Quick Review</h3>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-slate-900 text-base">Review Appended!</h4>
                    <p className="font-sans text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                      Thank you for sharing your experience! Your review has been added to our live local community list below.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4 font-sans text-xs">
                  {validationError && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 p-2.5 rounded-xl border border-rose-100">
                      {validationError}
                    </p>
                  )}

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="e.g. Rajesh Kumar"
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary"
                      />
                    </div>
                  </div>

                  {/* Rating selection (Interactive Stars) */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase block">Select Star Rating</label>
                    <div className="flex items-center gap-1.5 py-1">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const isFilled = hoveredRating !== null ? star <= hoveredRating : star <= rating;
                        return (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(null)}
                            className="text-slate-200 hover:text-amber-500 focus:outline-none cursor-pointer transition-colors"
                            aria-label={`Rate ${star} star`}
                          >
                            <Star 
                              className={`w-6 h-6 transition-all ${
                                isFilled ? "fill-amber-500 text-amber-500 scale-110" : "text-slate-200"
                              }`} 
                            />
                          </button>
                        );
                      })}
                      <span className="text-xs text-slate-400 font-bold ml-2 uppercase tracking-wider">
                        {rating === 5 ? "Excellent (5/5)" : rating === 4 ? "Very Good (4/5)" : rating === 3 ? "Good (3/5)" : rating === 2 ? "Fair (2/5)" : "Poor (1/5)"}
                      </span>
                    </div>
                  </div>

                  {/* Comment field */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Your Comments</label>
                    <textarea
                      rows={3}
                      placeholder="Share details of your experience, e.g. quality, product availability, or staff helpfulness..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary leading-relaxed"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-98 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Submit Review</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Customer Reviews List */}
          <div className="lg:col-span-7 space-y-4 max-h-[600px] overflow-y-auto pr-2 no-scrollbar">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-slate-200/50 rounded-3xl p-5 sm:p-6 shadow-sm hover:border-blue-100 transition-all relative group"
              >
                {/* Quote Accent icon */}
                <div className="absolute top-4 right-6 text-slate-100 pointer-events-none">
                  <Quote className="w-10 h-10 stroke-[3]" />
                </div>

                <div className="space-y-3.5 relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-sans font-bold text-xs uppercase">
                        {rev.author.substring(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-slate-900 text-sm">
                          {rev.author}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-sans">Reviewed on {rev.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          className={`w-3.5 h-3.5 ${s <= rev.rating ? "fill-amber-500 text-amber-500" : "text-slate-100"}`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="font-sans text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100/50 px-2.5 py-1 rounded-full w-fit">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="uppercase tracking-wider">Verified Purchase / Local Resident</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
