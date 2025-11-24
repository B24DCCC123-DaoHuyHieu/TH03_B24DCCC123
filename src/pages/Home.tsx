import React, { useState, useMemo } from 'react';
import { useProduct } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';

// Định nghĩa trực tiếp trong file
interface FilterState {
    searchTerm: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    currentPage: number;
}

const Home: React.FC = () => {
    const { state } = useProduct();
    const [filterState, setFilterState] = useState<FilterState>({
        searchTerm: '',
        category: '',
        minPrice: '',
        maxPrice: '',
        currentPage: 1
    });

    const productsPerPage = 6;

    const filteredProducts = useMemo(() => {
        return state.products.filter(product => {
            const matchesSearch = product.ten.toLowerCase().includes(filterState.searchTerm.toLowerCase());
            const matchesCategory = !filterState.category || product.danhMuc === filterState.category;
            const matchesMinPrice = !filterState.minPrice || product.gia >= parseFloat(filterState.minPrice);
            const matchesMaxPrice = !filterState.maxPrice || product.gia <= parseFloat(filterState.maxPrice);

            return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });
    }, [state.products, filterState]);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const currentProducts = useMemo(() => {
        const startIndex = (filterState.currentPage - 1) * productsPerPage;
        return filteredProducts.slice(startIndex, startIndex + productsPerPage);
    }, [filteredProducts, filterState.currentPage, productsPerPage]);

    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilterState(prev => ({
            ...prev,
            [key]: value,
            currentPage: key !== 'currentPage' ? 1 : parseInt(value)
        }));
    };

    const handleResetFilters = () => {
        setFilterState({
            searchTerm: '',
            category: '',
            minPrice: '',
            maxPrice: '',
            currentPage: 1
        });
    };

    return (
        <div className="home">
            <h1>Danh sách sản phẩm</h1>

            <div className="controls">
                <SearchBar
                    filterState={filterState}
                    onFilterChange={handleFilterChange}
                />
                <Filter
                    filterState={filterState}
                    onFilterChange={handleFilterChange}
                    onReset={handleResetFilters}
                />
            </div>

            <div className="product-grid">
                {currentProducts.length > 0 ? (
                    currentProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <p className="no-products">Không tìm thấy sản phẩm nào.</p>
                )}
            </div>

            {filteredProducts.length > 0 && (
                <Pagination
                    currentPage={filterState.currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setFilterState(prev => ({ ...prev, currentPage: page }))}
                    totalProducts={filteredProducts.length}
                    productsPerPage={productsPerPage}
                />
            )}
        </div>
    );
};

export default Home;