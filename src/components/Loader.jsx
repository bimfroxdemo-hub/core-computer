import logo from "../assets/CC/6.png";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">

      <div className="text-center">

        <div className="relative w-24 h-24 mx-auto">

          {/* Rotating Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />

          {/* Logo */}
          <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-md">
            <img
              src={logo}
              alt="Logo"
              className="w-12 h-15 object-contain"
            />
          </div>

        </div>

        <p className="mt-5 text-sm font-medium text-gray-500">
          Loading...
        </p>

      </div>

    </div>
  );
}