import Navbar from './Navbar';

export default function LoadingPage() {
  return (
    <div className="bg-white50 font-marcellus min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 items-center justify-center animate-fadeIn">
        <div className="flex flex-col items-center">
          {/* Dotted spinner */}
          <div className="w-16 h-16 border-4 border-dotted border-primary border-t-transparent rounded-full animate-spin mb-4"></div>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">Loading Event Details</h2>
          <p className="text-gray-600">Please wait while we gather the latest information...</p>
        </div>
      </div>
    </div>
  );
}
