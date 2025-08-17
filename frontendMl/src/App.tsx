import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import SearchResults from './components/search/SearchResults';
import ProductDetail from './components/product/ProductDetail';

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<div className="search-results-container">
            <div className="no-results">
              <h2>Bienvenido a Mercado Libre</h2>
              <p>Encuentra lo que buscas</p>
            </div>
          </div>} />
          <Route path="/items" element={<SearchResults />} />
          <Route path="/items/:id" element={<ProductDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
