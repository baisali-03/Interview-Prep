'use client';

import { concepts } from '@/data/concepts';
import styled from 'styled-components';
import { useParams } from 'next/navigation';

const Wrapper = styled.main`
  max-width: 900px;
  margin: auto;
  padding: 24px;
`;

const Section = styled.section`
  margin-top: 32px;
`;

const ExplainBox = styled.div`
  background: #eef2ff;
  border-left: 4px solid #6366f1;
  padding: 16px;
  border-radius: 12px;
  margin: 24px 0;
`;

const Question = styled.div`
  background: #f8fafc;
  border-left: 4px solid #6366f1;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
`;

const Q = styled.h4`
  margin: 0 0 8px;
  font-weight: 600;
`;
const A = styled.p`
  margin: 0;
  color: #334155;
  line-height: 1.6;
`;
const PreCode = styled.pre`
  background: #080850;
  padding: 16px;
  border-radius: 12px;
  overflow-x: auto;
`;

export default function ConceptDetail() {
  const params = useParams();
  const slug = params?.slugs as string;

  const concept = concepts.find(c => c.slug === slug);

  if (!concept) return <p style={{ padding: 20 }}>Concept not found</p>;

  return (
    <Wrapper>
      <h1>{concept.title}</h1>
        <p>{concept.definition}</p>
      <ExplainBox>
        <strong>Explain in 30 seconds:</strong>
        <p>{concept.explain30}</p>
      </ExplainBox>
      <Section>
        <h3>Definition</h3>
        <p>{concept.definition}</p>
      </Section>


      <Section>
        <h3>Analogy</h3>
        <p>{concept.analogy}</p>
      </Section>


      <Section>
        <h3>Example</h3>
        <PreCode>{concept.example}</PreCode>
      </Section>


      <Section>
        <h3>Common Mistakes</h3>
        <ul>
          {concept.mistakes.map(m => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </Section>

       {/* INTERVIEW SECTION */}
      <Section>
        <h2>Interview Questions & Answers</h2>

        {concept.interviewQnA.map((qa, index) => (
          <Question key={index}>
            <Q>Q{index + 1}. {qa.question}</Q>
            <A>{qa.answer}</A>
          </Question>
        ))}
      </Section>
    </Wrapper>
  );
}
