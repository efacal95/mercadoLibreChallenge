import ProductListItem from './ProductListItem';
import type { Product } from '../../types/product';

interface ProductListProps {
    products: Product[];
    formatPrice: (price: { currency: string; amount: number; decimals: number }) => string;
    categories?: string[];
}

const ProductList: React.FC<ProductListProps> = ({ products, formatPrice, categories = [] }) => {
    return (
        <ol className="products-list">
            {products.map((product) => (
                <ProductListItem 
                    key={product.id}
                    product={product}
                    formatPrice={formatPrice}
                    categories={categories}
                />
            ))}
        </ol>
    );
};

export default ProductList;
