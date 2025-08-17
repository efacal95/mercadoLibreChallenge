import { Router, Request, Response } from 'express';
import { allProductsMock, ProductDetailResponse, SearchResponse } from '../data/mocks';

const router = Router();

// endpoint para búsqueda de productos
// GET /api/items?q=query
router.get('/search', (req: Request, res: Response) => {
    try {
        const query = req.query['q'] as string;

        // Se puede buscar por nombre de producto o categoría
        let filteredResults : SearchResponse = {
            categories: [],
            items: []
        };

        if (query) {
            // Buscar en el mock completo que incluye categorías
            const filteredProducts = allProductsMock.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.category.some(cat => cat.toLowerCase().includes(query.toLowerCase()))
            );
            
            // Transformar a la respuesta esperada (sin categorías)
            filteredResults.items = filteredProducts.map(({ category, ...item }) => item);
            
            // Crear array de categorías que TODOS los productos filtrados tienen en común
            if (filteredProducts.length > 0) {
                // Obtener todas las categorías únicas de todos los productos
                const allCategories = filteredProducts.flatMap(product => product.category);
                const uniqueCategories = [...new Set(allCategories)];
                
                // Filtrar solo las categorías que TODOS los productos tienen
                const commonCategories = uniqueCategories.filter(category => 
                    filteredProducts.every(product => product.category.includes(category))
                );
                
                filteredResults.categories = commonCategories;
            }
            
        }

        res.json({
            success: true,
            data: filteredResults,
            query: query,
            total_results: filteredResults.items.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Error al buscar productos',
            message: error instanceof Error ? error.message : 'Error desconocido'
        });
    }
});

// Endpoint para obtener detalle de producto por ID
// GET /api/items/:id
router.get('/:id', (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const product = allProductsMock.find(item => item.id === id);

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Producto no encontrado'
            });
        }

        // Transformar a ProductDetailResponse
        const productDetail: ProductDetailResponse = {
            author: product.author,
            item: {
                id: product.id,
                title: product.title,
                price: product.price,
                picture: product.picture,
                condition: product.condition,
                free_shipping: product.free_shipping,
                sold_quantity: product.sold_quantity,
                description: product.description
            }
        };

        return res.json({
            success: true,
            data: productDetail
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: 'Error al obtener detalle del producto',
            message: error instanceof Error ? error.message : 'Error desconocido'
        });
    }
});

export default router;
