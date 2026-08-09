import { NextResponse } from 'next/server';
import crypto from 'crypto';

// eSewa UAT (Test) Configuration
const ESEWA_SECRET_KEY = '8g8M898m866J86G8';
const ESEWA_URL = 'https://rc-epay.esewa.com.np/api/epay/main/v2/form';

export async function POST(request: Request) {
  try {
    const { amount, tax_amount, product_delivery_charge, product_service_charge, product_code } = await request.json();

    const transaction_uuid = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const total_amount = amount;

    // eSewa v2 Signature Logic
    // Fields must be joined by commas in this specific order
    const signatureString = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    
    const signature = crypto
      .createHmac('sha256', ESEWA_SECRET_KEY)
      .update(signatureString)
      .digest('base64');

    const formData = {
      amount: amount.toString(),
      tax_amount: tax_amount.toString(),
      total_amount: total_amount.toString(),
      transaction_uuid: transaction_uuid,
      product_code: product_code,
      product_service_charge: product_service_charge.toString(),
      product_delivery_charge: product_delivery_charge.toString(),
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success`,
      failure_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/failure`,
      signed_field_names: 'total_amount,transaction_uuid,product_code',
      signature: signature,
    };

    return NextResponse.json({
      url: ESEWA_URL,
      formData: formData
    });
  } catch (error) {
    console.error('eSewa Init Error:', error);
    return NextResponse.json({ error: 'Failed to initialize payment' }, { status: 500 });
  }
}
