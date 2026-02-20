import { Star } from 'lucide-react';

export default function Rating({ rate }) {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <Star key={i} fill={i < Math.floor(rate) ? "currentColor" : "none"} size={16} />
      ))}
    </div>
  );
}