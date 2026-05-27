import { NextRequest, NextResponse } from 'next/server';
import { sendLetterEmail, logEmailEvent } from '@/lib/email';

const VALID_API_KEY = process.env.INTERNAL_API_KEY || 'test-key-change-in-production';

export async function POST(request: NextRequest) {
  try {
    // Validate API key for security
    const apiKey = request.headers.get('x-api-key');
    if (apiKey !== VALID_API_KEY) {
      console.warn('[API] Unauthorized email send attempt');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { to, letterUrl, recipientName = 'Madelyn' } = body;

    // Validate inputs
    if (!to || !to.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    if (!letterUrl || !letterUrl.startsWith('http')) {
      return NextResponse.json(
        { error: 'Invalid letter URL' },
        { status: 400 }
      );
    }

    console.log(`[API] Sending letter email to ${to}`);

    // Send the email
    const result = await sendLetterEmail({
      to,
      letterUrl,
      recipientName
    });

    // Log the event
    await logEmailEvent(to, 'sent', {
      messageId: result.messageId,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: `Letter email sent to ${to}`,
      messageId: result.messageId
    });

  } catch (error) {
    console.error('[API] Email send failed:', error);

    return NextResponse.json(
      {
        error: 'Failed to send email',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Use POST method to send emails' },
    { status: 405 }
  );
}
