import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

// Định nghĩa trực tiếp trong file
interface Product {
    id: number;
    ten: string;
    danhMuc: 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';
    gia: number;
    soLuong: number;
    moTa: string;
}

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const navigate = useNavigate();
    const { dispatch } = useProduct();

    const handleDelete = () => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
            dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
        }
    };

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
    };

    return (
        <div className="product-card">
            <div className="product-info">
                <h3>{product.ten}</h3>
                <p className="category">Danh mục: {product.danhMuc}</p>
                <p className="price">Giá: {formatPrice(product.gia)}</p>
                <p className="quantity">Số lượng: {product.soLuong}</p>
                <p className="description">{product.moTa}</p>
            </div>
            <div className="product-actions">
                <button onClick={() => navigate(`/products/${product.id}`)} className="btn btn-info">
                    Chi tiết
                </button>
                <button onClick={() => navigate(`/edit/${product.id}`)} className="btn btn-warning">
                    Sửa
                </button>
                <button onClick={handleDelete} className="btn btn-danger">
                    Xóa
                </button>
            </div>
        </div>
    );
};

export default ProductCard;