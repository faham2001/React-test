
import React, { useState, useEffect, useCallback } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { fetchUsers } from './api/mockUsers';
import './PaginatedSearchList.css';

const PaginatedSearchList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  /**
   * Fetch users from the simulated API.
   * Logic is wrapped in useCallback to be used as a dependency in useEffect.
   */
  const loadUsers = useCallback(async (search, currentPage) => {
    setLoading(true);
    try {
      const response = await fetchUsers(search, currentPage);
      setUsers(response.data);
      setTotalPages(response.total_pages);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Trigger fetch when debounced search term or page changes.
   */
  useEffect(() => {
    loadUsers(debouncedSearchTerm, page);
  }, [debouncedSearchTerm, page, loadUsers]);

  /**
   * Reset to page 1 whenever the search term changes.
   */
  useEffect(() => {
    setPage(1);
  }, [debouncedSearchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="container">
      <h1>User Directory</h1>
      
      <input
        type="text"
        className="search-input"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={handleSearchChange}
      />

      <div className="list-wrapper">
        {loading ? (
          <div className="loader-container" id="loading-spinner">
            <div className="spinner"></div>
          </div>
        ) : users.length > 0 ? (
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id} className="user-item">
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.email}</div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="no-results">No results found</div>
        )}
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          onClick={handlePrevPage}
          disabled={page === 1 || loading}
          id="prev-btn"
        >
          ← Previous
        </button>

        <div className="page-info">
          Page {page} of {totalPages || 1}
        </div>

        <button
          className="page-btn"
          onClick={handleNextPage}
          disabled={page === totalPages || totalPages === 0 || loading}
          id="next-btn"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default PaginatedSearchList;
