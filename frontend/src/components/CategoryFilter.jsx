import React from 'react';

const LABELS = {
  all: 'Все',
  vinyl: 'Винил',
  cd: 'CD',
  cassette: 'Кассеты',
  book: 'Книги'
};

export default function CategoryFilter({ value, onChange, categories }) {
  const items = ['all', ...categories];
  return (
    <div className="filter">
      {items.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`filter__chip${value === cat ? ' filter__chip--active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {LABELS[cat] || cat}
        </button>
      ))}
    </div>
  );
}
