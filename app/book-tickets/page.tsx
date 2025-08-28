import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import TicketsRegistration from '@/pages-ui/book-tickets/TicketsRegistration';

export default function BookTicketsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header/Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-36 bg-primaryDark">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">Book Tickets</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reserve your tickets for upcoming events and activities at Radha Krishna Temple
          </p>
        </div>

        {/* Registration Component */}
        <TicketsRegistration />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
