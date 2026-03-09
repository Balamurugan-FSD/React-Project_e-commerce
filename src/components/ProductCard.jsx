import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <motion.div
            className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="relative h-64 overflow-hidden bg-white p-4 flex items-center justify-center group">
                <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-gray-600 shadow-sm uppercase tracking-wider">
                    {product.category}
                </div>
            </div>

            <div className="p-5">
                <Link to={`/product/${product.id}`}>
                    <h3 className="font-bold text-gray-800 text-lg mb-2 hover:text-primary transition-colors leading-tight">
                        {product.title}
                    </h3>
                </Link>

                <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={14}
                                fill={i < Math.round(product.rating?.rate || 0) ? "currentColor" : "none"}
                                className={i < Math.round(product.rating?.rate || 0) ? "" : "text-gray-300"}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-400 ml-1">({product.rating?.count})</span>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-lg shadow-primary/30 flex items-center gap-2 transition-all font-medium"
                        title="Add to Cart"
                    >
                        <ShoppingCart size={18} />
                        Add
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}
