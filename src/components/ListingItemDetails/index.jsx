import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import BookingModal from '../BookingModal';
import Reviews from '../Reviews';
import ReviewForm from '../ReviewForm';

import {
  ListingDetailsContainer,
  ListingHeader,
  BackButton,
  ListingImages,
  MainImage,
  SecondaryImage,
  ListingContent,
  ListingInfo,
  ListingDescription,
  ListingPriceCard,
  ReserveButton,
} from './styledComponent';

const ListingDetails = () => {
  const [listingInfo, setListingInfo] = useState({});
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [reviewRefresh, setReviewRefresh] = useState(0);

  const navigate = useNavigate();
  const { id } = useParams();

  const onClickBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const getListingData = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/listings/`);

        const data = await response.json();

        if (!response.ok) {
          throw new Error('Unable to fetch listing.');
        }

        const desiredListing = data.listings.find(
          (listing) => listing.id === parseInt(id, 10),
        );

        if (!desiredListing) {
          throw new Error('Listing not found.');
        }

        const formattedData = {
          id: desiredListing.id,
          title: desiredListing.title,
          location: desiredListing.location,
          country: desiredListing.country,
          description: desiredListing.description,
          price: desiredListing.price,
          imgUrl1: desiredListing.img_url_1,
          imgUrl2: desiredListing.img_url_2,
        };

        setListingInfo(formattedData);
      } catch (error) {
        console.error('Listing fetch error:', error);
      }
    };

    getListingData();
  }, [id]);

  return (
    <ListingDetailsContainer>
      <BackButton onClick={onClickBack}>Back</BackButton>

      <ListingHeader>
        <h1>{listingInfo.title}</h1>
        <p>
          {listingInfo.location}, {listingInfo.country}
        </p>
      </ListingHeader>

      <ListingImages>
        <MainImage src={listingInfo.imgUrl1} alt='Main property' />

        <SecondaryImage src={listingInfo.imgUrl2} alt='Property interior' />
      </ListingImages>

      <ListingContent>
        <ListingInfo>
          <h2>About this property</h2>

          <ListingDescription>{listingInfo.description}</ListingDescription>

          <hr />

          <h3>Location</h3>
          <p>
            {listingInfo.location}, {listingInfo.country}
          </p>
        </ListingInfo>

        <ListingPriceCard>
          <h2>₹{listingInfo.price}</h2>
          <span> per night</span>

          <ReserveButton onClick={() => setShowBookingModal(true)}>
            Reserve
          </ReserveButton>

          <p>You won't be charged yet</p>
        </ListingPriceCard>
      </ListingContent>
      <ReviewForm
        listingId={listingInfo.id}
        onReviewSubmitted={() => setReviewRefresh((prev) => prev + 1)}
      />

      <Reviews listingId={listingInfo.id} refreshTrigger={reviewRefresh} />
      {showBookingModal && (
        <BookingModal
          listing={listingInfo}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </ListingDetailsContainer>
  );
};

export default ListingDetails;
