import { useState } from 'react'
import ListingItem from '../ListingItemCard'

const [myListingList, setMyListingList] = useState([])

const myHotel = () => {
    return (
        <div>
            <div>
                <h1>Host New Hotel</h1>
                <button>
                    <img src="https://img.icons8.com/ios/50/000000/plus-math.png" alt="plus" />
                </button>
            </div>
            <div>
                <h1>Currently Hosted Hotels</h1>
                <ul>
                    {{myListingList.map((listing) => (
                        <ListingItem key={listing.id} listingDetails={listing} />
                    ))}}
                </ul>
            </div>
        </div>
    )
}

export default myHotel