import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="container-custom pt-6">
      <div className="relative bg-[#111827] rounded-2xl overflow-hidden text-white h-[280px] md:h-[350px] flex items-center">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-[#1e40af] opacity-20 rounded-l-full transform translate-x-1/3"></div>
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-primary opacity-20 blur-3xl rounded-full"></div>

        <div className="relative z-10 px-12 md:px-20 w-full md:w-2/3">
          <p className="text-xl md:text-2xl font-light mb-2 ">
            Best Deal Online on smart watches
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight leading-tight">
            SMART WEARABLE.
          </h2>
          <p className="text-lg md:text-xl font-medium mb-8">UP to 80% OFF</p>

          <div className="flex gap-2 text-white/50 text-xs mt-8">
            <div className="w-8 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
          </div>
        </div>

        <div className="absolute right-0 md:right-20 top-1/2 -translate-y-1/2 w-1/3 h-[90%] flex justify-center items-center">
        <Image src="/hero-watch.png" fill alt="Smart Watch" className="max-h-full max-w-full drop-shadow-2xl animate-in fade-in zoom-in duration-700" />
        </div>

        <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
