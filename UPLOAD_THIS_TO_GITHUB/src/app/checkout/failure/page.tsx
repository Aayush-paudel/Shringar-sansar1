'use client';

import React from 'react';
import { XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function FailurePage() {
  return (
    <main className="min-h-screen bg-shringar-cream flex items-center justify-center p-4">
      <div className="bg-white p-12 rounded-3xl shadow-2xl max-w-md w-full text-center border border-red-100">
        <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={48} />
        </div>
        <h1 className="text-3xl font-bold text-shringar-plum mb-2">Payment Failed</h1>
        <p className="text-gray-500 mb-8">
          We couldn't process your payment. Please try again or choose a different payment method.
        </p>

        <div className="space-y-4">
          <Link 
            href="/checkout"
            className="w-full bg-shringar-plum text-shringar-cream py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-shringar-plum/90 transition"
          >
            <ArrowLeft size={18} /> Retry Checkout
          </Link>
          <Link href="/" className="text-shringar-plum font-bold text-sm hover:underline block">Return to Home</Link>
        </div>
      </div>
    </main>
  );
}
