// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { CiStreamOn } from "react-icons/ci";
import { useForm } from "react-hook-form";
import { publicRequest } from "../requestMethods";
import { toast } from "material-react-toastify";
import { alertConfig } from "../alerter";
import { FaPhone } from "react-icons/fa6";
import { Helmet } from "react-helmet-async";
import dorsinskin from "/dorsinskin.jpg";
function Contact() {
  const [loading, setLoading] = useState(false); // Step 1: Loading state
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const handlePayment = async () => {
      setLoading(true); // Step 2: Set loading to true
      try {
        const response = await publicRequest.post("support", data);
        toast.success("با موفقیت ارسال شد", alertConfig);
        // Refresh the page after a successful request
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } catch (error) {
        toast.error("مشکلی پیش آمده!", alertConfig);
      } finally {
        setLoading(false); // Always set loading to false after request completes
      }
    };
    handlePayment();
  };

  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="flex justify-center p-4 h-[210px] sm:hidden">
        <img className="h-full rounded-2xl" src="/dorsinskin.jpg" alt="دورسین اسکین" />
      </div>
      <div className="w-full container mx-auto">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 space-y-5">
            <div className="p-3">
              <div className="space-y-2 text-center md:text-right">
                <h2 className="text-xl sm:text-3xl font-black">آدرس</h2>
                <p className="text-gray-400">
                  شعبه اول : اراک خیابان قائم مقام , خیابان مولوی شرقی , پاساژ
                  بنی جمالی طبقه دوم پلاک 33 فروشگاه دورسین اسکین
                </p>
                <br />
                <p className="text-gray-400">
                  شعبه دوم : اراک خیابان قائم مقام , خیابان مولوی شرقی , پلاک 70
                  ظروف مهدی
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 p-3 md:p-0 divide-y-2 divide-gray-100">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <div className="">
                  <CiStreamOn size="2em" />
                </div>
                <div className="mr-3">
                  <h3 className="font-bold text-xl">ایمیل</h3>
                  <span className="font-normal text-sm sm:text-base md:text-lg">
                    alijudake1345@gmail.com
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <div className="">
                  <FaPhone size="1.5em" />
                </div>
                <div className="mr-3">
                  <h3 className="font-bold text-xl">شماره موبایل</h3>
                  <span className="font-normal text-sm sm:text-base md:text-lg">
                    0936-462-6370
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <div className="">
                  <FaPhone size="1.5em" />
                </div>
                <div className="mr-3">
                  <h3 className="font-bold text-xl">شماره تلفن</h3>
                  <span className="font-normal text-sm sm:text-base md:text-lg">
                    086-3222-9589
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden sm:flex justify-start px-4 h-[200px]">
              <img
                className="h-full"
                src="/dorsinskin.jpg"
                alt="دورسین اسکین"
              />
            </div>
          </div>
          <div className="flex-1">
            <div className="p-3">
              <div className="space-y-2 text-center md:text-right">
                <h2 className="text-xl sm:text-3xl font-black">ارتباط با ما</h2>
                <p className="text-gray-400">
                  ما اینجا هستیم تا به شما کمک کنیم، هر سوالی دارید بپرسید!
                </p>
              </div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-4">
              <div>
                <label
                  htmlFor="phone"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  شماره تلفن شما
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...register("phone", {
                    required: "شماره تلفن مورد نیاز است",
                  })}
                  className={`shadow-sm bg-gray-50 border ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  } text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
                  placeholder="09123456789"
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  موضوع
                </label>
                <input
                  type="text"
                  id="subject"
                  {...register("subject", { required: "موضوع لازم است" })}
                  className={`block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border ${
                    errors.subject ? "border-red-500" : "border-gray-300"
                  } shadow-sm focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="چطور میتوانیم کمکتون کنیم ؟"
                />
                {errors.subject && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  پیام
                </label>
                <textarea
                  id="message"
                  rows="6"
                  {...register("message", { required: "پیام مورد نیاز است" })}
                  className={`block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border ${
                    errors.message ? "border-red-500" : "border-gray-300"
                  } focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="شرح دهید..."
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className={`py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-primary-400 sm:w-fit hover:bg-primary-500 focus:ring-4 focus:outline-none focus:ring-indigo-200 ${
                  loading && "opacity-50 cursor-not-allowed"
                }`}
                disabled={loading} // Disable the button while loading
              >
                {loading ? (
                  <div className="flex items-center justify-between">
                    {" "}
                    {/* Center content */}
                    <div role="status">
                      <svg
                        aria-hidden="true"
                        className="inline w-8 h-8 text-gray-200 animate-spin fill-secondary-300"
                        viewBox="0 0 100 101"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                          fill="currentColor"
                        />
                        <path
                          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                          fill="currentFill"
                        />
                      </svg>
                    </div>
                    <div className="mr-2">درحال ارسال...</div>
                  </div>
                ) : (
                  "ارسال پیام"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
