import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { formatPrice } from '../utils/priceUtils';

interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

interface ProductDetail {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: string;
  free_shipping: boolean;
  sold_quantity: number;
  description: string;
}

interface Author {
  name: string;
  lastname: string;
}

interface ProductDetailResponse {
  author: Author;
  item: ProductDetail;
}

export const useProductDetail = (id: string | undefined) => {
  const location = useLocation();
  const [product, setProduct] = useState<ProductDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  // Obtener categorías del estado de navegación
  useEffect(() => {
    if (location.state?.categories) {
      setCategories(location.state.categories);
    }
  }, [location.state]);

  // Fetch del producto
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`http://localhost:3001/api/items/${id}`);

        if (!response.ok) {
          throw new Error('Producto no encontrado');
        }

        const data = await response.json();
        setProduct(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);



  const handleFavoriteClick = () => {
    setIsFavorite(!isFavorite);
  };

  return {
    product,
    loading,
    error,
    isFavorite,
    categories,
    formatPrice,
    handleFavoriteClick
  };
};
