import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../../utils/api';
import airbnbLongLogo from '../../assets/airbnb-long-logo.svg';

import {
  HeaderContainer,
  LogoContainer,
  HeaderLogo,
  SearchContainer,
  SearchInput,
  HeaderActions,
  HostButton,
  LogoutButton,
} from './styledComponent';

const Header = (props) => {
  const { searchInput, setSearchInput } = props;

  const navigate = useNavigate();

  const [isHost, setIsHost] = useState(false);
  const [checkingHost, setCheckingHost] = useState(true);
  const [hostLoading, setHostLoading] = useState(false);

  // Check whether the logged-in user is already a host
  useEffect(() => {
    const checkHostStatus = async () => {
      try {
        const response = await api.get('/hosts/me');

        setIsHost(response.data.isHost);
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error('Host status error:', error);
        }

        setIsHost(false);
      } finally {
        setCheckingHost(false);
      }
    };

    checkHostStatus();
  }, []);

  // Become a host
  const onClickHostBtn = async () => {
    setHostLoading(true);

    try {
      const response = await api.post('/hosts/become');

      if (response.data.success) {
        setIsHost(true);
        navigate('/my-listings');
      }
    } catch (error) {
      console.error('Become host error:', error);

      if (error.response?.status === 401) {
        navigate('/login');
      } else {
        alert(
          error.response?.data?.message ||
            'Unable to become a host. Please try again.',
        );
      }
    } finally {
      setHostLoading(false);
    }
  };

  // Logout
  const onClickLogoutBtn = async () => {
    try {
      await api.post('/auth/logout');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <HeaderContainer>
      <LogoContainer>
        <HeaderLogo src={airbnbLongLogo} alt='Airbnb Logo' />
      </LogoContainer>

      <SearchContainer>
        <SearchInput
          type='search'
          placeholder='Search'
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
      </SearchContainer>

      <HeaderActions>
        <HostButton
          onClick={onClickHostBtn}
          disabled={checkingHost || hostLoading}
        >
          {hostLoading
            ? 'Please wait...'
            : isHost
              ? 'My Host Dashboard'
              : 'Become a Host'}
        </HostButton>

        <LogoutButton onClick={onClickLogoutBtn}>Logout</LogoutButton>
      </HeaderActions>
    </HeaderContainer>
  );
};

export default Header;
