import React, { useEffect, useState } from 'react';
import CartCard from '../components/Cards/CartCard';
import Toman from '../assets/toman';
import { useDispatch, useSelector } from 'react-redux';
import { IoMdClose } from "react-icons/io";
import { iran_states } from '../data';
import { city_datas } from '../data';
import { useForm } from "react-hook-form";
import axios from 'axios';
import { Link } from 'react-router-dom';
import { alertConfig } from '../alerter';
import { toast } from 'material-react-toastify';
import NothingFound from './NothingFound';
import { RiDeleteBin2Line } from "react-icons/ri";
import { deleteAllProducts } from '../redux/cartRedux';

function Cart() {
    const user = useSelector(state => state.user.currentUser);
    const cart = useSelector((state) => state.cart);
    const [delivery , setDelivery] = useState(0);
    const [screen, setScreen] = useState(false);
    const [state, setState] = useState("");
    const [cities, setCities] = useState([]);
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm();
    const dispatch = useDispatch();
    const generateOrderId = () => {  
        const prefix = "DOSK_";  
        const timestamp = Date.now().toString().slice(-8);
        const randomPart = Math.floor(Math.random() * 1000000000).toString();
        const combined = (timestamp + randomPart).slice(0, 11);
        return `${prefix}${combined}`;
    };  

    const onSubmit = (data) => {
        toast.warning(`در حال انتقال به درگاه پرداخت`, alertConfig);
        setLoading(true)
        const formattedProducts = cart.products.map((product) => ({
            productId: product._id,
            productTitle: product.title,
            productSize: product.sizes,
            quantity: product.quantity,
            thumbnail: product.img[0]
        }));

        const order_data = {
            userId: user._id,
            products: formattedProducts,
            address: {
                address: data.address,
                city: data.city,
                name: data.name,
                state: data.state,
                postalCode: data.postalCode
            },
            phone: data.phone,
            amount: (cart.total + delivery) * 10,
            mobile: data.phone,
            order_id: generateOrderId()
        }
        const handlePayment = async () => {

            try {
                console.log(order_data);
                const response = await axios.post(`${import.meta.env.VITE_BACK_URL}/api/checkout/payment`, order_data);

                if (response.data.url) {
                    window.location.href = response.data.url;
                }
            } catch (error) {
                console.log(error.message);
                toast.error(`خطای درگاه پرداخت : ${error.status.toLocaleString("per")}`, alertConfig);
            } finally {
                setLoading(false);
            }
        };
        handlePayment();

    };
const handleClicker = (e) => {
    e.preventDefault();

    const phone = "+989364626370";

    // Base message
    let defaultText = "سلام قصد خرید در وبسایت دورسین اسکین دارم\n";
    if (cart.products && cart.products.length > 0){
        defaultText += "لیست محصولات مد نظرم:\n";
    }
    // Check if cart is not empty
    if (cart.products && cart.products.length > 0) {
        cart.products.forEach((product, idx) => {
            defaultText += `\n${idx + 1}. ${product.title}\n`;
            if (product.sizes && product.sizes.length > 0) {
                defaultText += `واحد: ${product.sizes[0]} ${product.sizes[1]} \n`;
            }
            defaultText += `تعداد: ${product.quantity}\n`;
        });
    } else {
        defaultText += "\nلطفا راهنماییم کنید";
    }

    // Encode for URL
    const encoded = encodeURIComponent(defaultText);

    // Open WhatsApp
    const url = `https://wa.me/${phone}?text=${encoded}`;
    window.open(url, "_blank");
};


    useEffect(() => {
        const index = city_datas.findIndex(i => i[0] === state);
        if (state) {
            // Update cities based on the selected state  
            const newCities = city_datas[index][1].map(city => city.name);
            setCities(newCities);
            setCity(""); // Reset city on state change  
            setValue("city", ""); // Reset city input in form  
        } else {
            setCities([]);
            setCity(""); // Ensure city is cleared if no state is selected  
            setValue("city", ""); // Reset city input in form  
        }
    }, [state, setValue]);
    const handleCitu = (e)=>{ 
        if (e.target.value == "اراک"){
            setDelivery(40000);
        } else{
            setDelivery(0);
        }
        
        setCity(e.target.value); 
        setValue("city", e.target.value);  
    }
    return (
        <div>
            {screen && user && (cart.total > 0) && <div className='fixed overflow-y-auto left-0 top-0 w-screen text-white h-full sm:h-screen z-[1001] bg-white sm:bg-[rgb(0,0,0)]/50 '>
                <div className='sm:m-10 sm:rounded-2xl bg-white'>
                    <div className='flex justify-between items-center px-4 pt-1'>
                        <div className='cursor-pointer' onClick={() => setScreen(false)}>
                            <IoMdClose color='red' size="2em" />
                        </div>
                        <div className='flex justify-center items-center'>
                            <div className='font-bold text-2xl  text-black'>{(cart.total + delivery).toLocaleString("per")} <p className='text-sm text-ai-negative'>{city && (delivery == 0 ? "هزینه ارسال به عهده خریدار" : `هزینه ارسال + ${delivery.toLocaleString("per")}`)}</p> </div> <Toman size="1.3em" color="rgb(0 0 0)" />
                        </div>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className='text-black text-sm sm:text-base grid grid-cols-1 sm:grid-cols-2 p-4 gap-2 h-screen sm:h-auto'>
                        <div className='flex flex-col'>
                            <select
                                id='states'
                                {...register("state", { required: "استان را انتخاب کنید" })}
                                onChange={(e) => { setState(e.target.value); setValue("state", e.target.value); }}
                                className={`bg-gray-50 border ${errors.state ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg p-1.5 focus:ring-primary-500 focus:border-primary-500`}
                            >
                                <option defaultValue value="">استان خود را انتخاب کنید...</option>
                                {iran_states.map((state) => <option key={state.id} value={state.name}>{state.name}</option>)}
                            </select>
                            {errors.state && <span className="text-red-500 text-sm">{errors.state.message}</span>}
                        </div>

                        <div className='flex flex-col'>
                            <select
                                value={city}
                                {...register("city", { required: "شهر را انتخاب کنید" })}
                                onChange={handleCitu}
                                id='cities'
                                className={`bg-gray-50 border ${errors.city ? 'border-red-500' : 'border-gray-300'} text-gray-900 rounded-lg p-1.5 focus:ring-primary-500 focus:border-primary-500`}
                            >
                                <option defaultValue value="">شهر خود را انتخاب کنید...</option>
                                {cities?.map((city, idx) => <option key={idx} value={city}>{city}</option>)}
                            </select>
                            {errors.city && <span className="text-red-500 text-sm">{errors.city.message}</span>}
                        </div>

                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='phone'>شماره موبایل : </label>
                            <input
                                {...register("phone", { required: "شماره موبایل ضروری است" })}
                                className={`rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 appearance-none focus:outline-none focus:ring-0 focus:border-primary-500 peer ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                                id='phone'
                                type='number'
                            />
                            {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
                        </div>

                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='name'>نام گیرنده : </label>
                            <input
                                {...register("name", { required: "نام گیرنده ضروری است" })}
                                className={`rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 appearance-none focus:outline-none focus:ring-0 focus:border-primary-500 peer ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                                id='name'
                                type='text'
                            />
                            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                        </div>

                        <div className='flex flex-col space-y-1'>
                            <label htmlFor='postalCode'>کد پستی : </label>
                            <input
                                {...register("postalCode", { required: "کدپستی ضروری است" })}
                                className={`rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 appearance-none focus:outline-none focus:ring-0 focus:border-primary-500 peer ${errors.postalCode ? 'border-red-500' : 'border-gray-300'}`}
                                id='postalCode'
                                type='text'
                            />
                            {errors.postalCode && <span className="text-red-500 text-sm">{errors.postalCode.message}</span>}
                        </div>

                        <div className='hidden sm:flex flex-col space-y-1'>
                            <label htmlFor='addressName'>عنوان آدرس : </label>
                            <input
                                {...register("addressName")}
                                className={`rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 appearance-none focus:outline-none focus:ring-0 focus:border-primary-500 peer ${errors.addressName ? 'border-red-500' : 'border-gray-300'}`}
                                id='addressName'
                                type='text'
                            />
                        </div>

                        <div className='flex flex-col space-y-1 sm:col-span-2'>
                            <label htmlFor='address'>آدرس کامل : </label>
                            <textarea
                                {...register("address", { required: "آدرس کامل را بنویسید" })}
                                className={`h-[100px] sm:h-[200px] resize-none rounded-lg p-1.5 w-full text-sm text-gray-900 bg-gray-50 border-2 appearance-none focus:outline-none focus:ring-0 focus:border-primary-500 peer ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                                id='address'
                            />
                            {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}
                        </div>

                        <div className='flex justify-start items-center sm:col-span-2'>
                            <input
                                id="terms"
                                type="checkbox"
                                {...register("terms", { required: "ابتدا قوانین را بپذیرید" })}
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-primary-500 focus:ring-2"
                            />
                            <label htmlFor="terms" className="ms-2 text-sm font-medium text-black">
                                <a
                                    className='text-indigo-400 hover:text-indigo-600 hover:underline'
                                    href="/rules"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    قوانین و مقررات
                                </a>   را می پذیریم.
                            </label>
                            {errors.terms && <span className="text-red-500 mr-5 text-sm">{errors.terms.message}</span>}
                        </div>

                        <input
                            className={`${loading ? "cursor-not-allowed bg-gray-200" : "bg-amber-300 cursor-pointer"} sm:col-span-2 flex justify-center items-center text-black mb-10 sm:mb-3 rounded-md sm:rounded-xl text-base p-2 sm:w-[240px]`}
                            type='submit'
                            value="درگاه پرداخت"
                            disabled={loading}
                        />
                    </form>
                </div>
            </div>}

            <div className="container mx-auto">
                <div className='flex justify-between items-center p-4'>
                    <h2 className='text-lg lg:text-2xl font-bold text-right p-1 md:p-3'>سبد خرید شما</h2>
                    <button onClick={() => dispatch(deleteAllProducts())} className='cursor-pointer p-2 hover:bg-ai-negative hover:text-white duration-100 transition rounded-lg text-sm lg:text-base text-ai-negative flex justify-between items-center space-x-1 border border-ai-negative'>
                        <div><RiDeleteBin2Line size="1.4em" /> </div>
                        <div>حذف سبد خرید</div>
                    </button>
                </div>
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
                    {cart.products.length === 0 && <NothingFound status="cart" />}
                    {cart.products.map((product, idx) => (
                        <CartCard product={product} key={idx} idx={idx} />
                    ))}
                </div>
                <hr className='border-primary-600 border-t-2'></hr>
                <div className='flex flex-col sm:flex-row justify-between items-center pb-4'>
                    <div className="p-2 sm:p-4 w-full flex justify-between sm:justify-normal">
                        <div className="">
                            <h3 className='text-bold text-lg sm:text-2xl'>جمع سبد خرید</h3>
                            <h5 className='text-base sm:text-lg text-gray-600'>{cart.quantity.toLocaleString("per")} تعداد آیتم ها</h5>
                        </div>
                        <div className='flex flex-col'>
                            <div className='flex items-center sm:p-4'>
                                <div className='font-extrabold text-lg sm:text-3xl'>{(cart.total + delivery).toLocaleString("per")}</div> <Toman size="1em" color="rgb(0 0 0)" />
                            </div>
                            <div className='text-ai-negative text-sm sm:text-base'>{city ? (delivery == 0 ? "هزینه ارسال به عهده خریدار" : `هزینه ارسال + ${delivery.toLocaleString("per")}`) : "+هزینه ارسال تیپاکس"}</div>
                        </div>
                    </div>
                    <div className='flex flex-col space-y-2 w-[80%] sm:w-[20%] '>
                            <button onClick={() => {
                            if (!user) return toast.error(<div> باید وارد حساب کاربری شوید <Link className='text-slate-300 font-bold underline' to="/register">ثبت نام</Link> یا روی خرید از واتساپ کلیک کنید بدون نیاز به ثبت نام در وبسایت</div> , alertConfig )
                            if (cart.total <= 0) return toast.warning("سبد خرید خالی است", alertConfig);
                            if (cart.total < 1000) return toast.warning(`حداقل مقدار تراکنش باید ${(1000).toLocaleString("per")} تومان باشد`, alertConfig);
                            setScreen(prev => !prev);
                        }} className='w-full px-3 rounded-2xl h-12 py-1 flex items-center justify-center bg-primary-200 text-sm sm:text-base cursor-pointer'>ادامه خرید</button>
                        <button onClick={handleClicker} className='w-full px-3 rounded-xl h-full py-3 flex items-center justify-center bg-[#25D366] text-white hover:bg-green-500 text-xs sm:text-sm cursor-pointer'>ارتباط و خرید واتساپ (کارت به کارت)</button>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Cart;  