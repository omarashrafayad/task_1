import { Menu, Search, User, ShoppingCart, List } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-white py-4 border-b border-gray-100 sticky top-0 z-50">
      <div className="container-custom flex items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
            <Menu className="text-primary" />
          </button>
          <div className="flex items-center gap-2">
            <Menu className="text-primary hidden lg:block" />
            <h1 className="text-2xl font-bold text-primary tracking-tight">MegaMart</h1>
          </div>
        </div>
        <div className="flex-1 max-w-2xl hidden md:block">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search essentials, groceries and more..." 
              className="w-full bg-secondary py-2.5 pl-10 pr-10 rounded-md text-sm outline-none focus:ring-1 focus:ring-primary/50 text-gray-700 placeholder-gray-400"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-primary cursor-pointer">
              <List size={18} />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            <User size={20} className="text-primary" />
            <span className="font-medium text-sm hidden sm:block">Sign Up/Sign In</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors border-l pl-6 border-gray-200">
            <ShoppingCart size={20} className="text-primary" />
            <span className="font-medium text-sm hidden sm:block">Cart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
