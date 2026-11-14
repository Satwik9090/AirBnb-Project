import { useEffect, useState } from 'react';
import api from '../../utils/api';

import {
  ReviewsContainer,
  ReviewsHeader,
  ReviewsHeading,
  ReviewCount,
  ReviewsList,
  ReviewCard,
  ReviewTop,
  GuestInfo,
  GuestAvatar,
  GuestName,
  ReviewMeta,
  Rating,
  ReviewComment,
  ReviewDate,
  EmptyState,
  EmptyIcon,
  EmptyTitle,
  EmptyMessage,
  StatusMessage,
} from './styledComponent';

const Reviews = ({ listingId, refreshTrigger }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/reviews/${listingId}`);
        setReviews(response.data.reviews || []);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setError('We couldn’t load the reviews. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (listingId) {
      fetchReviews();
    }
  }, [listingId, refreshTrigger]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <ReviewsContainer>
      <ReviewsHeader>
        <ReviewsHeading>Guest reviews</ReviewsHeading>
        <ReviewCount>
          {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
        </ReviewCount>
      </ReviewsHeader>

      {loading ? (
        <StatusMessage>Loading reviews...</StatusMessage>
      ) : error ? (
        <StatusMessage>{error}</StatusMessage>
      ) : reviews.length === 0 ? (
        <EmptyState>
          <EmptyIcon>☆</EmptyIcon>
          <EmptyTitle>No reviews yet</EmptyTitle>
          <EmptyMessage>
            Be the first to share your experience at this listing.
          </EmptyMessage>
        </EmptyState>
      ) : (
        <ReviewsList>
          {reviews.map((review) => (
            <ReviewCard key={review.id}>
              <ReviewTop>
                <GuestInfo>
                  <GuestAvatar>
                    {(review.guest_name || 'G').charAt(0).toUpperCase()}
                  </GuestAvatar>

                  <div>
                    <GuestName>{review.guest_name || 'Guest'}</GuestName>
                    <ReviewMeta>
                      <ReviewDate>{formatDate(review.created_at)}</ReviewDate>
                    </ReviewMeta>
                  </div>
                </GuestInfo>

                <Rating aria-label={`${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}
                  <span>{'☆'.repeat(5 - review.rating)}</span>
                </Rating>
              </ReviewTop>

              <ReviewComment>
                {review.comment || 'No written comment.'}
              </ReviewComment>
            </ReviewCard>
          ))}
        </ReviewsList>
      )}
    </ReviewsContainer>
  );
};

export default Reviews;
