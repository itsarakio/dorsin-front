import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { PiMaskHappyDuotone } from "react-icons/pi";
import { BiAtom } from "react-icons/bi";
import { IoIosCloudDone } from "react-icons/io";
import Logo from '../assets/react.svg'
import Toman from '../assets/toman';
import axios from 'axios';
import { publicRequest, userRequest } from '../requestMethods';
import { IoExitOutline } from "react-icons/io5";
import { useDispatch } from 'react-redux';
import { logout } from '../redux/userRedux';
import { toast } from 'material-react-toastify';
import { alertConfig } from '../alerter';
import NothingFound from './NothingFound';
function Profile() {
  const [orders, setOrders] = useState([]);  
  const [loading, setLoading] = useState(true); // 1. Initialize loading state  
  const user = useSelector(state => state.user.currentUser);  
  const [filter, setFilter] = useState("paied");  
  const phoneNumberString = user.phone;  
  const dispatch = useDispatch();  
  const JariRef = useRef(0);  
  const FinishedRef = useRef(0);  

  const convertToPersian = (numberString) => {  
    return numberString.replace(/[0-9]/g, digit => '۰۱۲۳۴۵۶۷۸۹'[digit]);  
  };  
  const finalPhone = convertToPersian(phoneNumberString);  
  
  const LogginOut = () => {  
    dispatch(logout());  
  };  

  useEffect(() => {  
    const getOrders = async () => {  
      setLoading(true); // 2. Set loading to true before the request  
      try {  
        const res = await userRequest.get("/orders/find/" + user._id);  
        JariRef.current = res.data.filter((product) => product.status === 'paied').length;  
        FinishedRef.current = res.data.filter((product) => product.status === 'finished').length;  
        setOrders(res.data);  
      } catch (err) {  
        console.log(err);  
        toast.error("مشکلی پیش آمده!", alertConfig);  
      } finally {  
        setLoading(false); // 3. Set loading to false after the request completes  
      }  
    };  
    getOrders();  
  }, [user._id]);  

  const handleFilterChange = (newFilter) => {  
    setFilter(newFilter);  
  };  

  const filteredOrders = orders.filter((order) => order.status === filter);  
  if (loading) return(
    <NothingFound status="loading"/>
  )
  return (
    <div className='container m-auto p-4'>
      <div className='flex flex-col sm:flex-row space-x-3 space-y-8 sm:space-y-0 overflow-x-hidden'>
        <div className='flex-1 flex flex-col space-y-8 sm:space-y-18'>
          <div className="text-lg sm:text-xl flex justify-around">
          <div className='flex group justify-center items-center relative '>
              <div className='absolute top-[72%] right-0 hidden group-hover:block bg-gray-50 rounded border border-gray-100 px-3 py-1 text-nowrap text-xs sm:text-sm'>خروج حساب کاربری</div>
              <div onClick={LogginOut} className='cursor-pointer'>
               <IoExitOutline size="1.5em" className='text-red-600' />
              </div>
            </div>

            <div className='space-x-4 flex'>
              <div className='flex items-center justify-center'>
                <PiMaskHappyDuotone size="1.8em" />
              </div>
              <div>
                <div className='text-black'>{user.username}</div>
                <div className='text-gray-800 text-base sm:text-lg'>{finalPhone}</div>
              </div>
            </div>
            
          </div>
          <div className='flex divide-x-2 divide-blue-200 border-2 border-gray-200 rounded-lg p-1'>
            <div className="flex-1 flex flex-col xl:flex-row space-x-2 p-2">
              <div className='flex justify-center items-center text-button-default'>
                <BiAtom size="2em" />
              </div>
              <div className=''>
                <div className='text-lg font-bold flex justify-center xl:justify-start'>{JariRef.current.toLocaleString("per")} سفارش</div>
                <div className='text-gray-500 flex justify-center xl:justify-start'>جاری</div>
              </div>
            </div>
            <div className="flex-1 flex flex-col xl:flex-row space-x-2 p-2">
              <div className='flex justify-center items-center'>
                <IoIosCloudDone color='49e165' size="2em" />
              </div>
              <div className=''>
                <div className='text-lg font-bold flex justify-center xl:justify-start'>{FinishedRef.current.toLocaleString("per")} سفارش</div>
                <div className=' text-gray-500 flex justify-center xl:justify-start'>به پست ارسال شد</div>
              </div>
            </div>
          </div>
        </div>
        <div className='flex-2 space-y-3 overflow-x-auto'>
          <div className='flex flex-wrap space-x-2'>
            <div
              onClick={() => handleFilterChange("paied")}
              className={`mt-1 sm:mt-0 px-4 py-1 rounded-2xl sm:text-lg cursor-pointer ${filter === "paied" ? 'bg-secondary-500 text-white' : 'bg-gray-200 text-black'}`}
            >
              جاری
            </div>
            <div
              onClick={() => handleFilterChange("finished")}
              className={`mt-1 sm:mt-0 px-4 py-1 rounded-2xl sm:text-lg cursor-pointer ${filter === "finished" ? 'bg-secondary-500 text-white' : 'bg-gray-200 text-black'}`}
            >
             تحویل داده شده
            </div>
            <div
              onClick={() => handleFilterChange("failed")}
              className={`mt-1 sm:mt-0 px-4 py-1 rounded-2xl sm:text-lg cursor-pointer ${filter === "failed" ? 'bg-secondary-500 text-white' : 'bg-gray-200 text-black'}`}
            >
              ناموفق
            </div>
          </div>
          <hr className=' text-gray-300'></hr>

          {filteredOrders?.map((order, idx) => <div key={idx} className='border-2 border-gray-200 rounded p-2 divide-y-2 divide-gray-200 '>
            <div className="flex justify-between py-3">
              <div>
                <h3
                  className={`font-bold sm:text-lg ${order.status === "pending"
                    ? "text-yellow-400"
                    : order.status === "paied"
                      ? "text-orange-400"
                      : order.status === "finished"
                        ? "text-green-400"
                        : order.status === "failed"
                          ? "text-red-400"
                          : ""
                    }`}
                >
                  {order.status === "pending"
                    ? "در حال پرداخت" // "In process of payment"  
                    : order.status === "paied"
                      ? "در حال انجام" // "In process"  
                      : order.status === "finished"
                        ? "تحویل پست شده" // "Delivered"  
                        : order.status === "failed"
                          ? "ناموفق" // "Failed"  
                          : ""}
                </h3>
              </div>
              <div>
                <h3 className='text-sm flex items-center'>مبلغ <div className='mx-1'>{(order.amount / 10).toLocaleString("per")}</div> <Toman size="1em" color="#000000" /> </h3>
              </div>
            </div>

            <div className={`flex space-x-2 py-4 px-1 ${order.products.length >= 8 && "flex-wrap space-y-1"}`}>
              {order.products.map((product, idx) => (
                <div key={idx} className="size-12 sm:h-16 sm:w-16 overflow-hidden rounded-lg">
                  <img
                    src={product.thumbnail}
                    className='w-full h-full object-cover'
                    alt="img"
                  />
                </div>
              ))}
            </div>
            <div className="text-xs sm:text-base py-3">
              شماره سفارش : {order.order_id}
            </div>
          </div>)}
          
          {filteredOrders.length === 0 && <NothingFound  status="trans"/> }
        </div>
      </div>
    </div>

  )
}

export default Profile