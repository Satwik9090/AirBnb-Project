import { Link } from 'react-router-dom';
import formatPrice from '../../utils/formatPrice';

import {
  ListingCard,
  ListingImage,
  ListingTitle,
  ListingPrice,
} from './styledComponent';

const ListingItemCard = ({
  listingDetails,
  isHost = false,
  onEdit,
  onDelete,
}) => {
  return (
    <ListingCard>
      <Link to={`/listing/${listingDetails.id}`}>
        <ListingImage
          src={listingDetails.img_url_1}
          alt={listingDetails.title}
          loading='lazy'
        />

        <ListingTitle>{listingDetails.title}</ListingTitle>

        <ListingPrice>
          <strong>{formatPrice(listingDetails.price)}</strong> /night
        </ListingPrice>
      </Link>

      {isHost && (
        <div className='host-actions'>
          <button type='button' onClick={() => onEdit(listingDetails)}>
            Edit
          </button>

          <button type='button' onClick={() => onDelete(listingDetails.id)}>
            Delete
          </button>
        </div>
      )}
    </ListingCard>
  );
};

export default ListingItemCard;
