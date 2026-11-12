import { useState } from 'react';

import api from '../../utils/api';

import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  CloseButton,
  BookingForm,
  FormGroup,
  FormInput,
  GuestSelect,
  BookingSummary,
  SubmitButton,
} from './styledComponent';

const BookingModal = ({ listing, onClose }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [reviewed, setReviewed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const pricePerNight = Number(listing.price) || 0;
  const totalPrice = nights * pricePerNight;

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      setErrorMsg('Please select both check-in and check-out dates.');
      return;
    }

    if (nights <= 0) {
      setErrorMsg('Check-out must be after check-in.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      setReviewed(false);

      const response = await api.post('/bookings', {
        listing_id: listing.id,
        check_in: checkIn,
        check_out: checkOut,
        guests: Number(guests),
      });

      if (response.data.success) {
        setBookingDetails(response.data.booking);
        setReviewed(true);
        setErrorMsg('');
      }
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
          'Unable to submit your booking. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <h2>Reserve your stay</h2>

          <CloseButton type='button' onClick={onClose}>
            ×
          </CloseButton>
        </ModalHeader>

        <BookingForm onSubmit={handleSubmit}>
          <FormGroup>
            <label>Check-in</label>
            <FormInput
              type='date'
              min={minDate}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setReviewed(false);
                setErrorMsg('');
              }}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Check-out</label>
            <FormInput
              type='date'
              min={checkIn || minDate}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setReviewed(false);
                setErrorMsg('');
              }}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Guests</label>
            <GuestSelect
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                setReviewed(false);
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </GuestSelect>
          </FormGroup>

          {nights > 0 && (
            <BookingSummary>
              <h3>Price details</h3>

              <p>
                {formattedPrice(pricePerNight)} × {nights}{' '}
                {nights === 1 ? 'night' : 'nights'}
              </p>

              <p>Guests: {guests}</p>

              <hr />

              <strong>Estimated total: {formattedPrice(totalPrice)}</strong>
            </BookingSummary>
          )}

          {errorMsg && <p className='error-message'>{errorMsg}</p>}

          {!reviewed && (
            <SubmitButton type='submit' disabled={loading}>
              {loading ? 'Submitting...' : 'Submit booking'}
            </SubmitButton>
          )}

          {reviewed && bookingDetails && (
            <BookingSummary>
              <h3>✓ Booking request received!</h3>
              <p>
                <span>Booking ID</span>
                <strong>#{bookingDetails.id}</strong>
              </p>
              <p>
                <span>Check-in</span>
                <strong>{bookingDetails.check_in}</strong>
              </p>
              <p>
                <span>Check-out</span>
                <strong>{bookingDetails.check_out}</strong>
              </p>
              <p>
                <span>Guests</span>
                <strong>{bookingDetails.guests}</strong>
              </p>
              <hr />
              <strong>
                Total: {formattedPrice(bookingDetails.total_price)}
              </strong>
              <p>
                <span>Status</span>
                <span className='booking-status'>{bookingDetails.status}</span>
              </p>
              <div className='confirmation-message'>
                Your booking request has been submitted successfully. It is
                awaiting confirmation.
              </div>
              <SubmitButton type='button' onClick={onClose}>
                Close
              </SubmitButton>
            </BookingSummary>
          )}
        </BookingForm>
      </ModalContent>
    </ModalOverlay>
  );
};

export default BookingModal;
