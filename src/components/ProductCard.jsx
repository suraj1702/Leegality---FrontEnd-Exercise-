import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.round(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-gray-300 text-gray-300'
          }`}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">({rating})</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  
  const handleClick = () => {   
    window.scrollTo(0, 0);
    navigate(`/product/${product.id}`);
  };
  return (
    <div onClick={handleClick} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
      <div className="bg-gray-50 flex items-center justify-center p-4 aspect-square">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="object-contain h-full w-full"
          loading="lazy"
        />
      </div>

      <div className="p-3 flex flex-col gap-1.5">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug">
          {product.title}
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-base font-bold text-gray-900">${product.price?.toFixed(2) || '0.00'}</span>
          <StarRating rating={product.rating} />
        </div>
      </div>
    </div>
  );
}
