"use client"
import { fetchBrands } from '@/app/features/catalogThunks';
import { useAppDispatch, useAppSelector } from '@/app/store/hook';
import { RootState } from '@/app/store/store';
import { useEffect } from 'react';

export default function Brands() {
  const dispatch = useAppDispatch();
  useEffect(()=>{
    dispatch(fetchBrands(3))
  },[dispatch])
  
  const { brands, brandsLoading } = useAppSelector((state:RootState) => state.catalog);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {brandsLoading ? (
         [...Array(3)].map((_, i) => (
            <div key={`skel-brand-${i}`} className="bg-gray-100 rounded-lg p-6 h-48 animate-pulse relative overflow-hidden">
               <div className="h-6 bg-gray-200 w-20 rounded mb-4"></div>
               <div className="h-8 bg-gray-200 w-32 rounded mb-2"></div>
               <div className="h-6 bg-gray-200 w-24 rounded"></div>
               <div className="absolute right-4 top-1/2 -translate-y-1/2 w-32 h-32 bg-gray-200 rounded-full opacity-50"></div>
            </div>
         ))
      ) : (
        brands.map((brand: string, idx: number) => {
          // Define style variants to cycle through
          const styles = [
            {
              bg: 'bg-[#333333]',
              textClass: 'text-white',
              tagBg: 'bg-white/20',
              blobColor: 'bg-zinc-800',
              imgPlaceholder: 'bg-zinc-700',
              textColor: 'text-white'
            },
            {
              bg: 'bg-[#fef08a]',
              textClass: 'text-gray-800',
              tagBg: 'bg-yellow-500/20',
              blobColor: 'bg-yellow-200',
              imgPlaceholder: 'bg-yellow-500',
              textColor: 'text-gray-900'
            },
            {
              bg: 'bg-[#ffedd5]',
              textClass: 'text-gray-800',
              tagBg: 'bg-orange-500/20',
              blobColor: 'bg-orange-200',
              imgPlaceholder: 'bg-orange-500',
              textColor: 'text-gray-900'
            }
          ];
          
          const style = styles[idx % styles.length];

          return (
            <div key={idx} className={`${style.bg} rounded-lg p-6 relative overflow-hidden h-48 flex items-center shadow-md cursor-pointer hover:shadow-xl transition-shadow group`}>
               <div className={`z-10 ${style.textClass}`}>
                 <div className={`${style.tagBg} backdrop-blur-sm self-start inline-block px-3 py-1 rounded text-xs mb-4 font-bold uppercase`}>
                   {brand}
                 </div>
                 <h3 className={`text-2xl font-black italic mb-2 tracking-tighter uppercase ${style.textColor}`}>
                   {brand}
                 </h3>
                 <p className="font-bold text-lg">UP to 80% OFF</p>
               </div>
               
               {/* Decorative Elements */}
               <div className={`absolute right-[-20px] top-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-2xl ${style.blobColor}`}></div>
               
               {/* Abstract brand representation since no image */}
               <div className={`absolute right-4 top-1/2 -translate-y-1/2 h-32 w-32 rounded-full opacity-20 flex items-center justify-center font-black text-6xl italic group-hover:scale-110 transition-transform duration-500 ${style.imgPlaceholder} ${style.textClass}`}>
                  {brand.charAt(0)}
               </div>
            </div>
          );
        })
      )}
    </div>
  );
}
