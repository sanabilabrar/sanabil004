import { useState, useEffect } from 'react';
import ProductCard from '../components/features/ProductCard';
import { products } from '../data/products';

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    const result = products.filter(p => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(result);
  }, [searchTerm]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">All Products</h1>
        <input 
          type="text" 
          placeholder="Search products..." 
          className="border p-2 rounded-lg w-full md:w-64"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No products found.</p>
      )}
    </div>
  );
}