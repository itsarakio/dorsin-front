import React from 'react'
import { useLocation, Navigate } from 'react-router-dom';
import { Buffer } from 'buffer'; // Ensure Buffer is imported  
import { IoCloudDoneSharp } from "react-icons/io5";

function Success() {
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const encodedMessage = query.get('message'); // Get the encoded message from URL  

    let decodedMessage = 'مشکلی پیش آمده ؟';
    if (encodedMessage) {
        decodedMessage = Buffer.from(encodedMessage, 'base64').toString('utf-8');
    }
    if (!encodedMessage) {
        return <Navigate to="/" />;
    }
    return (
        <section className="">
            <div className="py-2 px-4 mx-auto max-w-screen-xl lg:py-4 lg:px-3">
                <div className="mx-auto max-w-screen-sm text-center space-y-4">
                    <div className='flex justify-center items-center text-green-500 '>
                        <IoCloudDoneSharp size="4em"/>
                    </div>
                    <p className="mb-4 text-xl tracking-tight font-bold text-gray-800 md:text-2xl">
                        {decodedMessage}
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Success