import styled from 'styled-components';

export const ListingDetailsContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  padding: 30px 40px;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
  color: #222;
  background-color: #fff;

  @media (max-width: 768px) {
    padding: 20px;
  }

  @media (max-width: 480px) {
    padding: 15px;
  }
`;

export const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #ffffff;
  color: #222222;
  border: 1px solid #e5e5e5;
  border-radius: 8px;

  padding: 8px 14px;
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;
  margin-bottom: 18px;

  transition: all 0.2s ease;

  &:hover {
    background-color: #f7f7f7;
    border-color: #222222;
  }
`;

export const ListingHeader = styled.div`
  margin-bottom: 25px;

  h1 {
    font-size: 30px;
    margin-bottom: 8px;
    color: #222222;
  }

  p {
    color: #717171;
    font-size: 15px;
  }
`;

export const ListingImages = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 10px;
  width: 100%;
  height: 420px;
  overflow: hidden;
  border-radius: 12px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    height: 300px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

export const MainImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;

  @media (max-width: 480px) {
    height: 250px;
    border-radius: 10px;
  }
`;

export const SecondaryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;

  @media (max-width: 480px) {
    height: 220px;
    border-radius: 10px;
  }
`;

export const ListingContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  margin-top: 35px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 25px;
  }
`;

export const ListingInfo = styled.div`
  h2 {
    font-size: 23px;
    margin-bottom: 15px;
    color: #222222;
  }

  h3 {
    margin-top: 25px;
  }

  p {
    color: #555;
  }
`;

export const ListingDescription = styled.p`
  color: #555;
  font-size: 16px;
  line-height: 1.8;
`;

export const ListingPriceCard = styled.div`
  height: fit-content;
  padding: 25px;
  background-color: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 12px;

  h2 {
    display: inline;
    font-size: 25px;
    color: #222222;
    font-weight: 700;
  }

  span {
    color: #717171;
  }

  p {
    text-align: center;
    color: #555555;
    font-size: 14px;
    font-weight: 400;
    margin-top: 16px;
    line-height: 1.5;
  }
`;

export const ReserveButton = styled.button`
  width: 100%;
  padding: 14px;
  margin-top: 25px;
  border: none;
  border-radius: 8px;
  background-color: #ff385c;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background-color: #e31c5f;
  }
`;
