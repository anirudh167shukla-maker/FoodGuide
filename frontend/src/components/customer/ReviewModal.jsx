import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { RatingStars } from '../common/RatingStars';
import { Sparkles } from 'lucide-react';

export const ReviewModal = ({ isOpen, onClose, onSubmit, order }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return;
    setSubmitting(true);
    try {
      await onSubmit({ rating, comment });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Your Dining Experience">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="text-center py-2">
          <p className="text-xs text-slate-500 mb-3">
            How was the food and delivery service for{' '}
            <span className="font-bold text-slate-800">{order?.restaurant_name || 'your order'}</span>?
          </p>
          <div className="flex justify-center">
            <RatingStars
              rating={rating}
              size={32}
              interactive={true}
              onRatingChange={(newVal) => setRating(newVal)}
            />
          </div>
          <p className="text-xs font-bold text-orange-600 mt-2">
            {rating === 5 && 'Outstanding! 🌟'}
            {rating === 4 && 'Very Good! 👍'}
            {rating === 3 && 'Average 🙂'}
            {rating === 2 && 'Below Expectation 😕'}
            {rating === 1 && 'Disappointing 😞'}
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Write a brief review (Optional)
          </label>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell others what you loved about the food, packaging, or speed..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Skip
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-orange-500/20 disabled:opacity-50 flex items-center gap-1.5"
          >
            <Sparkles size={14} />
            <span>{submitting ? 'Submitting...' : 'Submit Rating'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
