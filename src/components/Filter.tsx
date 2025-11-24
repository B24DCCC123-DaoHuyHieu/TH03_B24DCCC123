import React from 'react';

// Định nghĩa trực tiếp trong file
interface FilterState {
    searchTerm: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    currentPage: number;
}

interface FilterProps {
    filterState: FilterState;
    onFilterChange: (key: keyof FilterState, value: string) => void;
    onReset: () => void;
}

const Filter: React.FC<FilterProps> = ({ filterState, onFilterChange, onReset }) => {
    return (
        <div className="filter">
            <div className="filter-group">
                <label>Danh mục:</label>
                <select
                    value={filterState.category}
                    onChange={(e) => onFilterChange('category', e.target.value)}
                >
                    <option value="">Tất cả</option>
                    <option value="Điện tử">Điện tử</option>
                    <option value="Quần áo">Quần áo</option>
                    <option value="Đồ ăn">Đồ ăn</option>
                    <option value="Sách">Sách</option>
                    <option value="Khác">Khác</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Giá từ:</label>
                <input
                    type="number"
                    placeholder="Min"
                    value={filterState.minPrice}
                    onChange={(e) => onFilterChange('minPrice', e.target.value)}
                    min="0"
                />
            </div>

            <div className="filter-group">
                <label>đến:</label>
                <input
                    type="number"
                    placeholder="Max"
                    value={filterState.maxPrice}
                    onChange={(e) => onFilterChange('maxPrice', e.target.value)}
                    min="0"
                />
            </div>

            <button onClick={onReset} className="btn btn-secondary">
                Đặt lại
            </button>
        </div>
    );
};

export default Filter;