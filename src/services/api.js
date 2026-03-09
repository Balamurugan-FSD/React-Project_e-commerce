import axios from 'axios';

const api = axios.create({
    baseURL: 'https://fakestoreapi.com',
});

export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (product) => api.post('/products', product);
export const updateProduct = (id, product) => api.put(`/products/${id}`, product);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const loginUser = async (email, password) => {
    const response = await api.get(`/users`);
    const user = response.data.find(u => u.email === email && u.password === password);
    if (user) {
        return user;
    }
    throw new Error('Invalid credentials');
};

export const registerUser = async (user) => {
    // Check if user exists
    const check = await api.get(`/users`);
    const existing = check.data.find(u => u.email === user.email);
    if (existing) {
        throw new Error('User already exists');
    }
    return api.post('/users', { ...user, role: 'user' }); // Default role
};

export default api;
