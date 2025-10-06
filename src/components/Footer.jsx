import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Footer() {
    const location = useLocation();
    const loc = location.pathname
    return (
        <footer className={`bg-white border-t-2 border-gray-200 mt-8 ${loc === "/" && "fixed left-0 bottom-0 w-full"} space-y-2`}>
            <div className="w-full mx-auto max-w-screen-xl p-1 sm:flex sm:items-center sm:justify-between">
                <span className="text-sm text-gray-800 sm:text-center">
                    تمامی حقوق محفوظ و متعلق است به <Link to="/" className='hover:underline text-primary-500'>دورسین اسکین</Link>
                </span>
                <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 sm:mt-0">
                    <li>
                        <Link to="/contact" className="hover:underline me-4 md:me-6 ">ارتباط با ما</Link>
                    </li>
                    <li>
                        <Link to="/rules" className="hover:underline me-4 md:me-6 ">قوانین و مقررات</Link>
                    </li>
                    <li>
                        <Link to="/" className="hover:underline me-4 md:me-6 ">صفحه اصلی</Link>
                    </li>
                </ul>
                <div className='h-[75px] flex justify-end p-1 sm:p-0 sm:justify-center'>
                    <a
                        referrerPolicy="origin"
                        target="_blank"
                        href="https://trustseal.enamad.ir/?id=648331&Code=tlaYsAYvpTRg46DFrldjE9ds3AlIxoJX"
                        className='h-full border border-secondary-400'
                    >
                        <img
                            className='h-full'
                            referrerPolicy="origin"
                            src="https://trustseal.enamad.ir/logo.aspx?id=648331&Code=tlaYsAYvpTRg46DFrldjE9ds3AlIxoJX"
                            alt=""
                            style={{ cursor: "pointer" }}
                            code="tlaYsAYvpTRg46DFrldjE9ds3AlIxoJX"
                        />
                    </a>
                </div>
            </div>
            
        </footer>
    )
}

export default Footer