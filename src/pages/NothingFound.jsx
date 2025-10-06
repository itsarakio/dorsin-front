import React from 'react';  
import transEmpty from '../assets/6024630.webp';  
import productEmpty from '../assets/noproduct.webp';  
import cartEmpty from '../assets/empty-cart.png'
import gif404 from '../assets/mygif.gif'
import loading from '../assets/loading.gif'
import { Link } from 'react-router-dom';
function NothingFound({ status }) {  
    let mainMessage = "";  
    let imageSrc = '';  
    let altText = '';  

    if (status === "trans") {  
        mainMessage = "تراکنشی در این مورد وجود ندارد";  
        imageSrc = transEmpty;  
        altText = 'empty-transaction';  
    } else if (status === "product") {  
        mainMessage = "موردی یافت نشد";  
        imageSrc = productEmpty;  
        altText = 'empty-product';  
    }  else if (status === 'cart'){
        mainMessage = "سبد خرید شما خالی است",
        imageSrc = cartEmpty;
        altText = "empty-cart";
    } else if (status === '404'){
        mainMessage = "صفحه مورد نظر یافت نشد",
        imageSrc = gif404;
        altText = "404error";
    } else if (status === 'loading'){
        mainMessage = "در حال بارگیری ...",
        imageSrc = loading,
        altText = "loading"
    }

    return (  
        <section className="">  
            <div className="py-2 px-4 mx-auto max-w-screen-xl lg:py-4 lg:px-3">  
                <div className="mx-auto max-w-screen-sm text-center">  
                    <div className='flex justify-center'>  
                        <img className={` object-contain ${status === "404" ? "h-[200px] sm:h-[250px]" : "h-[120px] sm:h-[150px]"}`} alt={altText} src={imageSrc} />  
                    </div>  
                    <p className="mb-4 text-xl tracking-tight font-bold text-gray-500 md:text-2xl">{mainMessage}</p> 
                    {status === "404" && <Link to={"/"}>
                        <button className='cursor-pointer px-2 py-3 rounded-lg bg-blue-500 text-white text-lg sm:text-xl'>بازگشت به صفحه اصلی</button> 
                    </Link>}
                </div>  
            </div>  
        </section>  
    );  
}  

export default NothingFound;  