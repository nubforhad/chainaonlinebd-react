const Company = () => {

  return (
    <div className="min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-50">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-300 text-gray-700 font-semibold text-lg">
          Company
        </div>

        {/* Form */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label className="text-xs text-gray-500 uppercase">Name *</label>
            <input
              type="text"
              defaultValue="MomMade-Restaurant Food Ordering & Delivery App"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-gray-500 uppercase">Email *</label>
            <input
              type="email"
              defaultValue="info@mommade.online"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-xs text-gray-500 uppercase">Phone *</label>
            <input
              type="text"
              defaultValue="+8801716-518144"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* Website */}
          <div>
            <label className="text-xs text-gray-500 uppercase">Website</label>
            <input
              type="text"
              defaultValue="https://mommade.online"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="text-xs text-gray-500 uppercase">City *</label>
            <input
              type="text"
              defaultValue="Badda"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-xs text-gray-500 uppercase">State *</label>
            <input
              type="text"
              defaultValue="Dhaka"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* Country */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Country Code *
            </label>
            <select className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500">
              <option>Bangladesh (BGD)</option>
            </select>
          </div>

          {/* Zip */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Zip Code *
            </label>
            <input
              type="text"
              defaultValue="1212"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* Address (Full width) */}
          <div className="md:col-span-2">
            <label className="text-xs text-gray-500 uppercase">Address *</label>
            <textarea
              rows={3}
              defaultValue="House: 162, Flat-402, Holding:18, Road: Shadinata Sarani, North Badda, Dhaka-1212"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500"
            ></textarea>
          </div>

          {/* Button */}
          <div className="md:col-span-2">
            <button className="bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600 transition flex items-center gap-2">
              ✔ Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Company;
