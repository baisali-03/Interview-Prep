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
    <div
      className="filters"
      style={{
        marginBottom: '40px',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <input
        placeholder="Search concepts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '6px',
          fontSize: '14px',
          flex: '1',
          minWidth: '200px',
        }}
      />

      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
        style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '6px',
          fontSize: '14px',
          backgroundColor: 'white',
        }}
      >
        <option value="">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '6px',
          fontSize: '14px',
          backgroundColor: 'white',
        }}
      >
        <option value="">All Categories</option>
        <option value="Core">Core</option>
        <option value="Hooks">Hooks</option>
        <option value="Performance">Performance</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
  );
}
