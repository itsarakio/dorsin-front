import React, { useState } from 'react';  
import samp from '../../assets/blog/blog1.webp';  
import Toman from '../../assets/toman';  
import { useNavigate } from 'react-router-dom';  

function ProductCard({ product }) {  
    const navigator = useNavigate();  
    const [isLoading, setIsLoading] = useState(true); // 1. Initialize loading state  

    let available = false;  
    for (let x = 0; x < product.available.length; x++) {  
        if (product.available[x] !== 0) {  
            available = true;  
            break; // Exit loop early if available  
        }  
    }  

    const special = false;  

    return (  
        <div onClick={() => navigator(`/product/${product._id}`)} className='relative cursor-pointer select-none overflow-hidden border-[1px] border-solid border-[#e3e2e7] hover:shadow-lg transition duration-75'>  
            {/* Placeholder for loading state */}  
            
            <div className='flex justify-center relative'>  
                 
                {isLoading && (  
                        <div className='flex justify-center items-center w-full h-[132px] md:h-[132px] bg-secondary-50'>  
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500"></div>  
                        </div>  
                    )} 
                <img  
                    src={product.img[0]}  
                    className={`w-full h-[118px] md:h-[132px] object-contain ${isLoading ? 'hidden' : 'block'}`}  
                    alt="product"  
                    onLoad={() => setIsLoading(false)} // 2. Image loaded, hide loading  
                />  
                <div className="flex flex-col space-y-1 absolute top-0 left-0 p-1">  
                    {product.sizes.map((size, idx) => (  
                        <div key={idx} className='px-2 py-1 flex items-center justify-center text-xs md:text-sm font-light rounded-2xl bg-indigo-300'>  
                            {size[0].toLocaleString("per")} {size[1].split(' ')[0][0]} {size[1].split(' ')[1] ? size[1].split(' ')[1][0] : ""}  
                        </div>  
                    ))}  
                </div>  
            </div>  
            <div className='w-full h-[4px]'></div>  

            <div className={`px-1 md:px-3 py-1 md:py-2 flex flex-col justify-start ${isLoading && "animate-pulse"}`}>  
                <h3 className='text-right font-light text-sm md:text-base 2xl:text-lg md:font-normal line-clamp-2 h-[40px] sm:h-[52px]'>{product.title}</h3>  
                <span className='flex justify-between my-2 md:mt-4 md:mb-2'>  
                    <div className='flex justify-center items-center'>  
                        <div className={`rounded-full size-[1em] ${available ? (special ? "bg-orange-400" : "bg-green-300") : "bg-gray-400"} ml-1`}></div>  
                        <div className={`block text-xs lg:text-sm xl:text-base 2xl:text-lg ${available ? (special ? "text-orange-400" : "text-green-500") : "text-gray-400"}`}>  
                            {available ? (special ? "محدود" : "موجود") : "ناموجود"}  
                        </div>  
                    </div>  
                    {available && (  
                        <div className='flex justify-center items-center text-base lg:text-xl xl:text-2xl'>  
                            از {Math.min(...product.price).toLocaleString("per")} <Toman color="#000000" size='1em' />  
                        </div>  
                    )}  
                </span>  
            </div>  
        </div>  
    );  
}  

export default ProductCard;  