interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

const ProductImage: React.FC<ProductImageProps> = ({ 
  src, 
  alt, 
  className = "product-detail-image",
  width,
  height 
}) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
    />
  );
};

export default ProductImage;
