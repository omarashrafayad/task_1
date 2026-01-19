"use client"
import { fetchCategories } from '@/app/features/catalogThunks';
import { useAppDispatch, useAppSelector } from '@/app/store/hook';
import { RootState } from '@/app/store/store';
import { useEffect } from 'react';

export default function Categories() {
  const dispatch = useAppDispatch();
  useEffect(()=>{
    dispatch(fetchCategories(7))
  },[dispatch])
  
  const { categories, categoriesLoading } = useAppSelector((state:RootState) => state.catalog);
  
  return (
    <div className="py-8 border-b border-gray-100">
       <div className="grid grid-cols-4 md:grid-cols-7 gap-4 md:gap-8 justify-items-center">
         {categoriesLoading ? (
            [...Array(7)].map((_, i) => (
               <div key={`skel-${i}`} className="flex flex-col items-center gap-3 animate-pulse">
                 <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-200"></div>
                 <div className="h-4 bg-gray-200 w-16 rounded"></div>
               </div>
            ))
         ) : (
           categories.map((cat: any, idx: number) => {
             const colors = [
               'bg-blue-100 text-blue-600',
               'bg-pink-100 text-pink-600',
               'bg-orange-100 text-orange-600',
               'bg-green-100 text-green-600',
               'bg-purple-100 text-purple-600',
               'bg-teal-100 text-teal-600',
               'bg-indigo-100 text-indigo-600',
             ];
             const colorClass = colors[idx % colors.length];

             return (
               <div key={idx} className="flex flex-col items-center gap-3 cursor-pointer group">
                 <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center border border-transparent group-hover:scale-105 transition-all overflow-hidden relative ${colorClass}`}>
                    <span className="font-bold text-center px-2 capitalize text-sm md:text-lg">
                      {cat.name || cat}
                    </span>
                 </div>
                 <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors capitalize">
                   {cat.name || cat}
                 </span>
               </div>
             );
           })
         )}
       </div>
    </div>
  );
}
