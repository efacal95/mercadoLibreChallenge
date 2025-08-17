import { useCallback } from 'react';

interface CacheData {
    data: any;
    timestamp: number;
    ttl: number;
}

interface SearchCache {
    set: (query: string, data: any) => void;
    get: (query: string) => any | null;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutos
const MAX_CACHE_ENTRIES = 100; // Máximo 100 búsquedas simultáneas
const MAX_CACHE_SIZE = 2 * 1024 * 1024; // 2MB en bytes

export const useSearchCache = (): SearchCache => {

    // Función para calcular el tamaño actual del cache
    const getCacheSize = useCallback((): number => {
        let totalSize = 0;
        const keys = Object.keys(localStorage);
        
        keys.forEach(key => {
            if (key.startsWith('search:')) {
                const value = localStorage.getItem(key);
                if (value) {
                    totalSize += new Blob([value]).size;
                }
            }
        });
        
        return totalSize;
    }, []);

    // Función para limpiar cache por espacio
    const cleanCacheBySpace = useCallback((requiredSpace: number) => {
        const keys = Object.keys(localStorage);
        const searchKeys = keys.filter(key => key.startsWith('search:'));
        
        // Ordenar por timestamp (más antiguas primero)
        const sortedKeys = searchKeys.sort((a, b) => {
            try {
                const aData = JSON.parse(localStorage.getItem(a) || '{}');
                const bData = JSON.parse(localStorage.getItem(b) || '{}');
                return aData.timestamp - bData.timestamp;
            } catch {
                return 0;
            }
        });
        
        let freedSpace = 0;
        let removedCount = 0;
        
        // Eliminar entradas hasta liberar suficiente espacio
        for (const key of sortedKeys) {
            const value = localStorage.getItem(key);
            if (value) {
                const entrySize = new Blob([value]).size;
                localStorage.removeItem(key);
                freedSpace += entrySize;
                removedCount++;
                
                // Verificar si ya liberamos suficiente espacio
                if (freedSpace >= requiredSpace) {
                    break;
                }
            }
        }
    }, []);

    const set = useCallback((query: string, data: any) => {
        try {
            const cacheData: CacheData = {
                data,
                timestamp: Date.now(),
                ttl: CACHE_TTL
            };
            
            const newEntry = JSON.stringify(cacheData);
            const newEntrySize = new Blob([newEntry]).size;
            
            // Verificar límite de cantidad
            const keys = Object.keys(localStorage);
            const searchKeys = keys.filter(key => key.startsWith('search:'));
            
            if (searchKeys.length >= MAX_CACHE_ENTRIES) {
                // Eliminar entrada más antigua por cantidad
                const oldestKey = searchKeys[0];
                localStorage.removeItem(oldestKey);
            }
            
            // Verificar límite de espacio
            const currentSize = getCacheSize();
            if (currentSize + newEntrySize > MAX_CACHE_SIZE) {
                // Limpiar por espacio
                cleanCacheBySpace(newEntrySize);
            }
            
            localStorage.setItem(`search:${query}`, JSON.stringify(cacheData));
        } catch (error) {
            console.warn('Error saving to cache:', error);
        }
    }, [getCacheSize, cleanCacheBySpace]);

    const get = useCallback((query: string): any | null => {
        try {
            const cached = localStorage.getItem(`search:${query}`);
            if (!cached) return null;

            const { data, timestamp, ttl }: CacheData = JSON.parse(cached);
            
            // Verificar si el cache ha expirado
            if (Date.now() - timestamp > ttl) {
                localStorage.removeItem(`search:${query}`);
                return null;
            }

            return data;
        } catch (error) {
            console.warn('Error reading from cache:', error);
            return null;
        }
    }, []);

    return { set, get };
};
