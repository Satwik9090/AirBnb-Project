import { useEffect, useState } from 'react';
import api from '../../utils/api';

import {
  ConfirmedBookingsContainer,
  BookingCard,
  SectionTitle,
  BookingInfo,
  EmptyMessage,
} from './styledComponent';

const ConfirmedBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchConfirmedBookings = async () => {
      try {
        const response = await api.get('/bookings/host-confirmed');
        setBookings(response.data.bookings);
      } catch (error) {
        setErrorMsg('Failed to load confirmed bookings.');
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchConfirmedBookings();
  }, []);

  return (
    <ConfirmedBookingsContainer>
      <SectionTitle>Confirmed Bookings</SectionTitle>

      {loading && <p>Loading bookings...</p>}

      {errorMsg && <p>{errorMsg}</p>}

      {!loading && !errorMsg && bookings.length === 0 && (
        <EmptyMessage>No confirmed bookings yet.</EmptyMessage>
      )}

      {!loading &&
        !errorMsg &&
        bookings.map((booking) => (
          <BookingCard key={booking.booking_id}>
            <BookingInfo>
              <h3>{booking.listing_title}</h3>
              <p>Guest: {booking.guest_name}</p>
              <p>Email: {booking.guest_email}</p>
              <p>
                Location: {booking.location}, {booking.country}
              </p>
              <p>Check-in: {booking.check_in}</p>
              <p>Check-out: {booking.check_out}</p>
              <p>Guests: {booking.guests}</p>
              <p>Total: ₹{booking.total_price}</p>
              <p>Status: Confirmed</p>
            </BookingInfo>
          </BookingCard>
        ))}
    </ConfirmedBookingsContainer>
  );
};

export default ConfirmedBookings;
