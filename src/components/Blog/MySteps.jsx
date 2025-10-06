import React from "react";

const MySteps = ({ steps }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl border border-purple-100">
      <div className="relative">
        {/* Vertical Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-400 to-purple-600 rounded-full"></div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {steps.map((step, i) => (
            <div
              key={i}
              className="card-hover bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 relative"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {i + 1}
              </div>

              <div>
                <h4 className="font-bold text-purple-800 mb-2 text-base">
                  {step.title}
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MySteps;
