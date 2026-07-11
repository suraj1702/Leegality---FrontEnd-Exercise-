import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com/products';

export const fetchProducts = async (limit = 20, skip = 0, categories = [], search = '', minPrice = '', maxPrice = '', brands = []) => {
  try {
    // DummyJSON doesn't support multiple categories, price ranges, or brand filters natively.
    // We fetch all products and filter them locally.
    let url = `${API_BASE_URL}?limit=0`;
    const response = await axios.get(url);
    let products = response.data.products;

    if (search) {
      const s = search.toLowerCase();
      products = products.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
    }

    // Capture unique categories from search results (before category filter)
    // so the sidebar can auto-select them
    const searchResultCategories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();

    if (categories && categories.length > 0) {
      products = products.filter(p => categories.includes(p.category));
    }

    // Extract available brands based on category and search, before price/brand filters are applied
    const availableBrands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort();

    if (minPrice) {
      products = products.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      products = products.filter(p => p.price <= parseFloat(maxPrice));
    }

    if (brands && brands.length > 0) {
      products = products.filter(p => p.brand && brands.includes(p.brand));
    }

    const total = products.length;
    const paginatedProducts = products.slice(skip, skip + limit);

    return {
      products: paginatedProducts,
      total,
      availableBrands,
      searchResultCategories
    };
  } catch (error) {
    console.error("Error fetching products", error);
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/category-list`);
    // category-list returns plain array of strings e.g. ["beauty", "fragrances", ...]
    return response.data;
  } catch (error) {
    console.error("Error fetching categories", error);
    throw error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product by id", error);
    throw error;
  }
};
