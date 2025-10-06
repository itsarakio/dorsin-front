import React, { useContext, useEffect, useState } from 'react';
import Filters from './Filters';
import ProductCard from '../components/Cards/ProductCard';
import { TbFilter, TbFilterDollar } from "react-icons/tb";
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { searchContext } from '../App';
import NothingFound from './NothingFound';
import { Helmet } from 'react-helmet-async';
const normalize = (str) =>
  str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '') // remove punctuation
    .replace(/\s+/g, ' ')             // clean extra spaces
    .trim();
function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [searchProducts, setSearchProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("");
  const { searchs, setSearchs } = useContext(searchContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return () => {
      setSearchs("")
    };
  }, []);

  useEffect(() => {
    const searchWords = normalize(searchs).split(' ');
    const filteredProducts = products.filter(product => {
        const title = normalize(product.title);
        return searchWords.every(word => title.includes(word));
    });

    setSearchProducts(filteredProducts)
  }, [searchs])

  useEffect(() => {  
    const getProducts = async () => {  
      setLoading(true); // Start loading  
      try {  
        const res = await axios.get(  
          `${import.meta.env.VITE_BACK_URL}/api/products`  
        );  
        setProducts(res.data);  
      } catch (err) {  
        console.error("Error fetching products:", err);  
      } finally {  
        setLoading(false); // End loading  
      }  
    };  
    getProducts();  
  }, []);  

  useEffect(() => {
    setFilteredProducts(
      searchProducts.filter((item) =>
        Object.entries(filters).every(([key, value]) =>
          item[key].some(prdt =>
            prdt[0] === value[0] && prdt[1] === value[1]
          )
        )
      )
    );}, [searchProducts, filters]);

  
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
    // console.log(uniqueSizes);  
  }, [filteredProducts]);

  useEffect(() => {
    const allSecondCat = searchProducts.flatMap(item => item.categories[0]);
    const uniqueCatsSet = new Set(allSecondCat);
    const uniqueCats = Array.from(uniqueCatsSet);
    setCats(uniqueCats)
  }, [searchProducts])
  
  return (
    <>
    <Helmet>
        <title> تمامی محصولات مواد اولیه | فروشگاه آنلاین دورسین اسکین</title>
        <meta name="description" content="فروشگاه آنلاین دورسین اسکین | محصولات و مواد اولیه آرایشی بهداشتی گیاهی و دست ساز و باکیفیت" />
        <link rel="canonical" href={`/products`} />
    </Helmet>
    <div className='container mx-auto'>
      {/* <div className='flex flex-wrap'>{sizes.map(size => <div key={size}>{size}</div>)}</div>  */}
      {searchs && <div className='p-2 text-lg sm:text-2xl'>نتیجه جستجو برای "{searchs}"</div>}
      <Filters filters={filters} setFilters={setFilters} sizes={sizes} cats={cats} />
      {searchs && <div className='flex flex-wrap items-center pr-2 pb-4'>
        <div className='md:hidden text-xs cursor-pointer flex justify-center items-center rounded-full p-2 bg-green-500' style={{ width: '3em', height: '3em' }}>
          <TbFilterDollar size="3em" color='white' />
        </div>
        <hr className='h-[2em] w-[2px] bg-slate-300 mx-1 rounded-full md:hidden' />
        <div onClick={() => setSort("new")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center ${sort === 'new' ? "bg-blue-500 text-white" : "bg-slate-50 text-black"}  rounded-2xl text-sm select-none cursor-pointer`}>جدیدترین</div>
        <div onClick={() => setSort("asc")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center ${sort === 'asc' ? "bg-blue-500 text-white" : "bg-slate-50 text-black"} rounded-2xl text-sm select-none cursor-pointer`}>گران ترین</div>
        <div onClick={() => setSort("dsc")} className={`px-3 tracking-tighter py-2 m-1 flex justify-center items-center  ${sort === 'dsc' ? "bg-blue-500 text-white" : "bg-slate-50 text-black"} rounded-2xl text-sm select-none cursor-pointer`}>ارزان ترین</div>
      </div>}
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5'>
        {searchs ? filteredProducts.map((product, idx) => <ProductCard key={idx} product={product} />) : products.map((product, idx) => <ProductCard key={idx} product={product} />)}
      </div>
      {(searchs && filteredProducts.length === 0) && <NothingFound status="product"/>}
      {loading && <NothingFound status="loading"/>}
    </div>
    </>
    
  )
}

export default ProductList