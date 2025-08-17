interface ProductDescriptionProps {
  description: string;
}

const ProductDescription: React.FC<ProductDescriptionProps> = ({ description }) => {
  return (
    <div className="product-description">
      <h2>Descripción</h2>
      <p>{description}</p>
    </div>
  );
};

export default ProductDescription;
