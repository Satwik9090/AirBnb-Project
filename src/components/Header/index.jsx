import { useNavigate } from "react-router-dom";
import airbnbLogo from "../../assets/airbnb-logo.png";

const Header = (props) => {
    const { searchInput, setSearchInput } = props;
    const navigate = useNavigate();

    const onClickLogoutBtn = () => {
        navigate("/login");
    }

    const onChangeSearchInput = (event) => {
        setSearchInput(event.target.value);
    }

    return (
        <nav className="header-container">
            <div>
                <img src={airbnbLogo} alt="AirBnb Logo" className="header-logo" />
            </div>
            <div className="search-container">
                <input type='search' placeholder='Search' value={searchInput} className='search-input' onChange={onChangeSearchInput} />
            </div>
            <div>
                <button className="host-button">Become a Host</button>
                <button className="logout-button" onClick={onClickLogoutBtn}>Logout</button>
            </div>
        </nav>
    );
};

export default Header