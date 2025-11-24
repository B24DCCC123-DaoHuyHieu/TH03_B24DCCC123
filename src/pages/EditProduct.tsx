import React from 'react';
import ProductForm from '../components/ProductForm';

const EditProduct: React.FC = () => {
    return (
        <div className="edit-product">
            <ProductForm isEdit={true} />
        </div>
    );
};

export default EditProduct;