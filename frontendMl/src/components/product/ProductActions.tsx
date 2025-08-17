import Button from '../common/Button';

interface ProductActionsProps {
  sellerName: string;
}

const ProductActions: React.FC<ProductActionsProps> = ({ sellerName }) => {
  return (
    <div>
      <Button 
        theme="primary" 
        text="Comprar ahora" 
        onClick={() => {
          alert("Comprar ahora");
        }} 
      />
      <Button 
        theme="secondary" 
        text="Agregar al carrito" 
        onClick={() => {
          alert("Agregar al carrito");
        }}
      />
      
      <div className="text-sm mt-4">
        {"Vendido por "}
        <a href="#" className="link text-sm">{sellerName}</a>
      </div>
      
      <div className="text-md font-semibold text-gray">5000 ventas</div>
      
      <div className="text-sm">Hace factura A</div>
    </div>
  );
};

export default ProductActions;
