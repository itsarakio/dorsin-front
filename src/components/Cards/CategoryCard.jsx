import React, { useState } from 'react';  
import samp1 from '../../assets/paper-coffee-cup-png.25940b355e88d0113de6.png';  
import { IoArrowBack, IoArrowForward } from "react-icons/io5";  
import { useNavigate } from 'react-router-dom';  

function CategoryCard({ title, cat, name, color , imger }) {   
  const [loading, setLoading] = useState(true); // New loading state  
  const navigator = useNavigate();  

  return (  
    <div className='embla__slider__cat select-none mx-[5px] sm:mx-[7.5px] overflow-hidden rounded bg-slate-200 min-w-[130px] h-[150px] sm:h-[200px]'>  
      <div style={{ backgroundColor: color }} className={`duration-500 wrapper flex w-[100%] h-full`}>  
        <div dir='rtl' className='slide p-0 sm:p-2 w-full h-full flex flex-col sm:flex-row sm:justify-around'>  
          <div className='h-[50%] sm:h-auto w-full'>  
            {loading && <div className="flex justify-center items-center h-full rounded-lg animate-pulse bg-neutral-50 ml-3 text-neutral-100"><p>بارگیری..</p></div>} {/* Loading text */}  
            <img   
              className={`h-full p-2 sm:p-1 w-full object-contain transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}   
              src={imger}   
              alt="your category products is here"   
              onLoad={() => setLoading(false)} // Set loading to false when image loads  
              onError={() => { setLoading(false); /* Handle error appropriately */ }}  
            />  
          </div>  
          <div className='flex flex-col justify-around sm:justify-evenly h-full sm:h-auto w-full'>  
            <div className='text-center sm:text-right text-[14px] sm:text-[18px] md:text-[22px]'>{title}</div>  
            <button onClick={() => navigator(`/products/${name}`)} className='flex w-full justify-center items-center bg-slate-100 rounded-2xl'><IoArrowForward /></button>  
          </div>  
        </div>  
        
      </div>  
    </div>  
  );  
}  

export default CategoryCard;  