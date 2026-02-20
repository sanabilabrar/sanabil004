import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../ui/Button';
import Rating from '../ui/Rating';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{product.title}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xl font-bold text-blue-600">${product.price}</span>
          <Rating rate={product.rating} />
        </div>
        <div className="mt-4 flex gap-2">
          <Link to={`/product/${product.id}`} className="flex-1">
            <Button variant="outline" className="w-full">View</Button>
          </Link>
          <Button onClick={() => addToCart(product)} className="flex-1">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}