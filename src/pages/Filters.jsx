import React from 'react'

function Filters({ filters , setFilters , sizes , cats}) {
    const handleChange = (e)=>{
        if (e.target.value === "size_val"){
            console.log("SIZE_VAL_REST")
            if (filters.hasOwnProperty("sizes")){
                const { sizes , ...filterss} = filters;
                setFilters(filterss)
            }
        } else {
            const value = e.target.value.split(',');
            setFilters({
              ...filters,
              [e.target.name]: [Number(value[0]) , value[1]],
            });
        }
        console.log(filters)
    }   
    const handleChange2 = (e)=>{
        if (e.target.value ==="category_val" ){
            console.log("category_val_REST")
            if (filters.hasOwnProperty("categories")){
                const { categories , ...filterss} = filters;
                setFilters(filterss)
            }
        } else{
            setFilters({
                ...filters,
                [e.target.name]: e.target.value,
              });
        }
        console.log(filters)
    }  
  return (
  <div className="flex justify-between md:justify-end space-x-3 p-4 text-sm sm:text-base">
        {cats.length !== 0 && <select value={filters["categories"]} onChange={handleChange2} id="first_selector" name="categories" className="w-auto sm:w-32 md:w-36 border bg-neutral-100 p-2 rounded-2xl">
              <option value="category_val" className='text-gray-400'>دسته بندی</option>
              {cats.map((item , idx)=><option value={item} key={idx} className='text-black'>{item}</option>)}
          </select>}
        {sizes.length !== 0 && <select value={filters["sizes"]} onChange={handleChange} id="second_selector" name="sizes" className="w-auto sm:w-32 md:w-36 border bg-neutral-100 p-2 rounded-2xl">
              <option value="size_val" className='text-gray-400'>مقدار محصول</option>
              {sizes.map((item , idx)=><option value={item} key={idx} className='text-black'>{item[0]} {item[1]}</option>)}
          </select> }
      </div>

  )
}

export default Filters