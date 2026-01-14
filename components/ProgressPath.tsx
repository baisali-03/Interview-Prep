import styled from 'styled-components';

const Path = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const Step = styled.span`
  padding: 6px 12px;
  border-radius: 20px;
  background: #f1f5f9;
  font-size: 14px;
`;

export default function ProgressPath() {
  return (
    <Path>
      <Step>Beginner → Core Concepts</Step>
      <Step>Intermediate → Hooks & Patterns</Step>
      <Step>Advanced → Performance & Architecture</Step>
    </Path>
  );
}
