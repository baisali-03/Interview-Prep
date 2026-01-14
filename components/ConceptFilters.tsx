'use client';

interface Props {
  search: string;
  setSearch: (v: string) => void;
  level: string;
  setLevel: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
}

export default function ConceptFilters({
  search,
  setSearch,
  level,
  setLevel,
  category,
  setCategory,
}: Props) {
  return (
    <div className="filters" style={{marginBottom:'40px'}}>
      <input
        placeholder="Search concepts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Core">Core</option>
        <option value="Hooks">Hooks</option>
        <option value="Performance">Performance</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
  );
}
