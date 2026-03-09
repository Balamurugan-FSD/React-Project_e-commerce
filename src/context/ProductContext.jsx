import { createContext, useState, useEffect, useContext } from 'react';
import { getProducts } from '../services/api';

const ProductContext = createContext();

export const useProduct = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await getProducts();
            setProducts(response.data);
            setFilteredProducts(response.data);

            // Extract unique categories
            const uniqueCategories = [...new Set(response.data.map(p => p.category))];
            setCategories(uniqueCategories);

            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const filterProducts = (searchTerm, category, sortOrder) => {
        let result = [...products];

        if (searchTerm) {
            result = result.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (category && category !== 'all') {
            result = result.filter(product => product.category === category);
        }

        if (sortOrder === 'lowToHigh') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'highToLow') {
            result.sort((a, b) => b.price - a.price);
        }

        setFilteredProducts(result);
    };

    // Trigger refetch or local update after CRUD operations (Admin)
    const refreshProducts = () => {
        fetchProducts();
    };

    return (
        <ProductContext.Provider value={{
            products: filteredProducts,
            allProducts: products, // useful for resetting
            categories,
            loading,
            error,
            filterProducts,
            refreshProducts
        }}>
            {children}
        </ProductContext.Provider>
    );
};
