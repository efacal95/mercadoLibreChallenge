import React from 'react';
import { Link } from 'react-router-dom';

interface ProductBreadcrumbProps {
  categories: string[];
  productTitle?: string;
}

const ProductBreadcrumb: React.FC<ProductBreadcrumbProps> = ({ categories, productTitle }) => {
  const searchQuery = productTitle ? productTitle.split(' ').slice(0, 2).join(' ') : '';
  const backUrl = searchQuery ? `/items?search=${encodeURIComponent(searchQuery)}` : '/';

  return (
    <div className="breadcrumb">
      <Link to={backUrl} className="breadcrumb-link">Volver al listado</Link>
      {categories.length > 0 && (
        <>
          <span className="breadcrumb-separator">›</span>
          {categories.map((category, index) => (
            <React.Fragment key={index}>
              <Link
                to={`/items?search=${encodeURIComponent(category)}`}
                className="breadcrumb-link"
              >
                {category}
              </Link>
              {index < categories.length - 1 && (
                <span className="breadcrumb-separator">›</span>
              )}
            </React.Fragment>
          ))}
        </>
      )}
    </div>
  );
};

export default ProductBreadcrumb;
