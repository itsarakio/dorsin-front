import React from 'react'
import samp from '../../assets/blog/blog1.webp'
import Toman from '../../assets/toman'
import { useDispatch } from 'react-redux'
import { changeQuantity } from '../../redux/cartRedux'
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMinusSmall } from 'react-icons/hi2'
import { HiMiniPlus } from "react-icons/hi2";

function CartCard({ product, idx }) {
    const dispatch = useDispatch();

    return (
        <div className='flex py-6'>
            <div className='flex-1 flex space-x-4 rtl:space-x-reverse'>
                <div className='hidden sm:flex'>
                    <img className='w-[100px] h-full object-contain' src={product.img[0]} alt='product' />
                </div>
                <div className='flex flex-col pr-2'>
                    <h4 className='font-semibold text-right text-sm lg:text-base text-black '>{product.title}</h4>
                    <span className='font-medium text-right text-xs lg:text-sm text-gray-500'>مقدار محصول :‌ {product.sizes[0].toLocaleString("per")} {product.sizes[1]}</span>
                    <span className='hidden sm:block font-medium text-right text-xs lg:text-sm text-gray-500'>دسته بندی :‌ {product.categories.join(" > ")}</span>
                </div>
            </div>
            <div className='flex-1 flex'>
                <div className='hidden sm:flex flex-1 items-center text-black'>
                    <div className='text-base lg:text-xl'>{product.price.toLocaleString("per")}</div> <Toman size="1em" color="#000000" />
                </div>
                <div className='flex flex-1 overflow-x-auto items-center space-x-1 rtl:space-x-reverse'>
                    <button
                        onClick={() => dispatch(changeQuantity({ index: idx, op: "inc" }))}
                        className={`flex py-1 px-1 justify-center items-center border border-solid border-primary-400 rounded-lg ${product.avaible === product.quantity && 'opacity-50 cursor-not-allowed'}`}
                        disabled={product.avaible === product.quantity}
                    >
                        <HiMiniPlus />
                    </button>
                    <div className='flex justify-center items-center text-sm'>{product.quantity.toLocaleString("per")}</div>
                    <button onClick={() => dispatch(changeQuantity({ index: idx, op: "dec" }))} className='flex py-1 px-1 justify-center items-center border border-solid border-primary-400 rounded-lg'>{product.quantity == 1 ? <RiDeleteBin6Line /> : <HiMinusSmall />}</button>
                </div>
                <div className='flex flex-1 items-center text-primary-500'>
                    <div className='text-base lg:text-3xl'>{(product.price * product.quantity).toLocaleString("per")}</div> <Toman size="1em" color="#6A0DAD" />
                </div>
            </div>

        </div>
    )
}

export default CartCard