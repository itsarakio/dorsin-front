import React , {useCallback} from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Toman from '../assets/toman';
import CategoryCard from './Cards/CategoryCard';
import Autoplay from 'embla-carousel-autoplay';
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { banner_slider, category_cards } from '../data';
import { Helmet } from 'react-helmet-async';


function Hero() {
    const [emblaRef , emblaApi] = useEmblaCarousel({loop : true , align : "start"});
    const [emblaRef2] = useEmblaCarousel({loop : true , align : "center"}, [Autoplay({delay:4000})]);
    const scrollPrev = useCallback(() => {
      if (emblaApi) emblaApi.scrollPrev()
    }, [emblaApi])
  
    const scrollNext = useCallback(() => {
      if (emblaApi) emblaApi.scrollNext()
    }, [emblaApi])

    
  return (
    <>
    <Helmet>
      <title> دورسین اسکین | خرده فروشی مواد اولیه آرایشی بهداشتی، لوازم پزشکی و آزمایشگاهی</title>
      <meta
        name="description"
        content="فروشگاه اینترنتی دورسین اسکین - فروش مواد اولیه محصولات آرایشی بهداشتی، ظروف دارو و آرایشی شیشه‌ای و پلاستیکی، لوازم پزشکی و آزمایشگاهی، ابزار و لوازم آرایشی با بهترین کیفیت و قیمت."
      />
      <meta name="keywords" content="مواد آرایشی, فروشگاه اینترنتی, لوازم پزشکی, لوازم آزمایشگاهی, دورسین اسکین" />
      <link rel="canonical" href="/" />
      <meta property="og:title" content="مواد اولیه آرایشی بهداشتی دورسین اسکین" />
      <meta
        property="og:description"
        content="مواد اولیه آرایشی، ظروف دارویی پلاستیکی و شیشه‌ای، لوازم پزشکی و آزمایشگاهی‌ و لوازم آرایشی را با بهترین قیمت از فروشگاه دورسین اسکین تهیه کنید."
      />
      <meta property="og:url" content="https://dorsinskin.ir/" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://dorsinskin.ir/mainlogo.png" />
    </Helmet>
    <div dir='ltr'>
    <div className='w-full h-full mt-5'>
    <div className='rounded-xl bg-primary-50 w-full'>
        <div className='p-2 w-full'>
          <div className='p-1'>
            <div className="overflow-hidden" ref={emblaRef2}>
              <div className="flex">
                {banner_slider.map((slider)=><div key={slider.id} className="w-full embla__slider__title select-none">
                  <h3 className="font-bold text-xl sm:text-2xl md:text-5xl m-0 md:mb-1 flex justify-center items-centers ">{slider.title}</h3> 
                  {/* <div className='flex mr-2'><Toman color="#000000" size="1em"/> ۲۳۲۳۲۰۰۰</div> */}
                  <span className="font-sm flex justify-center items-center text-sm sm:text-base md:text-xl text-gray-500">{slider.desc}</span>
                </div>)}
              </div>
            </div>
          </div>
        </div>
        <div className='w-full px-2 pt-2 flex justify-between'>
            <button onClick={scrollPrev} className='flex justify-center items-center rounded-full p-2 bg-secondary-200 hover:bg-secondary-300 transition duration-100'><IoArrowBack size="1em" /></button>
            <button onClick={scrollNext} className='flex justify-center items-center rounded-full p-2 bg-secondary-200 hover:bg-secondary-300 transition duration-100'><IoArrowForward size="1em" /></button>
        </div>

        <div className='p-2 md:p-3 lg:p-4 w-full'>
          <div className="">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex ">
                {/* {Array(10).fill('').map((_ , idx)=><CategoryCard key={idx}/>)} */}
                {category_cards.map((mycard , idx)=> <CategoryCard name={mycard.name} imger={mycard.imgUrl} color="#e4c1f9" title={(mycard.name == "کرم های سفارشی" || mycard.name == "ظروف بسته بندی") ? mycard.name : mycard.name + " ها"} cat={mycard.cat} key={idx}/>)}
              </div>
            </div>
          </div>
        </div>
        
    </div> 
    </div>  
    </div>
    </>
  )
}

export default Hero