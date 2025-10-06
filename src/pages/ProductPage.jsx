import React, { useState, useEffect } from 'react';
import productImage from '../assets/blog/blog-grid-3.webp';
import { LuPlus } from "react-icons/lu";
import { LuMinus } from "react-icons/lu";
import useEmblaCarousel from 'embla-carousel-react'
import './cssHelper.css'
import { DotButton, useDotButton } from './EmblaCarouselDotButton'
import { useDispatch, useSelector } from 'react-redux';
import { publicRequest } from '../requestMethods';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { addProduct } from '../redux/cartRedux';
import Toman from '../assets/toman';
import { toast } from 'material-react-toastify';
import { alertConfig } from '../alerter';
import NothingFound from './NothingFound';
import { Helmet } from 'react-helmet-async';
function cleanForSEO(text) {
  return text
    .toLowerCase()                         // convert to lowercase (for consistency)
    .replace(/[()،,؛;:"'!?[\]{}<>]/g, '')  // remove punctuation/extra symbols
    .replace(/\s+/g, ' ')                  // normalize spaces
    .trim();                               // remove leading/trailing spaces
}

function ProductPage() {
  const cart = useSelector((state) => state.cart);
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  const [product, setProduct] = useState({});
  const [quantity, setquantity] = useState(1);
 
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error , setError] = useState(false);
  
  useEffect(() => {  
    setLoading(true);  
    const getProduct = async () => {  
      try {  
        const res = await publicRequest.get("/products/find/" + id);  
        setProduct(res.data);  
      } catch (err) {  
        // Log full error information; check if it's an API error  
        console.error("Error fetching product:", err);  
        toast.error("خطا در دریافت محصول!", alertConfig);  
        setError(true);  
        // Ensure error message is specific  
      } finally {  
        setLoading(false);  
      }  
    };  
    getProduct();  
  }, [id]);  
  
  const navigator = useNavigate();

  const [avaible , setAvaible] = useState(0);
  const [pridx , setPridx] = useState(0);
  const [price , setPrice] = useState(0);
  const [sizeC , setSizeC] = useState("");
  const [emblaRef, emblaApi] = useEmblaCarousel({})
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)
  useEffect(()=>{
    if (!loading){
      setSizeC(product.sizes[0]);
      setPrice(product.price[0]);
      setAvaible(product.available[0]);
    }
  } , [loading])
  const handleClick = () => {
    const prt = cart.products.find(prd => (prd.sizes[0] === sizeC[0] && prd.sizes[1] === sizeC[1] ) && prd.title === product.title)
    if (prt) {
      return toast.warning(<div> محصول در سبد خرید موجود است! <Link className='text-slate-200 font-bold' to="/cart">سبد خرید</Link></div>, alertConfig);
    }
    toast.success("به سبد خرید اضافه شد !", alertConfig)
    dispatch(
      addProduct({ ...product, quantity, sizes : sizeC , price: product.price[pridx] , avaible: avaible})
    );
  };


  if (loading){
    return (<NothingFound status="loading"/>)
  }
  if (error){
    return (<div className='flex items-center justify-center w-full h-full'>محصول مورد نظر یافت نشد</div>)
  }

  const ogImage = product.img && product.img.length > 0 ? product.img[0] : '/mainlogo.png';

  return (
    <>
    <Helmet>
        <title>{cleanForSEO(product.title)} دورسین اسکین</title>
        <meta name="description" content={product.desc} />
        <meta name="keywords" content={product.keyword_key} />
        <link rel="canonical" href={`/product/${product._id}`} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.title} دورسین اسکین`} />
        <meta property="og:description" content={product.desc} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={`http://dorsinskin.ir/product/${product._id}`} />
        

         
      </Helmet>
    <div className='container flex-col sm:flex-row flex mx-auto pt-4 space-y-4 sm:space-y-0'>
      <div className="flex-1 sm:pl-4 items-center sm:items-start flex flex-col space-y-4">
        <div className='text-gray-500 cursor-default sm:text-base text-sm 2xl:text-lg p-2 sm:p-0'>{product.categories.join(" > ")}</div>
        <div dir='ltr' ref={emblaRef} className='w-full overflow-hidden' >
          <div className="flex">
            {product.img.map((url ,idx)=><div key={idx} className='min-w-0 mytslider h-[420px] sm:h-[450px]'>
              <img src={url} alt={product.title} className="w-full h-full object-contain" />
            </div>)}
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr] justify-between">
          <div className="flex flex-wrap justify-end items-center">
            {scrollSnaps.map((_, index) => (
              <DotButton
                key={index}
                onClick={() => onDotButtonClick(index)}
                className={'embla__dot__ss'.concat(
                  index === selectedIndex ? ' embla__dot__ss--selected' : ''
                )}
              />
            ))}
          </div>
        </div>

      </div>

      <div className="flex-1 flex flex-col justify-around">
        <h1 className='cursor-default items-center sm:items-start text-base md:text-xl font-bold p-3'>
          {product.title}
        </h1>
        {avaible !== 0 && <div className='flex flex-wrap items-center p-3'>
          <h3 className='text-lg sm:text-2xl font-bold'>{price.toLocaleString("per")}</h3> <Toman size="1.35em" color="rgb(0 0 0)" />
        </div>}
        <div className='whitespace-pre-wrap truncate overflow-y-auto h-[220px] sm:h-[250px] bg-slate-50 rounded-sm text-sm text-gray-600 p-3'> {/* Use 'whitespace-pre-line' for line breaks */}
          {product.desc}
        </div>
        <div>
          <h4 className='text-gray-800 px-3 pt-3'>اندازه محصول : </h4>
          {/* a.toLocalString("ar")      */}
          <div className="flex flex-wrap space-y-2 space-x-2 p-3">
            {product.sizes.map((size, idx) => <div onClick={()=>{setSizeC(size);setPrice(product.price[idx]);setPridx(idx);setAvaible(product.available[idx]);setquantity(1)}} className={` ${((sizeC[0] === size[0]) && (size[1] === sizeC[1])) ? "bg-secondary-100" : "bg-secondary-50" }  ${((sizeC[0] === size[0]) && (size[1] === sizeC[1])) ? "hover:bg-secondary-200" : "hover:bg-secondary-100" } rounded-2xl border px-2 py-1 whitespace-nowrap flex items-center justify-center cursor-pointer`} key={idx}>{`${size[0].toLocaleString("per")} ${size[1]}`}</div>)}
          </div>
        </div>
        {((quantity >= avaible) && (avaible != 0)) && <div className='p-4 text-orange-600 text-lg sm:text-xl'>تنها {avaible.toLocaleString("per")} تعداد در انبار موجود است</div>}
        {avaible !== 0 ? <div className='flex justify-between p-3'>
          <div className="flex text-lg">
            <div onClick={() => {setquantity(quantity => quantity >= 2 ? quantity -= 1 : quantity);setPrice(quantity > 1 ? (quantity - 1) * product.price[pridx] : product.price[pridx])}} className='px-2 flex justify-center items-center rounded-lg flex-1 cursor-pointer border-2'><LuMinus /></div>
            <div className='px-2 flex justify-center items-center rounded-lg flex-1 cursor-pointer'>{quantity}</div>
            <div onClick={() => {setquantity(quantity =>(quantity < avaible)? quantity += 1 : quantity);setPrice((quantity < avaible) ? ((quantity + 1) * product.price[pridx]) : price )}} className='px-2 flex justify-center items-center rounded-lg flex-1 cursor-pointer border-2'><LuPlus /></div>
          </div>
          <div className='flex space-x-1 text-sm lg:text-base'>
            <button onClick={handleClick} className="py-2 px-3 rounded-lg bg-primary-100 hover:bg-primary-200 transition duration-75 cursor-pointer">اضافه به سبد خرید</button>
           <button onClick={()=> {
            handleClick();
            navigator("/cart");
            
           }} className="py-2 px-3 rounded-lg bg-orange-300 hover:bg-orange-400 transition duration-75 cursor-pointer">ادامه خرید {">"}</button>
          </div>
        </div> : <div className='text-lg sm:text-2xl text-gray-400 font-bold p-4'>ناموجود</div> }
      </div>
    </div>
    </>
  )
}

export default ProductPage;