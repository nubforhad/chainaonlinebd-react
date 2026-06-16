import React from "react";

interface RadioGroupProps {
  title: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({ title }) => (
  <div>
    <label className="text-xs text-gray-500 uppercase">{title} *</label>
    <div className="flex gap-4 mt-2">
      <label className="flex items-center gap-2">
        <input type="radio" name={title} className="w-4 h-4" />
        <span className="text-sm">Yes</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="radio" name={title} className="w-4 h-4" />
        <span className="text-sm">No</span>
      </label>
    </div>
  </div>
);

const Site = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 text-gray-700 font-semibold text-lg">
          Site
        </div>

        {/* Form */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Date Format */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Date Format *
            </label>
            <select className="input">
              <option>d-m-Y (05-04-2026)</option>
            </select>
          </div>

          {/* Time Format */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Time Format *
            </label>
            <select className="input">
              <option>12 Hour (9:36 PM)</option>
            </select>
          </div>

          {/* Timezone */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default Timezone *
            </label>
            <select className="input">
              <option>Asia/Dhaka</option>
            </select>
          </div>

          {/* Branch */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default Branch *
            </label>
            <select className="input">
              <option>Mirpur-1 (main)</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default Language *
            </label>
            <select className="input">
              <option>English</option>
            </select>
          </div>

          {/* SMS Gateway */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default SMS Gateway
            </label>
            <select className="input">
              <option>Bulksmsbd</option>
            </select>
          </div>

          {/* Android App */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Android App Link
            </label>
            <input
              type="text"
              defaultValue="https://play.google.com/store/apps"
              className="input"
            />
          </div>

          {/* iOS App */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              iOS App Link
            </label>
            <input
              type="text"
              defaultValue="https://www.apple.com/app-store/"
              className="input"
            />
          </div>

          {/* Copyright */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Copyright *
            </label>
            <input
              type="text"
              defaultValue="© MomMade 2026, All Rights Reserved"
              className="input"
            />
          </div>

          {/* Google Map Key */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Google Map Key *
            </label>
            <input type="text" defaultValue="AIza..." className="input" />
          </div>

          {/* Decimal */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Digit After Decimal Point *
            </label>
            <input type="number" defaultValue="2" className="input" />
          </div>

          {/* Currency */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default Currency *
            </label>
            <select className="input">
              <option>Taka (৳)</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Job Fail Notification Mail *
            </label>
            <input
              type="email"
              defaultValue="admin@example.com"
              className="input"
            />
          </div>

          {/* Phone Length */}
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Default Phone Digit Length
            </label>
            <input type="number" defaultValue="10" className="input" />
          </div>

          {/* Radio Groups */}
          <RadioGroup title="Currency Position" />
          <RadioGroup title="Online Payment Gateway" />
          <RadioGroup title="Language Switch" />
          <RadioGroup title="Email Verification" />
          <RadioGroup title="Phone Verification" />
          <RadioGroup title="App Debug" />
          <RadioGroup title="Guest Login" />

          {/* Button */}
          <div className="md:col-span-2">
            <button className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Site;
