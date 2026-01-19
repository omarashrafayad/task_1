import { Truck, MapPin, Tag } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-gray-100 text-xs text-gray-500 py-2 border-b border-gray-200">
      <div className="container-custom flex justify-between items-center">
        <div>
          <p>Welcome to worldwide Megamart!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary">
            <MapPin size={14} />
            <span>Deliver to 423651</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary">
            <Truck size={14} />
            <span>Track your order</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary">
            <Tag size={14} />
            <span>All Offers</span>
          </div>
        </div>
      </div>
    </div>
  );
}
