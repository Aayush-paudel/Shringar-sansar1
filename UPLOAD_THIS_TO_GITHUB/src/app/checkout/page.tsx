'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, CreditCard, Truck, MapPin, ShieldCheck } from 'lucide-react';

const PROVINCES = [
  "Koshi", "Madhesh", "Bagmati", "Gandaki", "Lumbini", "Karnali", "Sudurpashchim"
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'ESEWA' | 'COD' | 'BANK'>('ESEWA');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    province: '',
    district: '',
    municipality: '',
    ward: '',
    landmark: ''
  });

  const cartItems = [
    { id: 1, name: "Matte Lipstick (Ruby)", price: 1200, qty: 1, img: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80" },
    { id: 2, name: "Hydrating Primer", price: 2500, qty: 1, img: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80" }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const deliveryFee = formData.province === "Bagmati" ? 50 : 150;
  const total = subtotal + deliveryFee;

  const handleEsewaPayment = async () => {
    try {
      const response = await fetch('/api/checkout/esewa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          tax_amount: 0,
          product_delivery_charge: deliveryFee,
          product_service_charge: 0,
          product_code: 'EPAYTEST', // Replace with real Merchant Code
        }),
      });

      const data = await response.json();
      
      if (data.url) {
        // Create a hidden form and submit it to eSewa
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = data.url;

        Object.entries(data.formData).forEach(([key, value]) => {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value as string;
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
      }
    } catch (error) {
      alert("Payment failed to initialize. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-shringar-cream py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-shringar-plum mb-8">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Forms */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Delivery Details */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-shringar-rose/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-shringar-plum text-shringar-cream rounded-full flex items-center justify-center font-bold">1</div>
                <h2 className="text-xl font-bold text-shringar-plum uppercase tracking-tight">Delivery Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" placeholder="Your Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} />
                <Input label="Phone Number" placeholder="98XXXXXXXX" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} />
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-shringar-plum/60 tracking-widest">Province</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-shringar-gold outline-none"
                    value={formData.province}
                    onChange={(e) => setFormData({...formData, province: e.target.value})}
                  >
                    <option value="">Select Province</option>
                    {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                
                <Input label="District" placeholder="e.g. Chitwan" value={formData.district} onChange={(v) => setFormData({...formData, district: v})} />
                <Input label="Municipality" placeholder="e.g. Bharatpur" value={formData.municipality} onChange={(v) => setFormData({...formData, municipality: v})} />
                <Input label="Ward No." placeholder="e.g. 10" value={formData.ward} onChange={(v) => setFormData({...formData, ward: v})} />
                <div className="md:col-span-2">
                  <Input label="Landmark (Optional)" placeholder="e.g. Near Indradev Marga" value={formData.landmark} onChange={(v) => setFormData({...formData, landmark: v})} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 p-2 rounded w-fit">
                <Truck size={14} /> Delivers to all 7 provinces
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-shringar-rose/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-shringar-plum text-shringar-cream rounded-full flex items-center justify-center font-bold">2</div>
                <h2 className="text-xl font-bold text-shringar-plum uppercase tracking-tight">Payment Method</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <PaymentOption 
                  active={paymentMethod === 'ESEWA'} 
                  onClick={() => setPaymentMethod('ESEWA')}
                  title="eSewa QR"
                  description="Instant Verification"
                  icon={<div className="w-10 h-10 bg-[#60bb46] rounded flex items-center justify-center text-white font-bold">e</div>}
                />
                <PaymentOption 
                  active={paymentMethod === 'COD'} 
                  onClick={() => setPaymentMethod('COD')}
                  title="COD"
                  description="Cash on Delivery"
                  icon={<Truck className="text-gray-400" />}
                />
                <PaymentOption 
                  active={paymentMethod === 'BANK'} 
                  onClick={() => setPaymentMethod('BANK')}
                  title="Bank Transfer"
                  description="Upload Proof"
                  icon={<CreditCard className="text-gray-400" />}
                />
              </div>
            </section>
          </div>

          {/* Right: Summary */}
          <div className="space-y-6">
            <div className="bg-shringar-plum text-shringar-cream p-8 rounded-2xl shadow-xl">
              <h3 className="text-xl font-bold mb-6 border-b border-shringar-cream/10 pb-4">Order Summary</h3>
              <div className="space-y-4 mb-8">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x {item.qty}</span>
                    <span className="font-bold text-shringar-gold">Rs. {item.price}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-2 border-t border-shringar-cream/10 pt-4 text-sm opacity-80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>Rs. {deliveryFee}</span>
                </div>
              </div>

              <div className="flex justify-between mt-6 text-xl font-bold text-shringar-gold">
                <span>Total</span>
                <span>Rs. {total}</span>
              </div>

              <button 
                onClick={paymentMethod === 'ESEWA' ? handleEsewaPayment : undefined}
                className="w-full bg-shringar-gold text-shringar-plum py-4 rounded-xl font-bold uppercase tracking-widest mt-8 hover:scale-105 transition shadow-lg"
              >
                {paymentMethod === 'ESEWA' ? 'Pay with eSewa' : 'Place Order'}
              </button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-shringar-rose">
                <ShieldCheck size={14} /> 100% Secure Checkout
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 italic text-xs text-gray-500 leading-relaxed">
              * Delivery usually takes 2-3 business days. Faster delivery for Bagmati / Kathmandu Valley.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase text-shringar-plum/60 tracking-widest">{label}</label>
      <input 
        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-shringar-gold outline-none text-shringar-plum transition"
        {...props}
        onChange={(e) => props.onChange(e.target.value)}
      />
    </div>
  );
}

function PaymentOption({ active, onClick, title, description, icon }: any) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "p-4 rounded-xl border-2 cursor-pointer transition flex items-center gap-4",
        active ? "border-shringar-gold bg-shringar-gold/5" : "border-gray-100 hover:border-shringar-rose/30"
      )}
    >
      {icon}
      <div>
        <p className="font-bold text-shringar-plum text-sm">{title}</p>
        <p className="text-[10px] uppercase tracking-tighter text-gray-400">{description}</p>
      </div>
    </div>
  );
}
