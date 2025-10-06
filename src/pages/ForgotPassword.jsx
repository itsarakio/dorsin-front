import React, { useEffect, useState } from 'react';  
import { useForm } from 'react-hook-form';  
import logo from '../assets/mainlogo.png';  
import { publicRequest } from '../requestMethods';  
import { toast } from 'material-react-toastify';  
import { alertConfig } from '../alerter';  
import { Link, useNavigate } from 'react-router-dom';  

function ForgotPassword() {  
  const { register, handleSubmit, formState: { errors } } = useForm();  
  const navigate = useNavigate();  
  const [showOTPField, setShowOTPField] = useState(false);  
  const [phone, setPhone] = useState('');  
  const [timeLeft, setTimeLeft] = useState(120);  
  const [loading, setLoading] = useState(false); // Loading state  

  useEffect(() => {  
    let timerId;  
    if (showOTPField && timeLeft > 0) {  
      timerId = setInterval(() => setTimeLeft(prevTime => prevTime - 1), 1000);  
    }  
    return () => clearInterval(timerId);  
  }, [showOTPField, timeLeft]);  

  useEffect(() => {  
    if (timeLeft === 0) {  
      window.location.reload();  
    }  
  }, [timeLeft]);  

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');  
  const seconds = String(timeLeft % 60).padStart(2, '0');  

  // Handle phone number submission  
  const onSubmit = async (data) => {  
    setLoading(true); // Set loading to true  
    try {  
      const result = await publicRequest.post("/auth/forgot-password", { phone: data.phone });  
      if (result.data.data.isSuccess) {  
        setPhone(data.phone);  
        setShowOTPField(true);  
        toast.success("پیامک ارسال شد, لطفا آنرا وارد کنید", alertConfig);  
      } else {  
        toast.error(`مشکلی وجود آمده : ${result.data.data.message}`, alertConfig);  
      }  
    } catch (err) {  
      toast.error(`مشکلی بوجود آمده : ${err.response.data.message}`, alertConfig);  
    } finally {  
      setLoading(false); // Set loading back to false  
    }  
  };  

  // Handle OTP submission  
  const handleOTPSubmit = async (data) => {  
    setLoading(true); // Set loading to true  
    try {  
      const result = await publicRequest.post(`/auth/reset-password`, { phone: data.phone, code: data.otp, password: data.newPassword });  

      if (result.data.status === 'success') {  
        toast.success("رمز عبور با موفقیت تغییر کرد", alertConfig);  
        navigate("/login");  
      } else {  
        return toast.error("مشکلی بوجود آمده!", alertConfig);  
      }  
    } catch (err) {  
      console.log(err.response.data.message);  
      toast.error(`مشکلی بوجود آمد : ${err.response.data.message}`, alertConfig);  
    } finally {  
      setLoading(false); // Set loading back to false  
    }  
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
                فراموشی رمز عبور  
              </h1>  
              {!showOTPField ? (  
                <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit(onSubmit)}>  
                  <div>  
                    <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900">  
                      شماره تلفن همراه  
                    </label>  
                    <input  
                      dir='ltr'  
                      type="tel"  
                      {...register('phone', { required: 'شماره تلفن همراه الزامی است' })}  
                      id="phone"  
                      className={`bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5`}  
                      placeholder="0912***1111"  
                    />  
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}  
                  </div>  

                  <button  
                    type="submit"  
                    disabled={loading} // Disable button when loading  
                    className={`w-full text-white ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700'} focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center`}  
                  >  
                    {loading ? (  
                      <span className="flex items-center justify-center">  
                        <div className="animate-spin inline-block w-5 h-5 mr-3 border-4 border-t-transparent border-primary-600 rounded-full"></div>  
                        در حال ارسال...  
                      </span>  
                    ) : (  
                      "ارسال پیامک تایید"  
                    )}  
                  </button>  
                  <p className="text-sm font-light text-gray-500">  
                    میخواهید وارد حساب کاربری بشوید؟ {' '}  
                    <Link to="/login" className="font-medium text-primary-600 hover:underline">  
                      ورود  
                    </Link>  
                  </p>  
                </form>  
              ) : (  
                <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit(handleOTPSubmit)}>  
                  <div>  
                    <div>زمان باقی مانده: {minutes}:{seconds}</div>  
                    <label htmlFor="otp" className="block mb-2 text-sm font-medium text-gray-900">  
                      کد تایید  
                    </label>  
                    <input  
                      dir='ltr'  
                      type="text"  
                      name="otp"  
                      id="otp"  
                      className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"  
                      placeholder="کد تایید"  
                      {...register('otp', { required: 'کد تایید ارسال شده به پیامک را وارد کنید' })}  
                    />  
                    {errors.otp && <p className="text-red-500 text-sm">{errors.otp.message}</p>}  
                  </div>  
                  <div>  
                    <label htmlFor="newPassword" className="block mb-2 text-sm font-medium text-gray-900">  
                      رمز عبور جدید  
                    </label>  
                    <input  
                      type="password"  
                      name="newPassword"  
                      id="newPassword"  
                      className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"  
                      placeholder="••••••••"  
                      {...register('newPassword', { required: "رمز عبور جدید را وارد کنید" })}  
                    />  
                    {errors.newPassword && <p className="text-red-500 text-sm">{errors.newPassword.message}</p>}  
                  </div>  
                  <button  
                    type="submit"  
                    disabled={loading} // Disable button when loading  
                    className={`w-full text-white ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700'} focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center`}  
                  >  
                    {loading ? (  
                      <span className="flex items-center justify-center">  
                        <div className="animate-spin inline-block w-5 h-5 mr-3 border-4 border-t-transparent border-primary-600 rounded-full"></div>  
                        در حال ارسال...  
                      </span>  
                    ) : (  
                      "تایید"  
                    )}  
                  </button>  
                </form>  
              )}  
            </div>  
          </div>  
        </div>  
      </section>  
    </div>  
  );  
}  

export default ForgotPassword;  