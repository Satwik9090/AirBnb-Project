import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../../utils/api';

import EditListingModal from '../EditListingModal';
import CreateListingModal from '../CreateListingModal';
import ListingItemCard from '../ListingItemCard';
import BookingRequests from '../BookingRequest';
import ConfirmedBookings from '../ConfirmedBookings';

import {
  DashboardContainer,
  DashboardHeader,
  AddButton,
  ListingSection,
  ListingList,
  EmptyMessage,
  BackButton,
} from './styledComponent';

const MyListingDashboard = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [myListingList, setMyListingList] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch listings whenever refreshKey changes
  useEffect(() => {
    let ignore = false;

    const fetchMyListings = async () => {
      try {
        const response = await api.get('/listings/my-listings');

        if (!ignore) {
          setMyListingList(response.data.listings || []);
          setErrorMsg('');
        }
      } catch (error) {
        if (!ignore) {
          console.error('Fetch my listings error:', error);

          if (error.response?.status === 401) {
            navigate('/login');
          } else {
            setErrorMsg(
              error.response?.data?.message || 'Unable to fetch your listings.',
            );
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchMyListings();

    return () => {
      ignore = true;
    };
  }, [navigate, refreshKey]);

  // Navigate back to the previous page
  const handleBack = () => {
    navigate(-1);
  };

  // Refresh dashboard after creating a listing
  const handleListingCreated = () => {
    setShowModal(false);
    setRefreshKey((previousKey) => previousKey + 1);
  };

  // Retry fetching listings
  const handleRetry = () => {
    setLoading(true);
    setRefreshKey((previousKey) => previousKey + 1);
  };

  const handleEditListing = (listing) => {
    setSelectedListing(listing);
  };

  // Delete a listing
  const handleDeleteListing = async (listingId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this listing?',
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/listings/${listingId}`);

      // Refresh the dashboard
      setRefreshKey((previousKey) => previousKey + 1);
    } catch (error) {
      console.error('Delete listing error:', error);

      alert(error.response?.data?.message || 'Unable to delete this listing.');
    }
  };

  return (
    <DashboardContainer>
      <DashboardHeader>
        <BackButton type='button' onClick={handleBack}>
          Back
        </BackButton>

        <div className='dashboard-title'>
          <h1>Host New Hotel</h1>
          <p>Share your property with travelers around the world.</p>
        </div>

        <AddButton onClick={() => setShowModal(true)}>
          <img
            src='https://img.icons8.com/ios/50/ffffff/plus-math.png'
            alt='plus'
          />
          Add New Listing
        </AddButton>
      </DashboardHeader>

      <ListingSection>
        <h1>Currently Hosted Hotels</h1>
        <p>Manage and view all your listed properties.</p>

        {loading ? (
          <p>Loading your listings...</p>
        ) : errorMsg ? (
          <EmptyMessage>
            <h3>{errorMsg}</h3>
            <button onClick={handleRetry}>Try Again</button>
          </EmptyMessage>
        ) : myListingList.length > 0 ? (
          <ListingList>
            {myListingList.map((listing) => (
              <ListingItemCard
                key={listing.id}
                listingDetails={listing}
                isHost={true}
                onEdit={handleEditListing}
                onDelete={handleDeleteListing}
              />
            ))}
          </ListingList>
        ) : (
          <EmptyMessage>
            <h3>No hotels listed yet</h3>
            <p>Click "Add New Listing" to host your first property.</p>
          </EmptyMessage>
        )}
      </ListingSection>

      <BookingRequests />
      <ConfirmedBookings />

      {showModal && (
        <CreateListingModal
          onClose={() => setShowModal(false)}
          onListingCreated={handleListingCreated}
        />
      )}

      {selectedListing && (
        <EditListingModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onListingUpdated={() => {
            setSelectedListing(null);
            setRefreshKey((previousKey) => previousKey + 1);
          }}
        />
      )}
    </DashboardContainer>
  );
};

export default MyListingDashboard;
