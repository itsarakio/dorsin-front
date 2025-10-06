import React, { useEffect, useState } from 'react';
import { userRequest } from '../requestMethods';
import { Search } from 'lucide-react';
import BlogCards from '../components/Cards/BlogCards';
import NothingFound from './NothingFound';

function Customers() {
  const [formulas, setFormulas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {  
    const getFormulas = async () => {  
      setLoading(true); 
      try {  
        const res = await userRequest.get('/formulation');  
        setFormulas(res.data);  
      } catch (err) {  
        console.error("Error fetching formulations:", err);  
      } finally {  
        setLoading(false); 
      }  
    };  
    getFormulas();  
  }, []);  

  const filtered = formulas.filter(f => 
    f.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative container mt-5 m-auto">
      {/* === Overlay Blocker === */}
      <div className="absolute rounded-2xl inset-0 z-50 flex pt-20 sm:p-0 sm:items-center justify-center bg-black/70 backdrop-blur-sm text-white text-2xl sm:text-4xl font-bold">
        این بخش در حال ساخت است
      </div>

      {/* Banner */}
      <div className="h-[120x] text-white sm:h-[220px] relative rounded-2xl overflow-hidden">
        <img 
          className="w-full h-full object-cover " 
          src="/4050-picnic-minecraft.png" 
          alt="Banner" 
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl sm:text-6xl font-bold">باشگاه مشتریان</h1>
        </div>
      </div>

      {/* Search */}
      <div className="flex justify-center my-6 px-4">
        <div className="relative flex w-full">
          <input
            type="text"
            placeholder="جستجو در بلاگ ها ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 rounded-xl bg-gray-200 placeholder-gray-600 text-black focus:outline-none border border-primary-100 focus:ring-2 focus:ring-purple-500"
          />
          <Search className="absolute left-3 bottom-3 text-gray-600" />
        </div>
      </div>
      {loading && <NothingFound status="loading" />}
      {!loading && filtered.length === 0 && <NothingFound status="product" />}

      {/* Blog Cards */}
      <div className="text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 pb-10">
        {!loading && filtered.map((item, idx) => (
          <BlogCards item={item} key={idx}/>
        ))}
      </div>
    </div>
  )
}

export default Customers;
