import { useState, useEffect } from 'react';
import { useProduct } from '../hooks/useProduct';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/UI/Spinner';

export default function Home() {
    const { products, loading, error, categories, filterProducts } = useProduct();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortOrder, setSortOrder] = useState('default');

    useEffect(() => {
        filterProducts(searchTerm, selectedCategory, sortOrder);
    }, [searchTerm, selectedCategory, sortOrder]);

    if (loading) return <Spinner />;
    if (error) return <div className="text-center text-red-500 mt-10">Error: {error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-lg shadow-sm">
                <input
                    type="text"
                    placeholder="Search products..."
                    className="p-2 border rounded-md w-full md:w-64 focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="flex gap-4 w-full md:w-auto">
                    <select
                        className="p-2 border rounded-md w-1/2 md:w-auto focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>

                    <select
                        className="p-2 border rounded-md w-1/2 md:w-auto focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="lowToHigh">Price: Low to High</option>
                        <option value="highToLow">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {products.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">No products found.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
