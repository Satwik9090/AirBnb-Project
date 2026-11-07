import styled from 'styled-components';

export const HeaderContainer = styled.nav`
  width: 100%;
  min-height: 80px;
  padding: 12px 5%;
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  background-color: #ffffff;
  border-bottom: 1px solid #ebebeb;

  @media (max-width: 768px) {
    padding: 12px 20px;
    gap: 16px;
    flex-wrap: wrap;
  }

  @media (max-width: 480px) {
    padding: 12px 16px;
    gap: 12px;
  }
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const HeaderLogo = styled.img`
  display: block;
  width: clamp(90px, 10vw, 120px);
  height: auto;
  max-width: 100%;
  object-fit: contain;
  flex-shrink: 0;
`;

export const SearchContainer = styled.div`
  flex: 1;
  max-width: 450px;
  min-width: 150px;

  @media (max-width: 768px) {
    order: 3;
    max-width: none;
    flex-basis: 100%;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 20px;
  box-sizing: border-box;

  border: 1px solid #dddddd;
  border-radius: 30px;
  background-color: #ffffff;

  color: #222222;
  font-size: 14px;
  outline: none;

  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;

  &::placeholder {
    color: #717171;
  }

  &:hover {
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
  }

  &:focus {
    border-color: #ff385c;
    box-shadow: 0 0 0 3px rgba(255, 56, 92, 0.1);
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  flex-shrink: 0;
`;

export const HostButton = styled.button`
  padding: 12px 16px;
  border: none;
  border-radius: 25px;
  background-color: transparent;

  color: #222222;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background-color: #f7f7f7;
  }
`;

export const LogoutButton = styled.button`
  padding: 12px 20px;
  border: none;
  border-radius: 25px;

  background-color: #ff385c;
  color: #ffffff;

  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  transition: background-color 0.2s ease;

  &:hover {
    background-color: #e31c5f;
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 360px) {
    padding: 10px 13px;
    font-size: 12px;
  }
`;
