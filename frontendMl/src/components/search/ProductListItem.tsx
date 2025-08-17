import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';

interface ProductListItemProps {
    product: Product;
    formatPrice: (price: { currency: string; amount: number; decimals: number }) => string;
    categories?: string[];
}

const ProductListItem: React.FC<ProductListItemProps> = ({ product, formatPrice, categories = [] }) => {
    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            // Navegar al detalle del producto
            window.location.href = `/items/${product.id}`;
        }
    };

    return (
        <li className="product-card">
            <Link
                to={`/items/${product.id}`}
                state={{ categories }}
                className="product-link flex justify-start"
            >
                <div className="product-card-image">
                    <img src={product.picture} alt={product.title} />
                </div>
                <div className="product-info">
                    <span 
                        className="product-title" 
                        tabIndex={0}
                        role="link"
                        aria-label={`Ver detalles de ${product.title}`}
                        onKeyDown={handleKeyDown}
                    >
                        {product.title}
                    </span>
                    <div className="product-price">
                        <span className="price-amount">{formatPrice(product.price)}</span>
                    </div>
                    {product.free_shipping && (
                        <div className="product-shipping">
                            <span className="free-shipping">Llega gratis mañana</span>
                        </div>
                    )}
                </div>
            </Link>
        </li>
    );
};

export default ProductListItem;
