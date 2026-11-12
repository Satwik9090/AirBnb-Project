import { useEffect, useState } from 'react';
import api from '../../utils/api';

import {
  RequestsContainer,
  RequestCard,
  RequestDetails,
  StatusLabel,
  Message,
  ActionButtons,
} from './styledComponent';

const BookingRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchBookingRequests = async () => {
      try {
        const response = await api.get('/bookings/host-requests');

        if (response.data.success) {
          setRequests(response.data.requests);
        }
      } catch (error) {
        setErrorMsg(
          error.response?.data?.message || 'Failed to load booking requests.',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookingRequests();
  }, []);

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      setErrorMsg('');

      const response = await api.put(`/bookings/${bookingId}/status`, {
        status,
      });

      if (response.data.success) {
        // Remove the request from the pending list
        setRequests((previousRequests) =>
          previousRequests.filter(
            (request) => request.booking_id !== bookingId,
          ),
        );
      }
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || 'Failed to update booking status.',
      );
    }
  };

  if (loading) {
    return <Message>Loading booking requests...</Message>;
  }

  if (errorMsg) {
    return <Message>{errorMsg}</Message>;
  }

  return (
    <RequestsContainer>
      <h2>Booking Requests</h2>

      {requests.length === 0 ? (
        <Message>No pending booking requests.</Message>
      ) : (
        requests.map((request) => (
          <RequestCard key={request.booking_id}>
            <h3>{request.listing_title}</h3>

            <RequestDetails>
              <p>
                <strong>Guest:</strong> {request.guest_name}
              </p>
              <p>
                <strong>Email:</strong> {request.guest_email}
              </p>
              <p>
                <strong>Location:</strong> {request.location}, {request.country}
              </p>
              <p>
                <strong>Check-in:</strong> {request.check_in}
              </p>
              <p>
                <strong>Check-out:</strong> {request.check_out}
              </p>
              <p>
                <strong>Guests:</strong> {request.guests}
              </p>
              <p>
                <strong>Total:</strong> ₹{request.total_price}
              </p>
            </RequestDetails>

            <StatusLabel>Pending</StatusLabel>
            <ActionButtons>
              <button
                type='button'
                onClick={() =>
                  handleUpdateStatus(request.booking_id, 'confirmed')
                }
              >
                Accept
              </button>

              <button
                type='button'
                onClick={() =>
                  handleUpdateStatus(request.booking_id, 'cancelled')
                }
              >
                Reject
              </button>
            </ActionButtons>
          </RequestCard>
        ))
      )}
    </RequestsContainer>
  );
};

export default BookingRequests;
