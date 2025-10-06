import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function BlogCards({ item }) {
  const [loaded, setLoaded] = useState(false);
  const navigator = useNavigate();



  return (
    <div
      onClick={()=>navigator(`/customers/formulation/${item._id}`)}
      className="cursor-pointer rounded-2xl h-72 overflow-hidden bg-gradient-to-b from-transparent to-black/70 relative group hover:scale-[1.02] transition-transform"
      style={{
        backgroundImage: loaded
          ? `url(${item.thumbnail})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Shimmer Loader for Background */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300"></div>
      )}

      <img
        src={item.thumbnail}
        alt={item.title}
        className="hidden"
        onLoad={() => setLoaded(true)}
      />

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
      <div className="relative flex flex-col h-full">
        <div className="flex-1"></div>
        <div className="relative flex-[1.5]">
          <div className="absolute flex h-full w-full">
            <div className="absolute top-8 left-0 backdrop-blur-md backdrop-grayscale-25 w-full h-full"></div>
            <div className="w-full backdrop-blur-md backdrop-grayscale-25 rounded-tl-[60%]"></div>
            <div className="w-full backdrop-blur-md backdrop-grayscale-25 rounded-tr-[60%]"></div>
          </div>

          <div className="relative">
            <div className="absolute size-15 sm:size-18 left-1/2 -top-3 sm:-top-7 -translate-x-1/2 rotate-45 overflow-hidden rounded-xl shadow-[0_0_20px_rgba(0,0,150,0.9)] ring-3 ring-blue-200">
              {/* Author image loader */}
              <div className={`absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 animate-pulse ${loaded ? "hidden" : ""}`}></div>
              <img
                src={item.authorImg}
                alt={item.author}
                className="-rotate-45 h-full scale-[1.3]"
                onLoad={() => setLoaded(true)}
              />
            </div>
          </div>

          {/* Title */}
          <div className="pt-11 px-2 w-full">
            <h2 className="text-base sm:text-xl font-bold opacity-80">{item.title}</h2>
            {/* Description */}
            <p className="text-xs sm:text-sm opacity-80 mt-1">{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogCards;
