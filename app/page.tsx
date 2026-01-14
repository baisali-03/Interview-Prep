'use client';

import { useState } from 'react';
import { Grid } from '@/components/ConceptGrid';
import { concepts } from '@/data/concepts';
import ConceptCard from '@/components/ConceptCard';
import ConceptFilters from '@/components/ConceptFilters';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [category, setCategory] = useState('');

  const filteredConcepts = concepts.filter((c) => {
    return (
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (level ? c.level === level : true) &&
      (category ? c.category === category : true)
    );
  });

  return (
    <main style={{ padding: 20 }}>
      <style>{`
        ::-webkit-scrollbar {
          display: none;
        }
        * {
          scrollbar-width: none;
        }
      `}</style>
      <h1 className="title">React Concepts (Interview Ready)</h1>

      <ConceptFilters
        search={search}
        setSearch={setSearch}
        level={level}
        setLevel={setLevel}
        category={category}
        setCategory={setCategory}
      />

      <Grid>
        {filteredConcepts.map((concept) => (
          <ConceptCard key={concept.slug} concept={concept} />
        ))}
      </Grid>
    </main>
  );
}
