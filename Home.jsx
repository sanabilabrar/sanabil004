import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import ProductCard from '../components/features/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <div className="bg-blue-50 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">Summer Collection</h1>
        <p className="text-gray-600 mb-8 text-lg">Discover the best trends for the season</p>
        <Link to="/shop">
          <Button className="text-lg px-8 py-3">Shop Now</Button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}