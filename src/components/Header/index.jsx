import { useNavigate } from "react-router-dom";
import airbnbLongLogo from "../../assets/airbnb-long-logo.svg";

import {
  HeaderContainer,
  LogoContainer,
  HeaderLogo,
  SearchContainer,
  SearchInput,
  HeaderActions,
  HostButton,
  LogoutButton,
} from "./styledComponent";

const Header = (props) => {
    const { searchInput, setSearchInput } = props;
    const navigateToLogin = useNavigate();
    const navigateToMyHotels = useNavigate();

    const onClickLogoutBtn = () => {
        navigateToLogin("/login");
    }

    const onClickHostBtn = () => {
        navigateToMyHotels("/my-listings");
    }

    return (
        <HeaderContainer>
            <LogoContainer>
                <HeaderLogo src={airbnbLongLogo} alt="AirBnb Logo" />
            </LogoContainer>
            <SearchContainer>
                <SearchInput
                    type="search"
                    placeholder="Search"
                    value={searchInput}
                    onChange={event => setSearchInput(event.target.value)}
                />
            </SearchContainer>
            <HeaderActions>
                <HostButton onClick={onClickHostBtn}>Become a Host</HostButton>
                <LogoutButton onClick={onClickLogoutBtn}>Logout</LogoutButton>
            </HeaderActions>
        </HeaderContainer>
    );
};

export default Header