import React from 'react'

function ResetPasswordNotice() {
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
                    <div className='p-4'>لطفا روی لینکی که برای شما پیامک شده کلیک کنید</div>
                </div>
            </div>
        </section>
    </div>
    )
}

export default ResetPasswordNotice