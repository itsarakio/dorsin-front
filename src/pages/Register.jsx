import React from 'react';  
import { useForm } from 'react-hook-form';  
import { useDispatch, useSelector } from 'react-redux';
import { registers } from '../redux/apiCalls';
import logo from '../assets/mainlogo.png';  
import { Link } from 'react-router-dom';

function Register() {  
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm();  
  const { isFetching, error } = useSelector((state) => state.user);

  const onSubmit = (data) => { 
    console.log( {...data , username : data.phone}) 
    registers(dispatch, {...data , username : data.phone});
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
                ثبت نام  
              </h1>  
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">  
                {/* <div>  
                  <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900">  
                    نام کاربری (به انگلیسی)  
                  </label>  
                  <input   
                    {...register('username', { required: true })}  
                    id="username"  
                    className={`bg-gray-50 border ${errors.username ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5`}  
                    placeholder="username"  
                  />  
                  {errors.username && <p className="text-red-500 text-sm">این فیلد الزامی است</p>}  
                </div>    */}

                <div>  
                  <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900">  
                    شماره تلفن همراه   
                  </label>  
                  <input   
                    dir='ltr'  
                    type="tel"  
                    {...register('phone')} // Change the pattern as needed  
                    id="phone"  
                    className={`bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5`}  
                    placeholder="0912***1111"  
                  />  
                  {errors.phone && <p className="text-red-500 text-sm">این فیلد الزامی است و باید عددی باشد</p>}  
                </div>  

                <div>  
                  <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">  
                    رمز عبور  
                  </label>  
                  <input  
                    type="password"  
                    {...register('password', { required: true, minLength: 6 })} // Set a minimum length for the password  
                    id="password"  
                    placeholder="••••••••"  
                    className={`bg-gray-50 border ${errors.password ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5`}  
                  />  
                  {errors.password && <p className="text-red-500 text-sm">رمز عبور باید حداقل 6 کاراکتر باشد.</p>}  
                </div>  
              
                <button  
                  type="submit"  
                  className="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"  
                  disabled={isFetching}
                >  
                  ثبت نام  
                </button>  
                {error && <div>این شماره قبلا ثبت شده لطفا روی ورود کلیک کنید</div>}
                <p className="text-sm font-light text-gray-500">  
                  حساب کاربری دارید ؟ {' '}  
                  <Link to='/login' className="font-medium text-primary-600 hover:underline">  
                    ورود  
                  </Link>  
                </p>  
              </form>  
            </div>  
          </div>  
        </div>  
      </section>  
    </div>  
  );  
}  

export default Register;  