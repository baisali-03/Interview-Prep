import styled from 'styled-components';
import Link from 'next/link';
import { Concept } from '@/types/concept';

const Card = styled.div`
  background: white;
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  transition: all 0.25s ease;
  cursor: pointer;
  height: 100%;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.12);
  }
`;

export const StyledLink = styled(Link)`
  text-decoration: none;   
  color: inherit;          
  display: block;         
`;

const LevelBadge = styled.span<{ level: string }>`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  color: white;
  background-color: ${({ level }) =>
    level === 'Beginner' ? '#16a34a' : level === 'Intermediate' ? '#f97316' : '#dc2626'};
`;

const Title = styled.h3`
  font-size: 18px;
  margin-bottom: 8px;
`;

const BadgeRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
`;

const Badge = styled.span<{ color: string }>`
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 8px;
  background: ${({ color }) => color};
  color: white;
`;

const Description = styled.p`
  font-size: 14px;
  color: #555;
`;

const categoryColors: Record<string, string> = {
  'Core': '#2563eb',
  'Hooks': '#cfe430',
  'JavaScript': '#6e2617',
  'Architecture': '#db8383',
  'Patterns': '#7c3aed',
  'Performance': '#0d8f41',
  'Advanced': '#0891b2',
};

interface Props {
  concept: Concept;
}

export default function ConceptCard({ concept }: Props) {
  const words = concept.definition.split(' ');
  const truncatedDescription = words.length > 10
    ? words.slice(0, 10).join(' ') + '...'
    : concept.definition;

  return (
    <StyledLink href={`/concepts/${concept.slug}`}>
      <Card>
        <BadgeRow>
          <Badge color={categoryColors[concept.category] || '#2563eb'}>{concept.category}</Badge>
          <LevelBadge level={concept.level}>{concept.level}</LevelBadge>
        </BadgeRow>
        <Title>{concept.title}</Title>
        <Description>{truncatedDescription}</Description>
      </Card>
    </StyledLink>
  );
}
