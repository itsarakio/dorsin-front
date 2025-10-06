import React from "react";

const MyCategories = ({ categories }) => {
  return (
    <div className={`grid md:grid-cols-${categories.length} gap-8`}>
      {categories.map((cat, i) => (
        <div
          key={i}
          className={`card-hover bg-white rounded-xl p-6 shadow-lg border border-primary-100`}
        >
          <div className="flex items-center mb-4">
            <div
              className={`w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center ml-3`}
            >
              <span className={`text-primary-100 text-xl`}>{cat.icon}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">{cat.title}</h3>
          </div>
          <ul className="space-y-2 text-gray-600">
            {cat.items.map((item, j) => (
              <li key={j} className="flex items-center">
                <span
                  className={`w-2 h-2 bg-primary-400 rounded-full ml-2`}
                ></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MyCategories;
