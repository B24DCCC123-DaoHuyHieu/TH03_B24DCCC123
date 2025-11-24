import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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

interface ProductFormData {
    ten: string;
    danhMuc: string;
    gia: string;
    soLuong: string;
    moTa: string;
}

interface ProductFormProps {
    isEdit?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ isEdit = false }) => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { state, dispatch } = useProduct();

    const [formData, setFormData] = useState<ProductFormData>({
        ten: '',
        danhMuc: '',
        gia: '',
        soLuong: '',
        moTa: ''
    });

    const [errors, setErrors] = useState<Partial<ProductFormData>>({});

    useEffect(() => {
        if (isEdit && id) {
            const product = state.products.find(p => p.id === parseInt(id));
            if (product) {
                setFormData({
                    ten: product.ten,
                    danhMuc: product.danhMuc,
                    gia: product.gia.toString(),
                    soLuong: product.soLuong.toString(),
                    moTa: product.moTa
                });
            }
        }
    }, [isEdit, id, state.products]);

    const validateForm = (): boolean => {
        const newErrors: Partial<ProductFormData> = {};

        if (!formData.ten.trim()) {
            newErrors.ten = 'Tên sản phẩm là bắt buộc';
        } else if (formData.ten.trim().length < 3) {
            newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
        }

        if (!formData.danhMuc) {
            newErrors.danhMuc = 'Vui lòng chọn danh mục';
        }

        if (!formData.gia) {
            newErrors.gia = 'Giá là bắt buộc';
        } else if (parseFloat(formData.gia) <= 0) {
            newErrors.gia = 'Giá phải là số dương';
        }

        if (!formData.soLuong) {
            newErrors.soLuong = 'Số lượng là bắt buộc';
        } else if (!Number.isInteger(parseFloat(formData.soLuong)) || parseInt(formData.soLuong) <= 0) {
            newErrors.soLuong = 'Số lượng phải là số nguyên dương';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        const productData: Omit<Product, 'id'> = {
            ten: formData.ten.trim(),
            danhMuc: formData.danhMuc as Product['danhMuc'],
            gia: parseFloat(formData.gia),
            soLuong: parseInt(formData.soLuong),
            moTa: formData.moTa.trim()
        };

        if (isEdit && id) {
            const updatedProduct: Product = {
                ...productData,
                id: parseInt(id)
            };
            dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
        } else {
            const newProduct: Product = {
                ...productData,
                id: Math.max(0, ...state.products.map(p => p.id)) + 1
            };
            dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
        }

        navigate('/');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name as keyof ProductFormData]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    return (
        <div className="product-form">
            <h2>{isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="ten">Tên sản phẩm *</label>
                    <input
                        type="text"
                        id="ten"
                        name="ten"
                        value={formData.ten}
                        onChange={handleChange}
                        className={errors.ten ? 'error' : ''}
                    />
                    {errors.ten && <span className="error-message">{errors.ten}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="danhMuc">Danh mục *</label>
                    <select
                        id="danhMuc"
                        name="danhMuc"
                        value={formData.danhMuc}
                        onChange={handleChange}
                        className={errors.danhMuc ? 'error' : ''}
                    >
                        <option value="">Chọn danh mục</option>
                        <option value="Điện tử">Điện tử</option>
                        <option value="Quần áo">Quần áo</option>
                        <option value="Đồ ăn">Đồ ăn</option>
                        <option value="Sách">Sách</option>
                        <option value="Khác">Khác</option>
                    </select>
                    {errors.danhMuc && <span className="error-message">{errors.danhMuc}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="gia">Giá (VND) *</label>
                    <input
                        type="number"
                        id="gia"
                        name="gia"
                        value={formData.gia}
                        onChange={handleChange}
                        min="0"
                        step="1000"
                        className={errors.gia ? 'error' : ''}
                    />
                    {errors.gia && <span className="error-message">{errors.gia}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="soLuong">Số lượng *</label>
                    <input
                        type="number"
                        id="soLuong"
                        name="soLuong"
                        value={formData.soLuong}
                        onChange={handleChange}
                        min="1"
                        step="1"
                        className={errors.soLuong ? 'error' : ''}
                    />
                    {errors.soLuong && <span className="error-message">{errors.soLuong}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="moTa">Mô tả</label>
                    <textarea
                        id="moTa"
                        name="moTa"
                        value={formData.moTa}
                        onChange={handleChange}
                        rows={4}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {isEdit ? 'Cập nhật' : 'Thêm sản phẩm'}
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/')}
                    >
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;