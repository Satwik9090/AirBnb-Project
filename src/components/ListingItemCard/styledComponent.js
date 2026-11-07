import styled from 'styled-components';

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

// Property image
export const ListingImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 12px;
  background-color: #f1f1f1;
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
