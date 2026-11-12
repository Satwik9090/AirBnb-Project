import { useEffect, useState } from 'react';
import api from '../../utils/api';

import {
  ReviewsContainer,
  ReviewsHeading,
  ReviewsList,
  ReviewCard,
  GuestName,
  Rating,
  ReviewComment,
  ReviewDate,
  EmptyMessage,
} from './styledComponent';

const Reviews = ({ listingId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/reviews/${listingId}`);
        setReviews(response.data.reviews);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setError('Unable to load reviews.');
      } finally {
        setLoading(false);
      }
    };

    if (listingId) {
      fetchReviews();
    }
  }, [listingId]);

  if (loading) return <p>Loading reviews...</p>;

  if (error) return <p>{error}</p>;

  return (
    <ReviewsContainer>
      <ReviewsHeading>Guest Reviews ({reviews.length})</ReviewsHeading>

      {reviews.length === 0 ? (
        <EmptyMessage>
          No reviews yet. Be the first to review this listing!
        </EmptyMessage>
      ) : (
        <ReviewsList>
          {reviews.map((review) => (
            <ReviewCard key={review.id}>
              <GuestName>{review.guest_name}</GuestName>

              <Rating>
                {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
              </Rating>

              <ReviewComment>
                {review.comment || 'No written comment.'}
              </ReviewComment>

              <ReviewDate>
                {new Date(review.created_at).toLocaleDateString()}
              </ReviewDate>
            </ReviewCard>
          ))}
        </ReviewsList>
      )}
    </ReviewsContainer>
  );
};

export default Reviews;
