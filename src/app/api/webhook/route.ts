import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Logic to handle Gumroad/Stripe webhook
    // body.email, body.product_id, etc.
    
    console.log('Webhook received:', body);

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}
