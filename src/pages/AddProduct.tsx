import React from 'react';
import ProductForm from '../components/ProductForm';

const AddProduct: React.FC = () => {
    return (
        <div className="add-product">
            <ProductForm isEdit={false} />
        </div>
    );
};

export default AddProduct;