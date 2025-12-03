import React from "react";
import "../styles/Pagination.scss";

const Pagination = ({
  prevPage,
  currentPage,
  totalPages,
  goToPage,
  nextPage,
  startIndex,
  endIndex,
  totalItems,
}) => {
  return (
    <div>
      <div className="pagination-controls">
        <button className="arrow-btn" onClick={prevPage} disabled={currentPage === 1}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-0.915 -0.915 22 22"
            fill="none"
            stroke="#000000"
            stroke-linecap="round"
            stroke-linejoin="round"
            id="Chevron-Left--Streamline-Lucide"
            height="22"
            width="22"
          >
            <desc>Chevron Left Streamline Icon: https://streamlinehq.com</desc>
            <path
              d="m12.60625 15.127499999999998 -5.0424999999999995 -5.0424999999999995 5.0424999999999995 -5.0424999999999995"
              stroke-width="1.83"
            ></path>
          </svg>
        </button>

        <span className="page-numbers">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={currentPage === page ? "active" : ""}
            >
              {page}
            </button>
          ))}
        </span>

        <button className="arrow-btn" onClick={nextPage} disabled={currentPage === totalPages}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-0.5 -0.5 16 16"
            fill="none"
            stroke="#000000"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-chevron-right"
            id="Chevron-Right--Streamline-Feather"
            height="22"
            width="22"
          >
            <desc>Chevron Right Streamline Icon: https://streamlinehq.com</desc>
            <path
              d="m5.625 11.25 3.75 -3.75 -3.75 -3.75"
              stroke-width="1.5"
            ></path>
          </svg>
        </button>
      </div>

      {/* Page Info */}
      <div className="page-info">
        Showing {startIndex} to {endIndex} of {totalItems} entries
      </div>
    </div>
  );
};

export default Pagination;
