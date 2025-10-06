import React, { useContext, useEffect, useState } from 'react';  
import Filters from './Filters';  
import ProductCard from '../components/Cards/ProductCard';  
import { TbFilter, TbFilterDollar } from "react-icons/tb";  
import { useLocation } from 'react-router-dom';  
import axios from 'axios';  
import { searchContext } from '../App';  
import NothingFound from './NothingFound';  
import { Helmet } from 'react-helmet-async';

function Shop() {  
  const [products, setProducts] = useState([]);   
  const [allPrds , setAllPrds] = useState([]);   
  const [filteredProducts, setFilteredProducts] = useState([]);  
  const [sizes, setSizes] = useState([]);  
  const [cats , setCats] = useState([]);  
  const [filters, setFilters] = useState({});  
  const [sort, setSort] = useState();  
  const loc = useLocation();  
  const [loading, setLoading] = useState(true); // Loading state  

  // Determine if we are showing all products or a specific category  
  const all = loc.pathname.split("/").length === 2 || loc.pathname.split("/")[2] === '';  
  const cat = !all ? loc.pathname.split("/")[2].toUpperCase() : null;  

  useEffect(() => {  
    const getAllProducts = async () => {  
      setLoading(true); // Start loading  
      try {  
        const res = await axios.get(`${import.meta.env.VITE_BACK_URL}/api/products`);  
        setAllPrds(res.data);  
      } catch (err) {  
        console.error("Error fetching all products:", err);  
      } finally {  
        setLoading(false); // End loading  
      }  
    };  
    getAllProducts();  
  }, []);  

  useEffect(() => {  
    const getCategoryProducts = async () => {  
      setLoading(true); // Start loading  
      try {  
        const res = await axios.get(cat ? `${import.meta.env.VITE_BACK_URL}/api/products?category=${cat}` : `${import.meta.env.VITE_BACK_URL}/api/products`);  
        setProducts(res.data);  
      } catch (err) {  
        console.error("Error fetching category products:", err);  
      } finally {  
        setLoading(false); // End loading  
      }  
    };  
    getCategoryProducts();  
  }, [cat]);  

  useEffect(() => {  
    setFilteredProducts(  
      products.filter((item) =>  
        Object.entries(filters).every(([key, value]) =>  
          item[key].some(prdt =>   
            prdt[0] === value[0] && prdt[1] === value[1]  
          )             
        )  
      )  
    );  
  }, [products, cat, filters]);  

  useEffect(() => {  
    if (sort === "new") {  
      setFilteredProducts((prev) =>  
        [...prev].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))  
      );  
    } else if (sort === "dsc") {  
      setFilteredProducts((prev) =>  
        [...prev].sort((a, b) => Math.min(...a.price) - Math.min(...b.price))  
      );  
    } else if (sort === "asc") {  
      setFilteredProducts((prev) =>  
        [...prev].sort((a, b) => Math.min(...b.price) - Math.min(...a.price))  
      );  
    }  
  }, [sort]);  

  useEffect(() => {  
    const allSizes = filteredProducts.flatMap(item => item.sizes);   
    const uniqueSizesSet = new Map();  
    allSizes.forEach(size => {  
      uniqueSizesSet.set(size[0], size);  
    });  
    const uniqueSizes = Array.from(uniqueSizesSet.values()).sort((a, b) => a[0] - b[0]);  
    setSizes(uniqueSizes);  
  }, [filteredProducts]);  

  useEffect (() => {  
    const allSecondCat = products.flatMap(item => item.categories[0]);  
    const uniqueCatsSet = new Set(allSecondCat);  
    const uniqueCats = Array.from(uniqueCatsSet);  
    setCats(uniqueCats);  
  }, [products]);  
  if (loading) return (
    <NothingFound status="loading"/>
  )
  return (
    <>
    <Helmet>
        <title>خرید مواد اولیه {decodeURIComponent(cat)}</title>
        <meta name="description" content={`محصولات مرتبط با ${decodeURIComponent(cat)}`} />
        <link rel="canonical" href={`/products/${cat}`} />
    </Helmet>
     <div className='container mx-auto'>  
      {/* <div className='flex flex-wrap'>{sizes.map(size => <div key={size}>{size}</div>)}</div>   */}
      <Filters filters={filters} setFilters={setFilters} sizes={sizes} cats={cats}/>  
      <div className='flex flex-wrap items-center pr-2 pb-4'>  
        <div className='md:hidden text-xs cursor-pointer flex justify-center items-center rounded-full p-2 bg-green-500' style={{ width: '3em', height: '3em' }}>  
          <TbFilterDollar size="3em" color='white' />  
        </div>  
        <hr className='h-[2em] w-[2px] bg-slate-300 mx-1 rounded-full md:hidden' />  
        <div onClick={()=>setSort("new")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center ${sort === 'new' ? "bg-blue-500 text-white": "bg-slate-50 text-black"}  rounded-2xl text-sm select-none cursor-pointer`}>جدیدترین</div>  
        <div onClick={()=>setSort("asc")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center ${sort === 'asc' ? "bg-blue-500 text-white": "bg-slate-50 text-black"} rounded-2xl text-sm select-none cursor-pointer`}>گران ترین</div>  
        <div onClick={()=>setSort("dsc")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center  ${sort === 'dsc' ? "bg-blue-500 text-white": "bg-slate-50 text-black"} rounded-2xl text-sm select-none cursor-pointer`}>ارزان ترین</div>  
      </div>  
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5'>  
        {cat ? filteredProducts.map((product, idx) => <ProductCard key={idx} product={product} />) : products.map((product, idx) => <ProductCard key={idx} product={product} />).slice(0 , 8)}  
        {(cat && filteredProducts.length === 0) && <NothingFound  status="product"/>}
        
      </div>  
    </div>  
    </>
   
  );  
}  

export default Shop;  