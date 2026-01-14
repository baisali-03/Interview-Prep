import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  gap: 16px;

  /* Mobile: 1 card */
  grid-template-columns: 1fr;

  /* Tablet: 2 cards */
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Desktop: 3 cards */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
