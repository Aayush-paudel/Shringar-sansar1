import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store in DB
    await prisma.verificationCode.create({
      data: {
        email,
        code,
        expiresAt,
      },
    });

    // MOCK EMAIL SENDING
    console.log(`[AUTH] Verification code for ${email}: ${code}`);
    
    // In a real app, you'd use Resend, SendGrid, etc.
    // await sendEmail(email, "Your Verification Code", `Your code is ${code}`);

    return NextResponse.json({ success: true, message: 'Code sent successfully' });
  } catch (error) {
    console.error('Auth Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
