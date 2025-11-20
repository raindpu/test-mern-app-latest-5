import React from 'react';
import './FilterBar.css';

function FilterBar({ filter, setFilter }) {
  const filters = [
    { value: 'all', label: 'All', icon: '📋' },
    { value: 'active', label: 'Active', icon: '⚡' },
    { value: 'completed', label: 'Completed', icon: '✅' }
  ];

  return (
    <div className="filter-bar">
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`filter-button ${filter === f.value ? 'active' : ''}`}
        >
          <span className="filter-icon">{f.icon}</span>
          <span>{f.label}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterBar;