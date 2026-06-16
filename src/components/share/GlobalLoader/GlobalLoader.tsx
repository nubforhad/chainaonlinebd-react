import React from "react";

const GlobalLoader = () => {
  return (
    <div className="h-screen  bg-gray-50">
      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
        {/* Single Card */}
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="w-full max-w-sm p-6 bg-white rounded-lg shadow-lg space-y-4"
          >
            {/* Image Placeholder */}
            <div className="relative overflow-hidden bg-gray-200 h-48 w-full rounded-md">
              <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
            </div>

            {/* Title Placeholder */}
            <div className="relative overflow-hidden bg-gray-200 h-6 w-3/4 rounded-md">
              <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
            </div>

            {/* Description Lines */}
            <div className="space-y-2">
              <div className="relative overflow-hidden bg-gray-200 h-4 w-full rounded-md">
                <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
              </div>
              <div className="relative overflow-hidden bg-gray-200 h-4 w-5/6 rounded-md">
                <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
              </div>
              <div className="relative overflow-hidden bg-gray-200 h-4 w-2/3 rounded-md">
                <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
              </div>
            </div>

            {/* Button Placeholder */}
            <div className="relative overflow-hidden bg-gray-200 h-10 w-1/3 rounded-md">
              <div className="absolute inset-0 transform -translate-x-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobalLoader;
