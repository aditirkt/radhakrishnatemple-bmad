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
        {/* Registration Component */}
        <TicketsRegistration />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
