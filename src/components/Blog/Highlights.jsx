import React from 'react'

function Highlights({ title,highlights = [] }){
  if (!highlights.length) return null;

  // Split items into two columns and leave the last one separately
  const col1 = highlights.slice(0, Math.ceil((highlights.length - 1) / 2));
  const col2 = highlights.slice(Math.ceil((highlights.length - 1) / 2), highlights.length - 1);
  const last = highlights[highlights.length - 1];

  return (
    <div
      className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl border border-purple-100 max-w-4xl mx-auto transition transform hover:-translate-y-2 hover:shadow-xl"
    >
      {/* عنوان */}
      <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center justify-start">
        <span className="text-2xl ml-3">📌</span>
        {title}
      </h3>

      {/* دو ستون نکات */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* ستون راست */}
        <div className="space-y-3">
          {col1.map((item, i) => (
            <div key={i} className="flex items-center justify-start">
              <div className="w-2 h-2 bg-primary-300 rounded-full"></div>
              <span className="text-gray-700 mr-3">{item}</span>
            </div>
          ))}
        </div>

        {/* ستون چپ */}
        <div className="space-y-3">
          {col2.map((item, i) => (
            <div key={i} className="flex items-center justify-start">
              <div className="w-2 h-2 bg-primary-300 rounded-full"></div>
              <span className="text-gray-700 mr-3">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* مورد آخر */}
      {last && (
        <div className="mt-4">
          <div className="flex items-center justify-start">
            <div className="w-2 h-2 bg-primary-300  rounded-full"></div>
            <span className="text-gray-700 mr-3">{last}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Highlights