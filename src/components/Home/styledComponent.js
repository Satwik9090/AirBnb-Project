import styled from 'styled-components';

export const HomeContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: #ffffff;
`;

export const ListingSection = styled.main`
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 32px 5%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px 20px;
  }

  @media (max-width: 480px) {
    padding: 20px 16px;
  }
`;

export const ListingGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px 24px;

  width: 100%;
  padding: 0;
  margin: 0;
  list-style: none;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px 20px;
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 18px;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const ErrorMessage = styled.p`
  max-width: 600px;
  margin: 40px auto;
  padding: 16px 20px;

  background-color: #fff0f0;
  border: 1px solid #ffd6d6;
  border-radius: 10px;

  color: #d93025;
  font-size: 15px;
  text-align: center;
  line-height: 1.5;
`;

export const LoaderContainer = styled.div`
  min-height: 60vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;
