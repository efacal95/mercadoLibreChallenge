import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  //para resetear estado de searchTerm cada vez que cambie la ruta
  useEffect(() => {
    if (location.pathname !== '/items') {
      setSearchTerm('');
    }
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/items?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <div className="logo" onClick={() => navigate('/')}>
            <img src="/images/mlLogo.webp" alt="MercadoLibre Challenge" />
          </div>
          <form onSubmit={handleSearch} className="search-form" data-testid="search-form">
            <div className="search-input-container">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar productos, marcas y más..."
                className="search-input"
                aria-label="search-input-form"
              />
              <button type="submit" className="search-button"
                aria-label="search-button-form"
              >
                <Search
                  size={20}
                  className="flex ml-auto"
                />
              </button>
            </div>
          </form>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
