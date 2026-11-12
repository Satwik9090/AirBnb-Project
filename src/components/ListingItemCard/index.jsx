import formatPrice from '../../utils/formatPrice';

import {
  ListingCard,
  ListingImage,
  ListingTitle,
  ListingPrice,
  HostActions,
  ListingLink,
} from './styledComponent';

const ListingItemCard = ({
  listingDetails,
  isHost = false,
  onEdit,
  onDelete,
}) => {
  return (
    <ListingCard>
      <ListingLink to={`/listing/${listingDetails.id}`}>
        <ListingImage
          src={listingDetails.img_url_1}
          alt={listingDetails.title}
          loading='lazy'
        />

        <ListingTitle>{listingDetails.title}</ListingTitle>

        <ListingPrice>
          <strong>{formatPrice(listingDetails.price)}</strong> /night
        </ListingPrice>
      </ListingLink>

      {isHost && (
        <HostActions>
          <button type='button' onClick={() => onEdit(listingDetails)}>
            Edit
          </button>

          <button type='button' onClick={() => onDelete(listingDetails.id)}>
            Delete
          </button>
        </HostActions>
      )}
    </ListingCard>
  );
};

export default ListingItemCard;
