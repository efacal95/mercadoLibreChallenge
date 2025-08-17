import ProductActions from './ProductActions';

interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

interface ProductPricingProps {
  sellerName: string;
  price: Price;
  soldQuantity: number;
  formatPrice: (price: Price) => string;
}

const ProductPricing: React.FC<ProductPricingProps> = ({
  price,
  sellerName,
  soldQuantity,
  formatPrice
}) => {
  return (
    <div className="product-sell-section">
      <div className="text-md font-semibold text-gray flex justify-end">Mejor precio</div>
      
      <div className='product-price-container'>
        <div className="product-price">
          {formatPrice(price)}
        </div>
        <div className="text-sm">
          Precio sin impuestos nacionales {formatPrice(price)}
        </div>
      </div>
      
      <div className="text-lg leading-tight mb-2">
        <span className="text-free-shipping font-semibold">Llega gratis </span>
        entre el sabado y el lunes
      </div>
      
      <div>
        <div className="text-lg leading-tight mb-0-5">
          <span className="text-free-shipping font-semibold">Retira gratis </span>
          entre el lunes y el martes 24/jun en correo y otros puntos
        </div>
        <a href="#" className="link text-sm">Ver en el mapa</a>
      </div>
      
      <div className="mb-4 mt-4">
        <div className="font-semibold text-gray">Stock disponible</div>
        <div>
          <div>
            {"Cantidad: "}
            <span className="font-semibold text-gray">1 unidad </span>
            <span className="text-sm">({soldQuantity} disponibles)</span>
          </div>
        </div>
      </div>
      <ProductActions sellerName={sellerName} />

    </div>
  );
};

export default ProductPricing;
