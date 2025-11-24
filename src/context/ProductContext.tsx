import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Định nghĩa trực tiếp trong file này
export interface Product {
    id: number;
    ten: string;
    danhMuc: 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';
    gia: number;
    soLuong: number;
    moTa: string;
}

interface ProductState {
    products: Product[];
}

type ProductAction =
    | { type: 'ADD_PRODUCT'; payload: Product }
    | { type: 'UPDATE_PRODUCT'; payload: Product }
    | { type: 'DELETE_PRODUCT'; payload: number }
    | { type: 'SET_PRODUCTS'; payload: Product[] };

const ProductContext = createContext<{
    state: ProductState;
    dispatch: React.Dispatch<ProductAction>;
} | undefined>(undefined);

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
    switch (action.type) {
        case 'SET_PRODUCTS':
            return { products: action.payload };
        case 'ADD_PRODUCT':
            return { products: [...state.products, action.payload] };
        case 'UPDATE_PRODUCT':
            return {
                products: state.products.map(product =>
                    product.id === action.payload.id ? action.payload : product
                ),
            };
        case 'DELETE_PRODUCT':
            return {
                products: state.products.filter(product => product.id !== action.payload),
            };
        default:
            return state;
    }
};

const initialProducts: Product[] = [
    {
        id: 1,
        ten: 'iPhone 15 Pro',
        danhMuc: 'Điện tử',
        gia: 25000000,
        soLuong: 10,
        moTa: 'iPhone 15 Pro với chip A17 Pro, camera 48MP'
    },
    {
        id: 2,
        ten: 'Áo Thun Nam',
        danhMuc: 'Quần áo',
        gia: 150000,
        soLuong: 50,
        moTa: 'Áo thun nam chất cotton thoáng mát'
    },
    {
        id: 3,
        ten: 'Sách React TypeScript',
        danhMuc: 'Sách',
        gia: 120000,
        soLuong: 25,
        moTa: 'Sách hướng dẫn React với TypeScript'
    },
    {
        id: 4,
        ten: 'Bánh Quy',
        danhMuc: 'Đồ ăn',
        gia: 50000,
        soLuong: 100,
        moTa: 'Bánh quy bơ thơm ngon'
    },
    {
        id: 5,
        ten: 'MacBook Air M2',
        danhMuc: 'Điện tử',
        gia: 32000000,
        soLuong: 8,
        moTa: 'MacBook Air với chip M2, màn hình Retina'
    },
    {
        id: 6,
        ten: 'Quần Jeans',
        danhMuc: 'Quần áo',
        gia: 350000,
        soLuong: 30,
        moTa: 'Quần jeans nam dáng slim fit'
    },
    {
        id: 7,
        ten: 'Kem Chocolate',
        danhMuc: 'Đồ ăn',
        gia: 45000,
        soLuong: 80,
        moTa: 'Kem chocolate hảo hạng'
    },
    {
        id: 8,
        ten: 'Sách JavaScript',
        danhMuc: 'Sách',
        gia: 95000,
        soLuong: 40,
        moTa: 'Sách học JavaScript từ cơ bản đến nâng cao'
    },
    {
        id: 9,
        ten: 'Tai nghe AirPods',
        danhMuc: 'Điện tử',
        gia: 5500000,
        soLuong: 15,
        moTa: 'Tai nghe không dây Apple AirPods'
    },
    {
        id: 10,
        ten: 'Áo Khoác Gió',
        danhMuc: 'Quần áo',
        gia: 280000,
        soLuong: 20,
        moTa: 'Áo khoác gió chống nước'
    },
    {
        id: 11,
        ten: 'Bút Bi',
        danhMuc: 'Khác',
        gia: 10000,
        soLuong: 200,
        moTa: 'Bút bi viết mực đen'
    },
    {
        id: 12,
        ten: 'Mì Tôm',
        danhMuc: 'Đồ ăn',
        gia: 3500,
        soLuong: 150,
        moTa: 'Mì tôm hương vị tôm chua cay'
    }
];

const initialState: ProductState = {
    products: initialProducts,
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(productReducer, initialState);

    return (
        <ProductContext.Provider value={{ state, dispatch }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProduct = () => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProduct must be used within a ProductProvider');
    }
    return context;
};