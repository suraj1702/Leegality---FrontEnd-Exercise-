import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/apiService';
import { ArrowLeft, Star, Loader2 } from 'lucide-react';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= Math.round(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-gray-600 text-gray-600'
          }`}
        />
      ))}
      <span className="text-sm text-textMuted ml-1">({rating})</span>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-primary-500">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <p className="font-medium animate-pulse">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="glass-panel p-16 text-center max-w-xl mx-auto mt-12">
        <h3 className="text-2xl font-bold mb-2 text-red-400">Oops!</h3>
        <p className="text-textMuted mb-6">{error || 'Product not found.'}</p>
        <button onClick={() => navigate(-1)} className="btn-secondary flex items-center gap-2 mx-auto">
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>
      </div>
    );
  }

  // Use product reviews if available, else mock 2 reviews
  const reviews = product.reviews && product.reviews.length > 0
    ? product.reviews
    : [
        { reviewerName: 'Emily', rating: 4.0, comment: 'Excellent product with great quality. Highly recommended!' },
        { reviewerName: 'John',  rating: 4.5, comment: 'Very satisfied with the performance. It\'s a great value for the money.' },
      ];

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-text hover:text-primary-500 transition-colors mb-6 px-3 py-1.5 border border-white/10 rounded-lg bg-surface hover:bg-surfaceHover"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="glass-panel p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left — Product Image */}
          <div className="flex items-center justify-center bg-white/5 rounded-xl p-6 min-h-64">
            <img
              src={product?.thumbnail || ''}
              alt={product?.title || 'Product'}
              className="max-h-80 w-full object-contain"
            />
          </div>

          {/* Right — Product Info */}
          <div className="flex flex-col gap-4">

            {/* Name */}
            <h1 className="text-2xl font-bold text-text">{product?.title || 'Unknown Product'}</h1>

            {/* Price + Rating inline */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-3xl font-bold text-text">${Number(product?.price || 0).toFixed(2)}</span>
              <StarRating rating={Number(product?.rating || 0)} />
            </div>

            {/* Brand & Category */}
            <div className="space-y-1">
              {product?.brand && (
                <p className="text-sm text-text">
                  <span className="font-semibold">Brand:</span>{' '}
                  <span className="text-textMuted">{product.brand}</span>
                </p>
              )}
              <p className="text-sm text-text">
                <span className="font-semibold">Category:</span>{' '}
                <span className="text-textMuted capitalize">{String(product?.category || '').replace(/-/g, ' ')}</span>
              </p>
            </div>

            <hr className="border-white/10" />

            {/* Description */}
            <div>
              <h2 className="text-lg font-bold text-text mb-2">Description</h2>
              <p className="text-sm text-textMuted leading-relaxed">{product?.description || 'No description available.'}</p>
            </div>

            <hr className="border-white/10" />

            {/* Reviews */}
            <div>
              <h2 className="text-lg font-bold text-text mb-3">Reviews</h2>
              <div className="space-y-4">
                {Array.isArray(reviews) && reviews.map((review, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-sm text-text">{review?.reviewerName || 'Anonymous'}</span>
                      <StarRating rating={Number(review?.rating || 0)} />
                    </div>
                    <p className="text-sm text-textMuted leading-relaxed">{review?.comment || ''}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
