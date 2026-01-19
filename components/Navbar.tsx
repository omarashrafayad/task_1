import { ChevronDown } from 'lucide-react';

const categories = [
  { name: 'Groceries', active: true },
  { name: 'Premium Fruits', active: false },
  { name: 'Home & Kitchen', active: false },
  { name: 'Fashion', active: false },
  { name: 'Electronics', active: false },
  { name: 'Beauty', active: false },
  { name: 'Home Improvement', active: false },
  { name: 'Sports, Toys & Luggage', active: false },
];

export default function Navbar() {
  return (
    <div className="border-b border-gray-200 hidden lg:block bg-white">
      <div className="container-custom">
        <ul className="flex items-center justify-between py-3 text-sm font-medium text-gray-600">
          {categories.map((cat, index) => (
            <li 
              key={index}
              className={`
                flex items-center gap-1 cursor-pointer transition-colors px-3 py-1.5 rounded-full
                ${cat.active ? 'bg-primary text-white' : 'hover:text-primary hover:bg-gray-50'}
              `}
            >
              <span>{cat.name}</span>
              <ChevronDown size={14} className={cat.active ? 'text-white' : 'text-primary'} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
