import React, { useState, useEffect, useContext } from 'react';
import logo from '../assets/mainlogo.png';
import { FiSearch } from "react-icons/fi";
import { LuShoppingCart } from "react-icons/lu";
import { HiOutlineUser } from "react-icons/hi";
import { CiStreamOn } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MdArrowDropDown } from "react-icons/md";
import { RiMenu2Fill } from "react-icons/ri";
import { IoArrowForward } from "react-icons/io5";
import { useToggle } from '../hooks/useToggle';
import { CiSearch } from "react-icons/ci";

import axios from 'axios';
import { searchContext } from '../App';
import { useSelector } from 'react-redux';
import NothingFound from '../pages/NothingFound';

// 🔍 Normalize function added
const normalize = (str) =>
  str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '') // remove punctuation
    .replace(/\s+/g, ' ')             // clean extra spaces
    .trim();

function Navbar() {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            handleSubmit();
        }
    };

    const quantity = useSelector(state => state.cart.quantity);
    const user = useSelector(state => state.user.currentUser);
    const [show, toggeler] = useToggle(false);
    const [showS, toggelerS] = useToggle(false);
    const navigator = useNavigate();
    const [loc, setLoc] = useState(null);
    const location = useLocation();
    const { searchs, setSearchs } = useContext(searchContext);

    useEffect(() => setLoc(location.pathname), [location]);

    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    // ✅ Search logic updated
    const searchWords = normalize(searchTerm).split(' ');
    const filteredProducts = products.filter(product => {
        const title = normalize(product.title);
        return searchWords.every(word => title.includes(word));
    });

    useEffect(() => {
        if (toggelerS || showS) {
            const getProducts = async () => {
                try {
                    const res = await axios.get(`${import.meta.env.VITE_BACK_URL}/api/products`);
                    setProducts(res.data);
                } catch (err) {
                    console.error("Error fetching products:", err);
                }
            };
            getProducts();
        }
    }, []);

    return (
        <div className="">
            <div className='flex justify-between h-[52px] bg-primary-100 sm:bg-primary-200 px-2'>
                {/* Mobile Menu */}
                <div onClick={() => toggeler()} className='flex items-center justify-start md:hidden'>
                    <RiMenu2Fill size="1.35em" />
                    {show &&
                        <div className="fixed left-0 top-0 w-screen text-white h-screen z-[100] bg-slate-900">
                            <div className="flex items-center justify-start p-4">
                                <IoMdClose size="2em" />
                            </div>
                            <ul className='flex space-y-2 m-auto flex-col justify-center items-center'>
                                <li onClick={() => navigator("/")} className={`flex justify-center items-center w-full hover:bg-blue-100 hover:text-black p-3 ${loc === "/" ? "text-ai-positive" : ""}`}>صفحه اصلی</li>
                                <li onClick={() => navigator("/products")} className={`flex justify-center items-center w-full hover:text-black hover:bg-blue-100 p-3 ${loc === "/products" ? "text-ai-positive" : ""}`}>فروشگاه</li>
                                <li onClick={() => navigator("/contact")} className={`flex justify-center items-center w-full hover:text-black hover:bg-blue-100 p-3 ${loc === "/contact" ? "text-ai-positive" : ""}`}>ارتباط با ما</li>
                                <li onClick={() => navigator("/customers")} className={`flex justify-center items-center w-full hover:text-black hover:bg-blue-100 p-3 ${loc === "/customers" ? "text-ai-positive" : ""}`}>باشگاه مشتریان</li>
                            </ul>
                        </div>
                    }
                </div>

                {/* Logo Part */}
                <div className='hidden md:flex md:w-full md:items-center md:flex-1 text-lg font-semibold text-primary-900'>
                    <img className='ml-2 h-full' src={logo} alt='plast online' />
                    <Link to="/">دورسین اسکین</Link>
                </div>
                {/* Search Part */}
                <div className='hidden px-4 md:flex md:items-center md:w-full md:flex-[2]'>
                    <div className='w-full group relative bg-primary-50 divide-y-2 rounded-t rounded-b '>
                        <div className="hidden z-[999] group-focus-within:block fixed w-screen h-screen left-0 top-[52px] opacity-50 bg-black"></div>
                        <div onClick={() => { navigator("/products") }} className="flex relative z-[90] group w-full overflow-hidden rounded-t rounded-b group-focus-within:rounded-b-none ">
                            <input
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        setSearchs(searchTerm);
                                    }
                                }}
                                onChange={(e) => { setSearchTerm(e.target.value); }}
                                type='text'
                                className='p-2 box-border w-full outline-none text-primary-900'
                                placeholder='جستجو در دورسین اسکین'
                            />
                            <div onClick={() => { setSearchs(searchTerm); }} className='flex hover:bg-secondary-200 justify-center items-center bg-primary-100 py-2 px-3 cursor-pointer'>
                                <FiSearch size="1.35em" />
                            </div>

                        </div>

                        <div className='hidden z-[1000] group-focus-within:block grow w-full overflow-y-auto bg-white absolute lowercase pb-2 rounded-b shadow-md'>
                            {filteredProducts.length === 0 ? (
                                <NothingFound status="product" />
                            ) : (
                                filteredProducts.map((product, idx) => (
                                    <Link key={idx} to={`/product/${product._id}`}>
                                        <div className='flex hover:bg-gray-200 cursor-pointer justify-between p-2'>
                                            <div className='flex items-center justify-center'>{product.title}</div>
                                            <div className='flex items-center justify-center'><CiSearch size="1.4em" /></div>
                                        </div>
                                    </Link>
                                )).splice(0, 8)
                            )}
                            {filteredProducts.length > 8 && (
                                <div className='flex justify-start p-2'>
                                    <div className='flex items-center justify-center'> و ...</div>
                                </div>
                            )}
                        </div>


                    </div>
                </div>
                {/* Option Part */}
                <div className='flex items-center md:w-full md:flex-1 justify-end space-x-2 text-primrary-900 '>
                    {user ? <div onClick={() => navigator('/profile')} className='cursor-pointer flex justify-center items-center p-4 hover:bg-secondary-600 hover:text-primary-50 transition duration-75'>
                        <HiOutlineUser size="1.35em" />
                    </div> : <Link to="/register" className="flex items-center justify-center py-2 px-3 hover:bg-secondary-600 bg-primary-50 text-primary-900 hover:text-primary-50 transition duration-75 rounded cursor-pointer">ورود | ثبت نام</Link>}
                    <div onClick={() => navigator("/cart")} className='flex p-2 cursor-pointer relative hover:text-primary-50 transition duration-75'>
                        <LuShoppingCart size="1.35em" />
                        {quantity !== 0 && <div className='text-xs sm:text-sm absolute bottom-[-6px] right-[-5px] rounded-full flex items-center justify-center bg-slate-100 text-black py-1 px-2'>{quantity}</div>}
                    </div>


                </div>
            </div>
            {/* Mobile Search */}
            <div className='block md:hidden'>
                <div className='p-2 bg-primary-100'>
                    <div onClick={() => { toggelerS(true); navigator("/products") }} className='flex bg-slate-200 text-gray-500 justify-between items-center p-3 rounded-3xl'>
                        جستجو در  دورسین اسکین
                        <FiSearch size="1.35em" />
                    </div>
                    {showS &&
                        <div className='fixed left-0 top-0 w-screen h-screen z-[1000] bg-primary-100 p-2'>
                            <div className='flex bg-slate-200 text-gray-400 justify-between items-center p-2 rounded-3xl'>
                                <div onClick={() => toggelerS(false)} className="flex hover:bg-slate-50 transition duration-75 justify-center items-center p-2 rounded-full ">
                                    <IoArrowForward size="1.35em" />
                                </div>
                                <input onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        setSearchs(searchTerm);
                                        toggelerS(false)
                                    }
                                }} onChange={(e) => { setSearchTerm(e.target.value) }} type='text' className='px-2 py-1 bg-slate-200 text-black box-border w-full outline-none text-lg' placeholder='جستجو در  دورسین اسکین' value={searchTerm ? searchTerm : ""} />
                                <div onClick={() => { setSearchs(searchTerm); toggelerS(false) }} className='flex justify-center items-center hover:bg-slate-50 transition duration-75 p-2 rounded-full'>
                                    <FiSearch size="1.35em" />
                                </div>
                            </div>

                            {filteredProducts.length === 0 ? <NothingFound status="product" /> : filteredProducts.map((product, idx) => <Link onClick={()=>toggelerS(false)} key={idx} to={`/product/${product._id}`}><div className='flex hover:bg-gray-200 transition duration-75 cursor-pointer justify-between p-4'>
                                <div className='flex items-center justify-center'>{product.title}</div>
                                <div className='flex items-center justify-center'><CiSearch size="1.4em" /></div>
                            </div>
                            </Link>
                            ).splice(0, 8)}
                            {filteredProducts.length > 8 && <div className='flex justify-start p-4'>
                                <div className='flex items-center justify-center'> و ...</div>
                            </div>}
                        </div>
                    }
                </div>
            </div>
            <ul className='hidden md:flex bg-secondary-500 text-white select-none'>
                <li onClick={() => navigator("/")} className={`p-2 ${loc === "/" ? "bg-secondary-600" : ""} cursor-pointer px-2`}>صفحه اصلی</li>
                <li onClick={() => navigator("/products")} className={`p-2 ${loc === "/products" ? "bg-secondary-600" : ""} cursor-pointer px-2`}>فروشگاه</li>
                <li onClick={() => navigator("/contact")} className={`p-2 ${loc === "/contact" ? "bg-secondary-600" : ""} cursor-pointer px-2`}>ارتباط با ما</li>
                <li onClick={() => navigator("/customers")} className={`p-2 ${loc === "/customers" ? "bg-secondary-600" : ""} cursor-pointer px-2`}>باشگاه مشتریان</li>
            </ul>
        </div>
    )
}

export default Navbar




