import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useProduct();

    const product = state.products.find(p => p.id === parseInt(id || ''));

    if (!product) {
        return (
            <div className="product-detail">
                <h2>Sản phẩm không tồn tại</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Quay về trang chủ
                </button>
            </div>
        );
    }

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    return (
        <div className="product-detail">
            <button onClick={() => navigate('/')} className="btn btn-secondary back-button">
                ← Quay lại
            </button>

            <div className="detail-card">
                <h1>{product.ten}</h1>

                <div className="detail-info">
                    <div className="info-row">
                        <strong>Danh mục:</strong>
                        <span>{product.danhMuc}</span>
                    </div>

                    <div className="info-row">
                        <strong>Giá:</strong>
                        <span className="price">{formatPrice(product.gia)}</span>
                    </div>

                    <div className="info-row">
                        <strong>Số lượng:</strong>
                        <span>{product.soLuong}</span>
                    </div>

                    <div className="info-row">
                        <strong>Mô tả:</strong>
                        <p>{product.moTa}</p>
                    </div>
                </div>

                <div className="detail-actions">
                    <button
                        onClick={() => navigate(`/edit/${product.id}`)}
                        className="btn btn-warning"
                    >
                        Chỉnh sửa
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="btn btn-primary"
                    >
                        Danh sách sản phẩm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;