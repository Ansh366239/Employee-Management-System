/**
 * SearchFilter Component
 * Provides search and filter controls for the employee list
 * Supports filtering by name, department, and skills
 */

function SearchFilter({ filters, setFilters, departments }) {
  /** Handle filter input changes */
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  /** Clear all filters */
  const handleClear = () => {
    setFilters({ name: '', department: '', skill: '' });
  };

  return (
    <div className="search-bar">
      <input
        id="search-name"
        className="form-input"
        type="text"
        name="name"
        placeholder="🔍 Search by name..."
        value={filters.name}
        onChange={handleChange}
      />

      <select
        id="filter-department"
        className="form-select"
        name="department"
        value={filters.department}
        onChange={handleChange}
      >
        <option value="">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <input
        id="search-skill"
        className="form-input"
        type="text"
        name="skill"
        placeholder="🏷️ Filter by skill..."
        value={filters.skill}
        onChange={handleChange}
      />

      <button className="btn btn-secondary" onClick={handleClear}>
        Clear
      </button>
    </div>
  );
}

export default SearchFilter;
