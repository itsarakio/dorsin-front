import React from 'react';
import { useForm } from 'react-hook-form';
import logo from '../assets/mainlogo.png';
import { useNavigate, useParams } from 'react-router-dom';
import { alertConfig } from '../alerter';
import { toast } from 'material-react-toastify';
import { publicRequest } from '../requestMethods';

function ResetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { id , token } = useParams();
    const navigate = useNavigate()
    // Handle form submission  
    const onSubmit = async (data) => {  
        try {  
            const result = await publicRequest.post(`/auth/reset-password/${token}`, { password: data.password });  
    
            if (result.data.status === 'success') {  
                toast.success("رمز عبور با موفقیت تغییر کرد", alertConfig);  
                navigate("/login");  
            } else {  
                toast.error(`مشکلی بوجود آمده : ${result.data.message}`, alertConfig);  
            }  
        } catch (err) {  
            console.log(err); // More meaningful logging  
            toast.error("مشکلی بوجود آمده!", alertConfig);  
        }  
    };  

    return (
        <div>
            <section className="bg-gray-50">
                <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                    <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-gray-900">
                        <img
                            className="w-18 h-18 mr-2"
                            src={logo}
                            alt="logo"
                        />
                        دورسین اسکین
                    </a>
                    <div className="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
                                بازیابی رمز عبور
                            </h1>
                            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit(onSubmit)}>
                                <div>
                                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
                                        رمز عبور جدید
                                    </label>
                                    <input
                                        type="password"
                                        {...register('password', { required: true, minLength: 6 })} // Set a minimum length for the password  
                                        id="password"
                                        placeholder="••••••••"
                                        className={`bg-gray-50 border ${errors.password ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5`}
                                    />
                                    {errors.password && <p className="text-red-500 text-sm">رمز عبور باید حداقل 6 کاراکتر باشد.</p>}
                                </div>

                                <button
                                    type="submit"
                                    className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                    تایید نهایی
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ResetPassword;  