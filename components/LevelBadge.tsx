import styled from 'styled-components';

export const LevelBadge = styled.span<{ level: string }>`
  padding: 4px 10px;
  border-radius: 14px;
  font-size: 12px;
  font-weight: 600;
  color: white;
  display: inline-block;
  margin-bottom: 8px;

  background-color: ${({ level }) =>
    level === 'Beginner'
      ? '#16a34a'
      : level === 'Intermediate'
      ? '#f97316'
      : '#dc2626'};
`;
