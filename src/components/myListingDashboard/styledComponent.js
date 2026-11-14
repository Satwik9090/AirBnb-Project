import styled from 'styled-components';

export const DashboardContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 40px 30px;
  box-sizing: border-box;

  font-family: Arial, sans-serif;
  color: #222;
  background: #fff;

  @media (max-width: 1200px) {
    padding: 35px 25px;
  }

  @media (max-width: 768px) {
    padding: 30px 20px;
  }

  @media (max-width: 480px) {
    padding: 22px 15px;
  }

  @media (max-width: 320px) {
    padding: 18px 12px;
  }
`;

export const DashboardHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  gap: 20px;

  padding-bottom: 30px;
  border-bottom: 1px solid #eee;
  margin-bottom: 40px;

  /* Heading in the center */
  .dashboard-title {
    text-align: center;

    h1 {
      font-size: 28px;
      line-height: 1.3;
      margin: 0 0 8px;
      color: #222;
    }

    p {
      color: #888;
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 20px;

    .dashboard-title {
      grid-column: 1 / -1;
      grid-row: 1;
      text-align: center;

      h1 {
        font-size: 25px;
      }
    }
  }

  @media (max-width: 480px) {
    padding-bottom: 20px;
    margin-bottom: 25px;

    gap: 15px;

    .dashboard-title h1 {
      font-size: 21px;
    }

    .dashboard-title p {
      font-size: 13px;
    }
  }
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  max-width: 70px;
  background: #ffffff;
  color: #333333;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  span {
    font-size: 20px;
  }

  &:hover {
    background: #f7f7f7;
  }

  @media (max-width: 480px) {
    top: 10px;
    left: 10px;
    padding: 8px 13px;
  }
`;

export const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  justify-self: flex-end;
  gap: 10px;
  flex-shrink: 0;
  background: #ff385c;
  max-width: 220px;
  color: white;
  border: none;
  padding: 13px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  img {
    width: 18px;
    height: 18px;
    object-fit: contain;
  }

  &:hover {
    background: #e31c5f;
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 3px solid rgba(255, 56, 92, 0.3);
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 14px 18px;
  }

  @media (max-width: 320px) {
    font-size: 13px;
    padding: 12px 14px;
  }

  @media (min-width: 1600px) {
    padding: 15px 24px;
    font-size: 15px;
  }
`;

export const ListingSection = styled.section`
  width: 100%;
  min-width: 0;

  h1 {
    font-size: 23px;
    line-height: 1.3;
    margin: 0 0 8px;
    color: #222222;
  }

  p {
    font-size: 14px;
    line-height: 1.5;
    color: #888;
    margin: 0 0 25px;
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 21px;
    }
  }

  @media (max-width: 480px) {
    h1 {
      font-size: 19px;
    }

    p {
      font-size: 13px;
      margin-bottom: 20px;
    }
  }

  @media (min-width: 1600px) {
    h1 {
      font-size: 26px;
    }

    p {
      font-size: 15px;
    }
  }
`;

export const ListingList = styled.ul`
  width: 100%;
  min-width: 0;
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;

  @media (max-width: 900px) {
    gap: 20px;
  }

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  @media (max-width: 480px) {
    gap: 16px;
  }

  @media (min-width: 1600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px;
  }
`;

export const EmptyMessage = styled.div`
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  padding: 55px 20px;
  border: 1px dashed #ddd;
  border-radius: 12px;

  h3 {
    font-size: 18px;
    line-height: 1.4;
    margin: 0 0 10px;
  }

  p {
    color: #888;
    font-size: 14px;
    line-height: 1.5;
    margin: 0;
  }

  @media (max-width: 768px) {
    padding: 40px 18px;
  }

  @media (max-width: 480px) {
    padding: 32px 15px;

    h3 {
      font-size: 16px;
    }

    p {
      font-size: 13px;
    }
  }

  @media (max-width: 320px) {
    padding: 25px 12px;
  }

  @media (min-width: 1600px) {
    padding: 65px 25px;

    h3 {
      font-size: 20px;
    }

    p {
      font-size: 15px;
    }
  }
`;
