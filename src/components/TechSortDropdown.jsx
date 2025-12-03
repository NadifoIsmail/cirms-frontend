import React from 'react';
import "../styles/TechSortDropdown.scss"

const TechSortDropdown = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { value: 'reports-asc', label: 'Active Reports (Fewest First)' },
    { value: 'reports-desc', label: 'Active Reports (Most First)' },
    { value: 'name-asc', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' }
  ];

  return (
    <div className="sort-dropdown">
      <label htmlFor="tech-sort">Sort Technicians:</label>
      <select 
        id="tech-sort"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="sort-select"
      >
        {sortOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
export default TechSortDropdown