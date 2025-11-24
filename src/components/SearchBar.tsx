import React from 'react';

// Định nghĩa trực tiếp trong file
interface FilterState {
    searchTerm: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    currentPage: number;
}

interface SearchBarProps {
    filterState: FilterState;
    onFilterChange: (key: keyof FilterState, value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ filterState, onFilterChange }) => {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Tìm kiếm theo tên sản phẩm..."
                value={filterState.searchTerm}
                onChange={(e) => onFilterChange('searchTerm', e.target.value)}
                className="search-input"
            />
        </div>
    );
};

export default SearchBar;