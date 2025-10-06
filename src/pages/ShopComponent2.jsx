import React ,{useState} from 'react'
import { TbFilter , TbFilterDollar } from "react-icons/tb";

import { IoMdClose } from "react-icons/io";
import { useToggle } from '../hooks/useToggle';
import Toman from '../assets/toman';
import ProductCard from '../components/Cards/ProductCard';
function ShopComponent() {
    const [toggle , toggeler] = useToggle(false)
  return (
    <div>
    <div className="container mx-auto">
    {/* Filtering Options */}
        <div className="flex justify-between p-2">
            {/* Windows Price Filtering */}
            <div className='space-x-4 rtl:space-x-reverse hidden md:flex'>
                <div className='flex justify-center items-center'><TbFilter style={{marginLeft : '0.25rem'}} /> قیمت</div>
                <form className='flex'>
                    <input type="number" className='border-solid border-2 border-slate-50 text-sm px-2 rounded-lg tracking-tighter placeholder-gray-400' placeholder="شروع از ۱۲۳۰۰" />
                    <div className='flex justify-center items-center p-2'>-</div>
                    <input type="number" className='border-solid border-2 border-slate-50 text-sm px-2 rounded-lg tracking-tighter placeholder-gray-400' placeholder="تا ۱۹۸۰۰۰" />
                </form>
            </div>

            
            
            {toggle && <div className="md:hidden fixed left-0 top-0 h-screen w-screen bg-black/55">
                <div className="absolute top-0 right-0 h-screen w-[75vw] bg-white p-2 text-center">
                    <div onClick={()=> toggeler(false)} className='flex cursor-pointer justify-start items-center'>
                    <IoMdClose style={{'marginLeft' : '0.5rem'}} size="2em"/> فیلترها 
                    </div>
                    
                    <div className='flex flex-col justify-between h-[96%]'>
                    <div className=''>
                        <div className='flex justify-start items-center p-2'>قیمت :</div>
                        <form className='space-y-3'>
                        <div className='flex items-center'>
                            <input className='w-full h-full border-solid border-2 border-slate-50 text-xs p-3 rounded-lg' type="number" placeholder={`کمترین - ${"۱۴۳۰۰"}`} />
                            <Toman color="#000000" size="1.7em"/>
                        </div>
                        <div className="flex items-center">
                            <input className='w-full h-full border-solid border-2 border-slate-50 text-xs p-3 rounded-lg' type="number" placeholder={`بیشترین - ${"۱۲۰۰۰۰۰"}`} />
                            <Toman color="#000000" size="1.7em"/>
                        </div>
                        </form>
                    </div>

                    <div className='flex space-x-4 rtl:space-x-reverse py-3'>
                        <button onClick={()=> toggeler(false)} type="button" className="w-full py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100">بستن</button>
                        <button type="button" className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">اعمال</button>
                    </div>

                    </div>
                </div>
            </div>}
        </div>
        <div className='flex flex-wrap items-center pr-2 pb-4'>
            <div onClick={()=> toggeler(true)} className='md:hidden text-xs cursor-pointer flex size-[3em] justify-center items-center rounded-full p-2 bg-green-500'>
                <TbFilterDollar size="3em" color='white'/>
            
            </div>
            <hr className='h-[2em] w-[2px] bg-slate-300 mx-1 rounded-full md:hidden'></hr>
            {["مرتبط ترین","پرطرفدار","ارزان ترین" , "گران ترین"].map((value ,idx)=>
            <div key={idx} className="px-3 tracking-tighter py-2 m-1 flex justify-center items-center bg-slate-50 rounded-2xl text-sm select-none cursor-pointer">{value}</div>
            )}
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5'>
            {Array(10).fill("").map((_ , idx)=><ProductCard availble={idx % 2 === 0 ? true : false } key={idx}/>)}
        </div>
    </div>
    </div>
  )
}

export default ShopComponent