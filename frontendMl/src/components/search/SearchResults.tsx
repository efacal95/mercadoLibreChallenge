import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductList from './ProductList';
import type { SearchResponse } from '../../types/product';
import { useSearchCache } from '../../hooks';
import { formatPrice } from '../../utils/priceUtils';

const SearchResults: React.FC = () => {
    const [searchParams] = useSearchParams();
    const [results, setResults] = useState<SearchResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasSearched, setHasSearched] = useState(false); // ← Nuevo estado

    const query = searchParams.get('search') || '';
    
    // Hooks para cache y debouncing
    const { get: getFromCache, set: setToCache } = useSearchCache();

    // Función para buscar productos con cache
    const fetchResults = useCallback(async (searchQuery: string) => {
        try {
            // Verificar cache primero
            const cached = getFromCache(searchQuery);
            
            if (cached) {
                // Simular un pequeño delay para mostrar loading incluso con cache
                await new Promise(resolve => setTimeout(resolve, 150));
                setResults(cached);
                setLoading(false);
                setHasSearched(true); // ← Marcar que ya se buscó
                return;
            }

            const response = await fetch(`http://localhost:3001/api/items/search?q=${encodeURIComponent(searchQuery)}`);

            if (!response.ok) {
                throw new Error('Error al buscar productos');
            }

            const data = await response.json();
            
            // Guardar en cache
            setToCache(searchQuery, data.data);
            
            setResults(data.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
            setHasSearched(true); // ← Marcar que ya se buscó
        }
    }, [getFromCache, setToCache]);

    useEffect(() => {
        if (query.trim()) {
            setLoading(true); // ← Establecer loading inmediatamente
            setError(null);
            setHasSearched(false); // ← Resetear hasSearched
            fetchResults(query.trim()); // ← Ejecutar inmediatamente
        } else {
            // Limpiar resultados si la búsqueda está vacía
            setResults(null);
            setLoading(false);
            setError(null);
            setHasSearched(false);
        }
    }, [query, fetchResults]);

    // Mostrar loading mientras se busca (PRIMERA PRIORIDAD)
    if (loading) {
        return (
            <div className="search-results-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <p>Buscando productos...</p>
                </div>
            </div>
        );
    }

    // Mostrar error si hay alguno (SEGUNDA PRIORIDAD)
    if (error) {
        return (
            <div className="search-results-container">
                <div className="error">
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>Reintentar</button>
                </div>
            </div>
        );
    }

    // Mostrar resultados si existen (TERCERA PRIORIDAD)
    if (results && results.items.length > 0) {
        return (
            <div className="search-results-container">
                {results.categories && results.categories.length > 0 && (
                    <div className="categories">
                        {results.categories.map((category, index) => (
                            <span key={index}>
                                <Link 
                                    to={`/items?search=${encodeURIComponent(category)}`}
                                    className="category-tag"
                                    data-testid={`category-${index}`}
                                >
                                    {category}
                                </Link>
                                {index < results.categories.length - 1 && (
                                    <span className="category-separator"> › </span>
                                )}
                            </span>
                        ))}
                    </div>
                )}

                <ProductList 
                    products={results.items}
                    formatPrice={formatPrice}
                    categories={results.categories}
                />
            </div>
        );
    }

    
    // Mostrar "no resultados" solo si ya se buscó, no está cargando y no hay resultados
    if (hasSearched && !loading && (!results || results.items.length === 0)) {
        return (
            <div className="search-results-container">
                <div className="no-results">
                    <h2>No se encontraron resultados</h2>
                    <p>Intenta con otros términos de búsqueda</p>
                </div>
            </div>
        );
    }

    return null;
    
};

export default SearchResults;
