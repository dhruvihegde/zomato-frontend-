import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import reviewService from '../services/reviewService';
import './Reviews.css';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  const [newReview, setNewReview] = useState({
    restaurantName: '',
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await reviewService.getAllReviews();
      setReviews(data);
      setError('');
    } catch (err) {
      setError('Failed to load reviews');
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Please login to submit a review');
      return;
    }

    if (!newReview.restaurantName || !newReview.comment) {
      alert('Please fill in all fields');
      return;
    }

    try {
      await reviewService.createReview(newReview);
      alert('Thank you for your review!');
      setNewReview({ restaurantName: '', rating: 5, comment: '' });
      fetchReviews();
    } catch (err) {
      alert('Failed to submit review: ' + err);
    }
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : 0;

  if (loading) {
    return (
      <div className="reviews-page">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h2>Loading reviews...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="reviews-hero">
        <h1>Customer Reviews</h1>
        <p>See what our customers are saying about us</p>
        {reviews.length > 0 && (
          <div className="average-rating">
            <div className="rating-number">{averageRating}</div>
            <div className="rating-stars">{renderStars(Math.round(averageRating))}</div>
            <div className="rating-count">Based on {reviews.length} reviews</div>
          </div>
        )}
      </div>

      <div className="container">
        <div className="reviews-layout">
          {/* --- Reviews List --- */}
          <div className="reviews-list">
            <h2>What Our Customers Say</h2>
            {error && <p style={{ color: '#e23744', textAlign: 'center' }}>{error}</p>}
            {reviews.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                No reviews yet. Be the first to review!
              </p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="review-card">
                  <div className="review-header">
                    <div className="review-avatar">
                      {review.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="review-meta">
                      <h3>{review.user.name}</h3>
                      <div className="review-rating">{renderStars(review.rating)}</div>
                      <p className="review-restaurant">
                        Ordered from: {review.restaurantName}
                      </p>
                    </div>
                    <div className="review-date">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* --- Review Form --- */}
          <div className="review-form-container">
            <h2>Write a Review</h2>
            {!isAuthenticated && (
              <p style={{ color: '#e23744', marginBottom: '20px' }}>
                Please login to submit a review
              </p>
            )}

            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-group">
                <label>Restaurant Name *</label>
                <input
                  type="text"
                  value={newReview.restaurantName}
                  onChange={(e) =>
                    setNewReview({ ...newReview, restaurantName: e.target.value })
                  }
                  placeholder="Which restaurant did you order from?"
                  required
                  disabled={!isAuthenticated}
                />
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <select
                  value={newReview.rating}
                  onChange={(e) =>
                    setNewReview({ ...newReview, rating: parseInt(e.target.value) })
                  }
                  disabled={!isAuthenticated}
                >
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Very Good</option>
                  <option value="3">3 Stars - Good</option>
                  <option value="2">2 Stars - Fair</option>
                  <option value="1">1 Star - Poor</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Review *</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview({ ...newReview, comment: e.target.value })
                  }
                  placeholder="Share your experience..."
                  rows="6"
                  required
                  disabled={!isAuthenticated}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-review-btn"
                disabled={!isAuthenticated}
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
