import React from 'react'
import samp from '../../assets/blog/blog1.webp'
import Toman from '../../assets/toman'
function ProductCatCard() {
    const number = "۹۹۹۰۰۰"
  return (
    <div className='ml-2 hover:shadow-md duration-100 embla__slide__prodcut__cat cursor-pointer select-none min-w-[118px] md:min-w-[132px] overflow-hidden border-[1px] border-solid border-[#e3e2e7]'>
        <div className='flex justify-center'>
            <img className='size-[118px] sm:size-[132px] object-contain' src={samp} alt="" />
        </div>
        <div className='w-full h-[4px]'></div>
        <div className='px-1 md:px-3 py-1 md:py-2 flex flex-col justify-start'>
            <h3 className='text-right font-light text-sm md:text-base md:font-normal line-clamp-2 h-[40px] md:h-[48px]'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.</h3>
            <span className='flex justify-between my-2 md:mt-4 md:mb-2'>
                <div className='flex justify-center items-center'>
                    <Toman color="#000000" size='1em'/> {number.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} 
                </div>
                <div className='flex justify-center items-center'>
                    <div className='rounded-full size-[1em] bg-green-300 ml-1'></div>
                </div>
            </span>
        </div>
    </div>
  )
}

export default ProductCatCard