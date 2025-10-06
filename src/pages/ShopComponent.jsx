import React from 'react'
import Filters from './Filters'
import ProductCard from '../components/Cards/ProductCard'
import { TbFilter , TbFilterDollar } from "react-icons/tb";
function ShopComponent() {
  return (
    <div className='container mx-auto'>
        <Filters/>
        <div className='flex flex-wrap items-center pr-2 pb-4'>
            <div className='md:hidden text-xs cursor-pointer flex size-[3em] justify-center items-center rounded-full p-2 bg-green-500'>
                <TbFilterDollar size="3em" color='white'/>
            
            </div>
            <hr className='h-[2em] w-[2px] bg-slate-300 mx-1 rounded-full md:hidden'></hr>
            {["پرطرفدار","ارزان ترین" , "گران ترین"].map((value ,idx)=>
            <div key={idx} className="px-3 tracking-tighter py-2 m-1 flex justify-center items-center bg-slate-50 rounded-2xl text-sm select-none cursor-pointer">{value}</div>
            )}
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5'>
            {Array(10).fill("").map((_ , idx)=><ProductCard availble={idx % 2 === 0 ? true : false } key={idx}/>)}
        </div>
    </div>
  )
}

export default ShopComponent