import { NextRequest, NextResponse } from 'next/server';
import { sendLetterEmail, logEmailEvent } from '@/lib/email';

/**
 * TEST EMAIL ENDPOINT
 * Sends an immediate test email for development/verification
 * No authentication required for initial test, but add in production
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      to = 'vanryc.eizer@gmail.com',
      letterUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/`,
    } = body;

    if (!to || !to.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    console.log(`[TEST EMAIL] Sending test email to ${to}`);

    const result = await sendLetterEmail({
      to,
      letterUrl,
      recipientName: 'Madelyn'
    });

    await logEmailEvent(to, 'sent', {
      messageId: result.messageId,
      type: 'test',
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: `Test email sent to ${to}`,
      messageId: result.messageId,
      letterUrl
    });

  } catch (error) {
    console.error('[TEST EMAIL] Failed:', error);

    return NextResponse.json(
      {
        error: 'Failed to send test email',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Allow GET for quick testing
  const to = request.nextUrl.searchParams.get('to') || 'vanryc.eizer@gmail.com';
  const letterUrl = request.nextUrl.searchParams.get('letterUrl') || `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/`;

  try {
    if (!to || !to.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    console.log(`[TEST EMAIL] Sending test email to ${to}`);

    const result = await sendLetterEmail({
      to,
      letterUrl,
      recipientName: 'Madelyn'
    });

    await logEmailEvent(to, 'sent', {
      messageId: result.messageId,
      type: 'test',
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: `Test email sent to ${to}`,
      messageId: result.messageId,
      letterUrl
    });
  } catch (error) {
    console.error('[TEST EMAIL] Failed:', error);

    return NextResponse.json(
      {
        error: 'Failed to send test email',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
