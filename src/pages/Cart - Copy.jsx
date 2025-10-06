import React, { useEffect, useState } from 'react'
import CartCard from '../components/Cards/CartCard'
import Toman from '../assets/toman'
import { useSelector } from 'react-redux';
import { IoMdClose } from "react-icons/io";
import { iran_states } from '../data';
import { city_datas } from '../data';
import { useForm } from "react-hook-form"

import axios from 'axios';
import { Link } from 'react-router-dom';
function Cart() {
    const cart = useSelector((state) => state.cart);
    const [state , setState] = useState("");
    const [cities , setCities] = useState([]);
    const [city , setCity] = useState("");
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
      } = useForm()
    const onSubmit = (data) => console.log(data)
    
    useEffect(() => {  
        const index = city_datas.findIndex(i => i[0] === state);  
        
        if (state) {  
            // Update cities based on the selected state  
            const newCities = city_datas[index][1].map(city => city.name);  
            setCities(newCities);  
            setCity(""); // Reset city on state change  
        } else {  
            setCities([]);  
            setCity(""); // Ensure city is cleared if no state is selected  
        }  
    }, [state]);    
    
    return (
        <div>

            <div className='fixed left-0 top-0 w-screen text-white h-screen z-[100] bg-[rgb(0,0,0)]/50'>
                <div className='sm:m-10 sm:rounded-2xl bg-white'>
                    <div className='flex justify-start items-center px-4 pt-1' >
                        <IoMdClose color='red' size="2em"/>
                        <div className='text-red-400'>{state} {city}</div>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className='text-black text-sm sm:text-base grid grid-cols-1 sm:grid-cols-2 p-4 gap-4 h-screen sm:h-auto'>
                        <select id='states' onChange={(e)=> setState(e.target.value)} className='bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-1.5 focus:ring-blue-500 focus:border-blue-500' >
                            <option defaultValue value="">استان خود را انتخاب کنید...</option>
                            
                            {iran_states.map((state)=><option key={state.id} value={state.name}>{state.name}</option> )}
                        </select>

                        <select value={city} onChange={(e)=> setCity(e.target.value)} id='cities' className='bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-1.5 focus:ring-blue-500 focus:border-blue-500' >
                            <option defaultValue value="">شهر خود را انتخاب کنید...</option>
                            {cities?.map((city , idx)=> <option key={idx} value={city}>{city}</option>)}
                        </select>
                            
                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='phone'>شماره موبایل : </label>
                            <input {...register("example" , {required: true})} className='rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer' id='phone' type='number'/>
                        </div>

                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='name'>نام گیرنده : </label>
                            <input className='rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer' id='name' />
                        </div>
                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='postalCode'>کد پستی : </label>
                            <input className='rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer' id='postalCode' />
                        </div>

                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='addressName'>عنوان آدرس : </label>
                            <input className='rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer' id='addressName' />
                        </div>

                        <div className='flex flex-col space-y-1 sm:col-span-2'>
                            <label htmlFor='address'>آدرس کامل : </label>
                            <textarea className='h-[100px] sm:h-[200px] resize-none rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer' id='address' />
                        </div>
                        <div className='flex justify-start items-center'>
                            <input id="default-checkbox" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2" />
                            <label for="default-checkbox" class="ms-2 text-sm font-medium text-black"><Link className='text-indigo-400 hover:text-indigo-600 hover:underline' to="/">قوانین و مقررات</Link> را می پذریم.</label>
                        </div>
                        <input className="sm:col-span-2 bg-amber-300 flex justify-center items-center text-black mb-10 rounded-md sm:rounded-xl text-base p-2 sm:w-[240px]" type='submit' value="درگاه پرداخت" />
                    </form>
                </div>
            </div>
            <div className="container mx-auto">
                <h2 className='text-lg lg:text-2xl font-bold text-right p-4'>سبد خرید شما</h2>
                <hr className="h-px bg-gray-200 border-0"></hr>

                <div className="">
                    <div className="flex w-full font-bold text-sm lg:text-base 2xl:text-lg pr-2">
                        <div className='flex-1'>محصولات</div>
                        <div className='flex flex-1'>
                            <div className='hidden sm:block flex-1'>قیمت واحد</div>
                            <div className='flex-1'>تعداد</div>
                            <div className='flex-1'>قیمت نهایی</div>
                        </div>
                    </div>
                    {/* <CartCard />
                    <CartCard />
                    <CartCard />
                    <CartCard /> */}
                    {cart.products.map((product , idx)=>
                    <CartCard product={product} key={idx}/>
                    )}
                </div>
                <hr className='border-red-600 border-t-2'></hr>
                <div className='flex flex-col sm:flex-row justify-between items-center pb-4'>
                    
                    <div className="p-2 sm:p-4 w-full flex justify-between sm:justify-normal">
                        <div className="">
                            <h3 className='text-bold text-lg sm:text-2xl'>جمع سبد خرید</h3>
                            <h5 className='text-base sm:text-lg text-gray-600'>{cart.quantity} تعداد آیتم ها</h5>
                        </div>
                        <div className='flex items-center sm:p-4'>
                            <div className='font-extrabold text-lg sm:text-3xl'>{cart.total}</div> <Toman size="1em" color="rgb(0 0 0)" />
                        </div>
                    </div>
                    <button className='px-3 rounded-2xl h-12 py-1 flex items-center justify-center bg-blue-200 w-[80%] sm:w-[20%] text-sm sm:text-base'>ادامه خرید</button>
                </div>
            </div>
        </div>
    )
}

export default Cart