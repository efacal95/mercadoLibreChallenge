import React from 'react';
import { Heart } from 'lucide-react';
import ProductImage from './ProductImage';

interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

interface ProductInfoProps {
  title: string;
  condition: string;
  soldQuantity: number;
  price: Price;
  picture: string;
  isFavorite: boolean;
  onFavoriteClick: () => void;
  formatPrice: (price: Price) => string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  title,
  condition,
  soldQuantity,
  price,
  picture,
  isFavorite,
  onFavoriteClick,
  formatPrice
}) => {
  return (
    <div className="product-detail-section">
      <div className="product-condition flex items-center w-full">
        <span>{condition === 'new' ? 'Nuevo' : 'Usado'} | {soldQuantity} vendidos</span>
        <button
          className="flex ml-auto bg-transparent"
          onClick={onFavoriteClick}
        >
          <Heart
            size={20}
            color="#3483fa"
            fill={isFavorite ? "#3483fa" : "none"}
          />
        </button>
      </div>
      
      <h1 className="product-title">{title}</h1>
      
      <div className="product-rank">4.0 <span className="stars">★★★★☆</span> (104)</div>
      
      <div className="mb-4">
        <div className="font-semibold text-gray text-xl">{formatPrice(price)}</div>
        <div className="text-sm mb-1">
          Precio sin impuestos nacionales {formatPrice(price)}
        </div>
        <a href="#" className="link text-sm">Ver los medios de pago</a>
      </div>
      
      <div>Color: <span className="font-semibold">lavanda</span></div>
      <div>Imagen miniatura</div>
      <button className="thumbnail-button">
        <ProductImage
          src={picture}
          alt={title}
          width={32}
          height={32}
        />
      </button>
    </div>
  );
};

export default ProductInfo;
