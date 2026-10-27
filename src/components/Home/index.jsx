import { useState } from "react";

import Header from "../Header";

const Home = () => {
    const [searchInput, setSearchInput] = useState("");
    const [hotelList, setHotelList] = useState([]);

    return (
        <div className="home-container">
            <Header searchInput={searchInput} setSearchInput={setSearchInput} />
            <div>
                <ul>
                    {hotelList.map((hotel) => (
                        <li key={hotel.id}>
                            <img src={hotel.image} alt={hotel.name} />
                            <h1>{hotel.name}</h1>
                            <p>{hotel.price}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        );
};

export default Home;
