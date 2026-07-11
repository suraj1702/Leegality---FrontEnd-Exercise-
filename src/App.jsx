import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text font-sans">
        <Header />
        <main className="container mx-auto px-4 pb-12">
          <Routes>
            <Route path="/" element={<ProductListingPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
