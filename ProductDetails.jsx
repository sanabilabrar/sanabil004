import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import Rating from '../components/ui/Rating';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-600 hover:text-gray-800">
        ← Back
      </button>
      <div className="grid md:grid-cols-2 gap-8">
        <img src={product.image} alt={product.title} className="w-full rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold text-blue-600">${product.price}</span>
            <Rating rate={product.rating} />
          </div>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <Button onClick={() => addToCart(product)} className="w-full md:w-auto">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}