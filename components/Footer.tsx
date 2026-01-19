import { Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 mt-16 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>

      <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        
        {/* Column 1: Contact */}
        <div>
          <h2 className="text-3xl font-bold mb-8">MegaMart</h2>
          <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-1" size={20} />
              <div>
                <p className="text-sm opacity-90">WhatsApp</p>
                <p className="font-medium">+1 202-918-2132</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Phone className="mt-1" size={20} />
              <div>
                <p className="text-sm opacity-90">Call Us</p>
                <p className="font-medium">+1 202-918-2132</p>
              </div>
            </div>
          </div>
          
          <h3 className="text-lg font-semibold mb-4">Download App</h3>
          <div className="flex gap-4">
            <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer border border-white/20 hover:bg-black/80 transition-colors">
               {/* Apple Icon placeholder */}
               <div className="text-xl"></div>
               <div className="text-xs leading-tight">
                 <div className="opacity-70">Download on the</div>
                 <div className="font-bold text-sm">App Store</div>
               </div>
            </div>
            <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer border border-white/20 hover:bg-black/80 transition-colors">
               {/* Play Store Icon placeholder */}
               <div className="text-xl">▶</div>
               <div className="text-xs leading-tight">
                 <div className="opacity-70">GET IT ON</div>
                 <div className="font-bold text-sm">Google Play</div>
               </div>
            </div>
          </div>
        </div>
        
        {/* Column 2: Categories */}
        <div>
          <h3 className="text-xl font-semibold mb-6 border-b border-white/20 pb-2 inline-block">Most Popular Categories</h3>
          <ul className="space-y-3 text-white/80">
            <li className="hover:text-white cursor-pointer">Staples</li>
            <li className="hover:text-white cursor-pointer">Beverages</li>
            <li className="hover:text-white cursor-pointer">Personal Care</li>
            <li className="hover:text-white cursor-pointer">Home Care</li>
            <li className="hover:text-white cursor-pointer">Baby Care</li>
            <li className="hover:text-white cursor-pointer">Vegetables & Fruits</li>
            <li className="hover:text-white cursor-pointer">Snacks & Foods</li>
            <li className="hover:text-white cursor-pointer">Dairy & Bakery</li>
          </ul>
        </div>
        
        {/* Column 3: Customer Services */}
        <div>
          <h3 className="text-xl font-semibold mb-6 border-b border-white/20 pb-2 inline-block">Customer Services</h3>
           <ul className="space-y-3 text-white/80">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">E-waste Policy</li>
            <li className="hover:text-white cursor-pointer">Cancellation & Return Policy</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 mt-16 pt-8 text-center text-white/60 text-sm">
        <p>© 2022 All rights reserved. Reliance Retail Ltd.</p>
      </div>
    </footer>
  );
}
