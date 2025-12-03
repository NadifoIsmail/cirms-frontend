import React from 'react';
import "../styles/ReportSortDropdown.scss"

const ReportSortDropdown = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { value: 'priority', label: 'Priority (High to Low)' },
    { value: 'age-desc', label: 'Age (Oldest First)' },
    { value: 'age-asc', label: 'Age (Newest First)' },
    { value: 'title-asc', label: 'Title (A-Z)' },
    { value: 'title-desc', label: 'Title (Z-A)' }
  ];

  return (
    <div className="sort-dropdown">
      <label htmlFor="report-sort">Sort Reports:</label>
      <select 
        id="report-sort"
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

export default ReportSortDropdown;