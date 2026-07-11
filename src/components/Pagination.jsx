import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // Generate page numbers
  const pages = [];
  const maxVisiblePages = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = startPage + maxVisiblePages - 1;
  
  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-12 mb-8">
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg bg-surface border border-white/10 hover:bg-surfaceHover disabled:opacity-50 disabled:hover:bg-surface transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      {startPage > 1 && (
        <>
          <button 
            onClick={() => onPageChange(1)}
            className="w-10 h-10 rounded-lg font-medium transition-colors bg-surface border border-white/10 hover:bg-surfaceHover"
          >
            1
          </button>
          {startPage > 2 && <span className="px-2 text-textMuted">...</span>}
        </>
      )}
      
      {pages.map(page => (
        <button 
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 rounded-lg font-medium transition-colors ${
            currentPage === page 
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
              : 'bg-surface border border-white/10 hover:bg-surfaceHover text-text'
          }`}
        >
          {page}
        </button>
      ))}
      
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="px-2 text-textMuted">...</span>}
          <button 
            onClick={() => onPageChange(totalPages)}
            className="w-10 h-10 rounded-lg font-medium transition-colors bg-surface border border-white/10 hover:bg-surfaceHover"
          >
            {totalPages}
          </button>
        </>
      )}
      
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg bg-surface border border-white/10 hover:bg-surfaceHover disabled:opacity-50 disabled:hover:bg-surface transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
