import React, { useState } from 'react'
import logo from '../assets/mainlogo.png'
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/apiCalls';
import { Link } from 'react-router-dom';
function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { isFetching, error } = useSelector((state) => state.user);
  const handleClick = (e) => {
    e.preventDefault();
    login(dispatch, { phone, password });
  };
  
  return (
    <div>
      <section className="bg-gray-50">  
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">  
      
        <Link to="/" className="flex items-center mb-6 text-2xl font-semibold text-gray-900">  
          <img  
            className="w-18 h-18 mr-2"  
            src={logo} 
            alt="logo"  
          />  
          دورسین اسکین  
        </Link>  
        <div className="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0">  
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">  
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">  
              ورود به حساب کاربری
            </h1>  
            <form className="space-y-4 md:space-y-6">  
              <div>  
                <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900">  
                   شماره تلفن همراه 
                </label>  
                <input 
                  onChange={(e)=>setPhone(e.target.value)}
                  dir='ltr'
                  type="number"  
                  name="phone"  
                  id="phone"  
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"  
                  placeholder="0912***1111"  
                  required  
                />  
              </div>  
              <div>  
                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">  
                  رمز عبور  
                </label>  
                <input  
                  onChange={(e)=>setPassword(e.target.value)}
                  type="password"  
                  name="password"  
                  id="password"  
                  placeholder="••••••••"  
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"  
                  required  
                />  
              </div>  
              
              <button  
                type="submit"  
                className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"  
                disabled={isFetching}
                onClick={handleClick}
              >  
                ورود
              </button>  
              {error && <div className='text-red-600'>شماره تلفن و یا رمز عبور اشتباه است</div>}
              <p className="text-sm font-light text-gray-500">  
                حساب کاربری ندارید ؟ {' '}  
                <Link to="/register" className="font-medium text-primary-600 hover:underline">  
                  ثبت نام
                </Link>  
              </p>  
              <p className="text-sm font-light text-gray-500">  
                رمز عبور فراموش کردید ؟ {' '}  
                <Link to="/forgot-password" className="font-medium text-primary-600 hover:underline">  
                  فراموشی رمز عبور
                </Link>  
              </p>  
            </form>  
          </div>  
        </div>  
      </div>  
    </section>  

    </div>
  )
}

export default Login