"use client"
import { fetchSmartphones } from '@/app/features/catalogThunks';
import { useAppDispatch, useAppSelector } from '@/app/store/hook';
import { RootState } from '@/app/store/store';
import Image from 'next/image';
import { useEffect } from 'react';

export default function ProductCard() {
  const dispatch = useAppDispatch();
  useEffect(()=>{
    dispatch(fetchSmartphones(5))
  },[dispatch])
  
  const { smartphones, smartphonesLoading } = useAppSelector((state:RootState) => state.catalog);
  
  if (smartphonesLoading) {
    return (
      <>
        {[...Array(5)].map((_, i) => (
           <div key={`skeleton-${i}`} className="bg-white border border-gray-100 rounded-xl overflow-hidden h-full animate-pulse">
             <div className="h-48 bg-gray-200 w-full mb-4"></div>
             <div className="p-4 pt-0 space-y-2">
               <div className="h-4 bg-gray-200 rounded w-3/4"></div>
               <div className="h-4 bg-gray-200 rounded w-1/4"></div>
               <div className="h-3 bg-gray-200 rounded w-full mt-2"></div>
             </div>
           </div>
        ))}
      </>
    );
  }

  return (
    <>
      {smartphones.map((phone:any) => {
        const originalPrice = phone.discountPercentage 
          ? (phone.price / (1 - phone.discountPercentage / 100))
          : 0;
        const saveAmount = originalPrice - phone.price;

        return (
          <div key={phone.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 relative group cursor-pointer h-full">

            {phone.discountPercentage > 0 && (
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-2 py-1 rounded-bl-lg z-10">
                {Math.round(phone.discountPercentage)}%
                <br />
                <span className="text-[10px] font-normal">OFF</span>
              </div>
            )}

            <div className="h-48 p-4 flex items-center justify-center bg-gray-50 group-hover:bg-white transition-colors">
              <div className="relative w-32 h-40">
                <img 
                  src={phone.images[0]} 
                  alt={phone.title} 
                  className="w-full h-full object-contain mix-blend-multiply" 
                />
              </div>
            </div>

            <div className="p-4 border-t border-gray-50">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 h-10 leading-snug">
                {phone.title}
              </h3>
              
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-bold text-gray-900">${phone.price}</span>
                {originalPrice > 0 && (
                  <span className="text-xs text-gray-400 line-through decoration-gray-400">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              
              {saveAmount > 0 && (
                <div className="text-green-600 text-xs font-bold">
                  Save ${saveAmount.toFixed(2)}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
