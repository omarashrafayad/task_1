"use client"
import { fetchDailyEssentials } from '@/app/features/catalogThunks';
import { useAppDispatch, useAppSelector } from '@/app/store/hook';
import { RootState } from '@/app/store/store';
import { useEffect } from 'react';

export default function Essentials() {
  const dispatch = useAppDispatch();

  useEffect(()=>{
    dispatch(fetchDailyEssentials(6))
  },[dispatch])

  const { dailyEssentials, dailyEssentialsLoading } = useAppSelector((state:RootState)=>state.catalog);
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {dailyEssentialsLoading ? (
         [...Array(6)].map((_, i) => (
            <div key={`skel-ess-${i}`} className="flex flex-col items-center animate-pulse">
               <div className="bg-gray-200 rounded-xl w-full aspect-square mb-3"></div>
               <div className="h-4 bg-gray-200 w-3/4 rounded mb-1"></div>
               <div className="h-4 bg-gray-200 w-1/2 rounded"></div>
            </div>
         ))
      ) : (
        dailyEssentials.map((item: any, idx: number) => (
          <div key={idx} className="flex flex-col items-center group cursor-pointer">
            <div className="bg-gray-100 rounded-xl w-full aspect-square flex items-center justify-center mb-3 overflow-hidden border border-transparent group-hover:border-primary/20 group-hover:shadow-md transition-all">
              <img 
                src={item.images[0]} 
                alt={item.title} 
                className="w-3/4 h-3/4 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            
            <h3 className="text-gray-600 font-medium text-sm mb-1 text-center line-clamp-1 px-1">
              {item.title}
            </h3>
            
            <p className="font-bold text-gray-900 text-sm">
              UP to 50% OFF
            </p>
          </div>
        ))
      )}
    </div>
  );
}
