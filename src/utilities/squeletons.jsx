
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css'
export function CardSkeletons(){
   return(
    <SkeletonTheme baseColor="#ffe5d9" highlightColor="#fff5f0">
      <div className="group w-full h-[400px] border rounded-2xl p-4 flex flex-col shadow-sm">
        <div className="w-full h-[60%] overflow-hidden rounded-xl mb-4">
          <Skeleton height="100%" width="100%" />
        </div>
        <div className="flex flex-col w-full gap-2 px-2 h-[40%]">
          <Skeleton height={28} width="80%" />
          <div className="flex items-center gap-2">
            <Skeleton circle height={16} width={16} />
            <Skeleton height={14} width="40%" />
          </div>
          <div className="flex w-full items-center justify-between mt-auto">
            <Skeleton height={32} width="30%" />
            <Skeleton height={40} width={100} borderRadius={8} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
   )
}

export function ProductSkeleton(){
    return(
        <SkeletonTheme baseColor="#ffe5d9" highlightColor="#fff5f0">
            <div className="bg-white max-w-4xl w-full flex flex-col md:flex-row shadow-2xl rounded-[30px] overflow-hidden">
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="h-[300px] md:h-[400px]">
            <Skeleton
          
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-2 p-4 overflow-x-auto">
   
              <Skeleton
                className="w-16 h-16 object-cover rounded-lg border-2 border-transparent hover:border-[#FF6B35] cursor-pointer transition-all"
              />

          </div>
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <Skeleton className="text-3xl md:text-4xl font-black text-gray-900 mb-2 uppercase"/>
          
          
          <div className="flex items-center gap-2 mb-4">
            <Skeleton className="text-yellow-500 font-bold"/>
            <Skeleton className="text-gray-500 text-sm"/>
          </div>
          <Skeleton className="text-4xl font-bold text-[#FF6B35] mb-6"/>


          <Skeleton className="text-gray-600 mb-8 leading-relaxed"/>

        
          <Skeleton className="w-full bg-[#FF6B35] hover:bg-[#e65a2a] text-white font-bold py-4 rounded-[15px] transition-all transform hover:scale-[1.02] shadow-lg"/>

   
        </div>
      </div>
        </SkeletonTheme>
    )
}

export function FeaturedProductsSkeletons(){
  return(
         <SkeletonTheme  baseColor="#ffe5d9" highlightColor="#fff5f0">
       <div className="group w-full h-[400px] rounded-2xl p-4 flex flex-col shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-600">
    <div className="img w-full h-[60%] overflow-hidden rounded-xl relative">
        <Skeleton className="w-full h-full object-cover transition-all duration-400 ease-in-out group-hover:scale-110" />
        <Skeleton className="px-[8px] py-[4px] bg-[coral] rounded-[20px] text-sm text-white absolute top-0"/>
        <Skeleton className="px-[5px] py-[5px] rounded-full transition-all opacity-0 duration-500 group-hover:opacity-100 bg-white border top-0 right-0 absolute"/>
    </div>
    
    <div className="text flex flex-col w-full items-start justify-center gap-2 h-[40%] px-2">
        <Skeleton className="font-bold text-xl truncate w-full transition-all duration-300 ease-in-out group-hover:text-[coral]" />
        <Skeleton size={16} fill="currentColor" />
        <Skeleton className="text-gray-700 font-semibold"/>
        <Skeleton className="text-gray-400"/>
    </div>
    
    <div className="container-hover flex w-full items-center gap-4 mt-2 justify-between">
        <Skeleton className="font-bold text-2xl text-orange-600"/>
        <Skeleton className="bg-orange-500 text-sm font-bold text-white px-3 py-2 rounded-lg transition-all opacity-0 duration-500 ease-in-out group-hover:opacity-100"/>
    </div>
</div>
</SkeletonTheme>
  )
}