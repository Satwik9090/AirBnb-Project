import { useEffect, useState } from 'react';
import api from '../../utils/api';

import {
  ReviewFormContainer,
  FormHeading,
  FormLabel,
  BookingSelect,
  RatingContainer,
  StarButton,
  ReviewTextarea,
  SubmitButton,
  FormMessage,
  StateCard,
  StateIcon,
  StateTitle,
  StateDescription,
} from './styledComponent';

const ReviewForm = ({ listingId, onReviewSubmitted }) => {
  const [bookings, setBookings] = useState([]);
  const [bookingId, setBookingId] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEligibleBookings = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(
          `/reviews/${listingId}/eligible-bookings`,
        );

        setBookings(response.data.bookings || []);
      } catch (err) {
        console.error('Error fetching eligible bookings:', err);
        setError('Unable to load your eligible bookings.');
      } finally {
        setLoading(false);
      }
    };

    if (listingId) {
      fetchEligibleBookings();
    }
  }, [listingId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    if (!bookingId) {
      setError('Please select a booking.');
      return;
    }

    if (rating < 1 || rating > 5) {
      setError('Please select a rating.');
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post('/reviews', {
        booking_id: Number(bookingId),
        rating,
        comment,
      });

      setMessage(
        response.data.message || 'Your review was submitted successfully.',
      );

      setBookings((prev) =>
        prev.filter((booking) => booking.booking_id !== Number(bookingId)),
      );

      setBookingId('');
      setRating(0);
      setComment('');

      if (onReviewSubmitted) {
        onReviewSubmitted();
      }
    } catch (err) {
      console.error('Error submitting review:', err);

      setError(err.response?.data?.message || 'Unable to submit your review.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <StateCard $variant='info' role='status'>
        <StateIcon>◷</StateIcon>
        <StateTitle>Loading review form</StateTitle>
        <StateDescription>Checking your completed bookings...</StateDescription>
      </StateCard>
    );
  }

  if (error && bookings.length === 0) {
    return (
      <StateCard $variant='error' role='alert'>
        <StateIcon>!</StateIcon>
        <StateTitle>Something went wrong</StateTitle>
        <StateDescription>{error}</StateDescription>
      </StateCard>
    );
  }

  if (bookings.length === 0) {
    return (
      <StateCard $variant='info'>
        <StateIcon>☆</StateIcon>
        <StateTitle>No eligible bookings</StateTitle>
        <StateDescription>
          You have no eligible bookings to review for this listing. Once you
          complete a stay, you can share your experience here.
        </StateDescription>
      </StateCard>
    );
  }

  return (
    <ReviewFormContainer onSubmit={handleSubmit}>
      <FormHeading>Write a Review</FormHeading>

      <FormLabel htmlFor='booking'>Select your booking</FormLabel>

      <BookingSelect
        id='booking'
        value={bookingId}
        onChange={(e) => setBookingId(e.target.value)}
      >
        <option value=''>Choose a booking</option>

        {bookings.map((booking) => (
          <option key={booking.booking_id} value={booking.booking_id}>
            Booking #{booking.booking_id} - Checkout:{' '}
            {new Date(booking.check_out).toLocaleDateString()}
          </option>
        ))}
      </BookingSelect>

      <FormLabel>Rate your experience</FormLabel>

      <RatingContainer>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarButton
            key={star}
            type='button'
            $active={star <= rating}
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={rating === star}
          >
            ★
          </StarButton>
        ))}
      </RatingContainer>

      <FormLabel htmlFor='comment'>Your review</FormLabel>

      <ReviewTextarea
        id='comment'
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder='Share your experience...'
        rows={4}
      />

      {error && (
        <FormMessage $error role='alert'>
          <span>!</span>
          {error}
        </FormMessage>
      )}

      {message && (
        <FormMessage $success role='status'>
          <span>✓</span>
          {message}
        </FormMessage>
      )}

      <SubmitButton type='submit' disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Review'}
      </SubmitButton>
    </ReviewFormContainer>
  );
};

export default ReviewForm;
