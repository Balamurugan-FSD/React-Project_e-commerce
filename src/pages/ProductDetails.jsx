import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import Spinner from '../components/UI/Spinner';
import { motion } from 'framer-motion';

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await getProduct(id);
                setProduct(res.data);
            } catch (error) {
                console.error("Failed to load product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <Spinner />;
    if (!product) return <div className="text-center mt-10">Product not found</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="inline-flex items-center text-gray-600 hover:text-primary mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-1" /> Back to Products
            </Link>

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="md:flex">
                    <div className="md:w-1/2 p-8 flex items-center justify-center bg-white">
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            src={product.image}
                            alt={product.title}
                            className="max-h-[400px] object-contain"
                        />
                    </div>
                    <div className="md:w-1/2 p-8 bg-gray-50/50">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mb-2">
                            {product.category}
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>

                        <div className="flex items-center mb-6">
                            <div className="flex text-yellow-400 mr-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={20}
                                        fill={i < Math.round(product.rating?.rate || 0) ? "currentColor" : "none"}
                                        className={i < Math.round(product.rating?.rate || 0) ? "" : "text-gray-300"}
                                    />
                                ))}
                            </div>
                            <span className="text-gray-500">({product.rating?.count} reviews)</span>
                        </div>

                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="flex items-center justify-between">
                            <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => addToCart(product)}
                                className="bg-primary hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-primary/30 flex items-center gap-2 transition-all"
                            >
                                <ShoppingCart size={20} /> Add to Cart
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
