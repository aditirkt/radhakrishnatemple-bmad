import Navbar from "./Navbar";

export default function LoadingPage() {
  return (
    <div className="bg-white50 font-marcellus min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500 mx-auto mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
            Loading Event Details
          </h2>
          <p className="text-gray-600">
            Please wait while we gather the latest information...
          </p>
        </div>
      </div>
    </div>
  );
}
