import React, { useContext, useEffect } from 'react';
import { PostContext } from '../context/PostContext';

const Pagination = () => {
  const { state, dispatch } = useContext(PostContext);
  const { currentPage, postsPerPage, posts } = state;
  const totalPages = Math.ceil(posts.length / postsPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      dispatch({ type: 'SET_PAGE', payload: totalPages });
    }
  }, [posts.length, currentPage, totalPages, dispatch]);

  const handlePageChange = (pageNumber) => {
    dispatch({ type: 'SET_PAGE', payload: pageNumber });
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      dispatch({ type: 'SET_PAGE', payload: currentPage - 1 });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      dispatch({ type: 'SET_PAGE', payload: currentPage + 1 });
    }
  };

  const styles = {
    paginationcontainer: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: '2rem',
      flexWrap: 'wrap',
      gap: '0.5rem',
      alignItems: 'center',
    },
    navButton: {
      padding: '0.5rem 1rem',
      border: '1px solid #ccc',
      backgroundColor: '#fff',
      cursor: 'pointer',
      borderRadius: '4px',
    },
    activeButton: {
      backgroundColor: '#edf1f6ef',
      color: '#090909',
      borderRadius: '50%',
      borderColor: '#dfe2e4',
      fontWeight: 'bold',
    },
    pageButton: {
      padding: '0.5rem 1rem',
      border: '1px solid #ccc',
      backgroundColor: '#fff',
      cursor: 'pointer',
      borderRadius: '4px',
    },
  };

  return (
    <div style={styles.paginationcontainer}>
      <button onClick={handlePrev} disabled={currentPage <= 1} style={styles.navButton}>
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, index) => {
        const pageNum = index + 1;
        return (
          <button
            key={pageNum}
            onClick={() => handlePageChange(pageNum)}
            disabled={currentPage === pageNum}
            style={styles.activeButton}
          >
            {pageNum}
          </button>
        );
      })}
      <button onClick={handleNext} disabled={currentPage >= totalPages} style={styles.navButton}>
        Next
      </button>
    </div>
  );
};

export default Pagination;

