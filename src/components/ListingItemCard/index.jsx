import { Link } from "react-router-dom";
import formatPrice from "../../utils/formatPrice";

import {
  ListingCard,
  ListingImage,
  ListingTitle,
  ListingPrice,
} from "./styledComponent";

const ListingItemCard = ({ listingDetails }) => (
  <Link to={`/listing/${listingDetails.id}`}>
    <ListingCard>
      <ListingImage
        src={listingDetails.img_url_1}
        alt={listingDetails.title}
        loading="lazy"
      />

      <ListingTitle>
        {listingDetails.title}
      </ListingTitle>

      <ListingPrice>
        <strong>{formatPrice(listingDetails.price)}</strong> /night
      </ListingPrice>
    </ListingCard>
  </Link>
);

export default ListingItemCard;
