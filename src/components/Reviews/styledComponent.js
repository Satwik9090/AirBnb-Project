import styled from 'styled-components';

export const ReviewsContainer = styled.section`
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin-top: 40px;
  padding: 32px 0;
  border-top: 1px solid #ebebeb;
  color: #222;

  @media (max-width: 768px) {
    margin-top: 30px;
    padding: 26px 0;
  }

  @media (max-width: 480px) {
    margin-top: 24px;
    padding: 22px 0;
  }
`;

export const ReviewsHeader = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
`;

export const ReviewsHeading = styled.h2`
  font-size: 22px;
  font-weight: 600;
  line-height: 1.4;
  margin: 0;
  color: #222;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

export const ReviewCount = styled.span`
  font-size: 14px;
  color: #717171;
`;

export const ReviewsList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 36px;
  width: 100%;

  @media (max-width: 768px) {
    gap: 0 22px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const ReviewCard = styled.article`
  min-width: 0;
  padding: 22px 0;
  border-bottom: 1px solid #eeeeee;

  &:first-child,
  &:nth-child(2) {
    padding-top: 8px;
  }

  @media (max-width: 600px) {
    padding: 20px 0;

    &:nth-child(2) {
      padding-top: 20px;
    }
  }
`;

export const ReviewTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
`;

export const GuestInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

export const GuestAvatar = styled.div`
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f1f1f1;
  color: #444;
  font-size: 17px;
  font-weight: 600;
`;

export const GuestName = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: #222;
  margin: 0 0 4px;
  overflow-wrap: anywhere;
`;

export const ReviewMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const Rating = styled.div`
  flex-shrink: 0;
  color: #e09b00;
  font-size: 14px;
  letter-spacing: 1px;
  white-space: nowrap;

  span {
    color: #d5d5d5;
  }
`;

export const ReviewComment = styled.p`
  color: #555;
  font-size: 14px;
  line-height: 1.75;
  margin: 0;
  overflow-wrap: anywhere;
`;

export const ReviewDate = styled.span`
  color: #888;
  font-size: 12px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 42px 20px;
  background: #fafafa;
  border: 1px solid #eeeeee;
  border-radius: 12px;

  @media (max-width: 480px) {
    padding: 32px 16px;
  }
`;

export const EmptyIcon = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #fff;
  border: 1px solid #eeeeee;
  color: #777;
  font-size: 28px;
  margin-bottom: 14px;
`;

export const EmptyTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #222;
  margin: 0 0 7px;
`;

export const EmptyMessage = styled.p`
  color: #717171;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  max-width: 360px;
`;

export const StatusMessage = styled.p`
  color: #717171;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  padding: 18px 0;
`;
