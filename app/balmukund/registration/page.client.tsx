'use client';

import Link from 'next/link';

export default function RegistrationPageClient() {
  return (
    <div className="w-full py-8 px-4 bg-primaryDark relative">
      <Link href="/balmukund" className="absolute left-32 top-44 text-primary hover:text-primary/80 transition-colors">
        ← Back to Balmukund
      </Link>
      <div className="max-w-3xl mx-auto">
        <div className="text-white text-center space-y-4 mb-8 mt-28">
          <div className="mt-6">
            <p className="text-lg font-medium">Choose Your Session</p>
            <p className="text-sm">Click on your preferred batch time below to register</p>
          </div>
        </div>
      </div>

      <div className="w-full">
        <div className="w-full">
          <iframe
            aria-label="Balmukund Registration - 2025-2026"
            className="w-full min-h-[768px]"
            style={{ border: 'none' }}
            src="https://forms.zohopublic.com/RKT_JKYog/form/BalmukundRegistration2025Updated/formperma/-s9zKgMlff8nwSeZAnREr1u-cDerhWiwBNFfnt-T2Aw"
          />
        </div>
      </div>
    </div>
  );
}
