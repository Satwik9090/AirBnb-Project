import { useEffect, useState } from 'react';
import { ClipLoader } from 'react-spinners';

import Header from '../Header';
import ListingItemCard from '../ListingItemCard';

import {
  HomeContainer,
  ListingSection,
  ListingGrid,
  ErrorMessage,
  LoaderContainer,
} from './styledComponent';

const Home = () => {
  const [searchInput, setSearchInput] = useState('');
  const [listingList, setListingList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const getListings = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/listings');

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Failed to fetch listings');
        }

        setListingList(data.listings);
      } catch (error) {
        setError(true);
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    getListings();
  }, []);

  // Filter listings based on search input
  const filteredListings = listingList.filter((listing) => {
    const searchValue = searchInput.toLowerCase().trim();

    return (
      listing.title?.toLowerCase().includes(searchValue) ||
      listing.location?.toLowerCase().includes(searchValue) ||
      listing.country?.toLowerCase().includes(searchValue)
    );
  });

  return (
    <HomeContainer>
      <Header searchInput={searchInput} setSearchInput={setSearchInput} />

      {error && <ErrorMessage>{errorMessage}</ErrorMessage>}

      {loading ? (
        <LoaderContainer>
          <ClipLoader color='#FF385C' size={45} />
        </LoaderContainer>
      ) : (
        <ListingSection>
          {filteredListings.length === 0 ? (
            <p>No listings found for "{searchInput}".</p>
          ) : (
            <ListingGrid>
              {filteredListings.map((listing) => (
                <ListingItemCard key={listing.id} listingDetails={listing} />
              ))}
            </ListingGrid>
          )}
        </ListingSection>
      )}
    </HomeContainer>
  );
};

export default Home;
