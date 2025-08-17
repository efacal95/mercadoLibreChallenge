import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProductDetail } from '../../hooks/useProductDetail';
import ProductBreadcrumb from './ProductBreadcrumb';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';
import ProductPricing from './ProductPricing';
import ProductDescription from './ProductDescription';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    product,
    loading,
    error,
    isFavorite,
    categories,
    formatPrice,
    handleFavoriteClick
  } = useProductDetail(id);

  if (loading) {
    return (
      <div className="product-detail-container product-detail-info">
        <div className="loading">Cargando producto...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-detail-container product-detail-info">
        <div className="error">Error: {error}</div>
        <Link to="/" className="back-link">Volver al inicio</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container product-detail-info">
        <div className="no-product">Producto no encontrado</div>
        <Link to="/" className="back-link">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div>
      <ProductBreadcrumb categories={categories} productTitle={product.item.title} />

      <div className="product-detail-container">
        <div className="product-detail-content">
          <div className="product-show-section">
            <ProductImage
              src={product.item.picture}
              alt={product.item.title}
              className='product-detail-image pd-1rem'
            />
            <ProductInfo
              title={product.item.title}
              condition={product.item.condition}
              soldQuantity={product.item.sold_quantity}
              price={product.item.price}
              picture={product.item.picture}
              isFavorite={isFavorite}
              onFavoriteClick={handleFavoriteClick}
              formatPrice={formatPrice}
            />
          </div>
          <ProductPricing
            price={product.item.price}
            soldQuantity={product.item.sold_quantity}
            formatPrice={formatPrice}
            sellerName={product.author.name}
          />
        </div>
        <ProductDescription description={product.item.description} />
      </div>
    </div>
  );
};

export default ProductDetail;
