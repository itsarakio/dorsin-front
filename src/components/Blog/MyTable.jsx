import React from "react";

const MyTable = ({ cols, rows }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-purple-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <tr>
              {cols.map((col, i) => (
                <th
                  key={i}
                  className="px-6 py-4 text-right font-semibold"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row, i) => (
              <tr
                key={i}
                className={`hover:bg-purple-50 transition-colors ${
                  i % 2 === 1 ? "bg-gray-50" : ""
                }`}
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-6 py-4 ${
                      j === 0
                        ? "font-medium text-gray-800"
                        : j === 1
                        ? "text-purple-600 font-semibold"
                        : "text-gray-600"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTable;
