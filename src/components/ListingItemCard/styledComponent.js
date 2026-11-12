import styled from 'styled-components';
import { Link } from 'react-router-dom';

// Main card
export const ListingCard = styled.li`
  width: 100%;
  min-width: 0;
  list-style: none;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

export const ListingLink = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  text-decoration: none;
  text-align: left;
`;

// Property image

export const ListingImage = styled.img`
  display: block;
  width: 100%;
  max-width: 260px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 12px;
  background-color: #f1f1f1;

  @media (max-width: 768px) {
    max-width: 220px;
  }

  @media (max-width: 480px) {
    max-width: 100%;
    aspect-ratio: 16 / 10;
  }
`;

// Property title
export const ListingTitle = styled.h2`
  margin: 9px 0 4px;
  color: #222222;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

// Property price
export const ListingPrice = styled.p`
  margin: 0;
  color: #222222;
  font-size: 13px;
  line-height: 1.5;

  strong {
    font-weight: 600;
  }
`;

export const HostActions = styled.div`
  display: flex;
  gap: 12px;

  button {
    padding: 9px 20px;
    border: none;
    border-radius: 7px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  button:first-child {
    background: #f1f1f1;
    color: #333;

    &:hover {
      background: #e2e2e2;
    }
  }

  button:last-child {
    background: #fff0f0;
    color: #d93025;

    &:hover {
      background: #ffe0e0;
    }
  }

  @media (max-width: 480px) {
    gap: 8px;

    button {
      flex: 1;
      padding: 10px;
    }
  }
`;
