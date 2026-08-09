'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
  const [oid, setOid] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const data = params.get('data');
    if (data) {
      try {
        const decoded = JSON.parse(atob(data));
        setOid(decoded.transaction_uuid);
      } catch (e) {
        console.error("Failed to decode eSewa response");
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-shringar-cream flex items-center justify-center p-4">
      <div className="bg-white p-12 rounded-3xl shadow-2xl max-w-md w-full text-center border border-shringar-rose/20">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-3xl font-bold text-shringar-plum mb-2">Payment Successful!</h1>
        <p className="text-gray-500 mb-8">
          Thank you for shopping with Shringar Sansar. Your order is being processed.
        </p>
        
        {oid && (
          <div className="bg-gray-50 p-4 rounded-xl mb-8 border border-gray-100">
            <p className="text-xs uppercase font-bold text-gray-400 tracking-widest mb-1">Order ID</p>
            <p className="font-mono text-shringar-plum font-bold">{oid}</p>
          </div>
        )}

        <div className="space-y-4">
          <Link 
            href="/"
            className="w-full bg-shringar-plum text-shringar-cream py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-shringar-plum/90 transition"
          >
            Back to Shop <ArrowRight size={18} />
          </Link>
          <button className="text-shringar-plum font-bold text-sm hover:underline">Download Receipt</button>
        </div>
      </div>
    </main>
  );
}
