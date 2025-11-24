import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    totalProducts: number;
    productsPerPage: number;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    totalProducts,
    productsPerPage
}) => {
    const startItem = (currentPage - 1) * productsPerPage + 1;
    const endItem = Math.min(currentPage * productsPerPage, totalProducts);

    return (
        <div className="pagination">
            <div className="pagination-info">
                Hiển thị {startItem}-{endItem} trong tổng số {totalProducts} sản phẩm
            </div>

            <div className="pagination-controls">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="btn btn-secondary"
                >
                    Previous
                </button>

                <span className="page-numbers">
                    Trang {currentPage} / {totalPages}
                </span>

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="btn btn-secondary"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Pagination;