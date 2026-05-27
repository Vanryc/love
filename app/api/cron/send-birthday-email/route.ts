import { NextRequest, NextResponse } from 'next/server';
import { sendLetterEmail, logEmailEvent } from '@/lib/email';
import { isBirthday } from '@/lib/letter-data';

/**
 * CRON ENDPOINT: Sends birthday letter email
 * Triggered automatically on October 13 via Vercel Cron Jobs
 *
 * Configure in vercel.json:
 * {
 *   "crons": [{
 *     "path": "/api/cron/send-birthday-email",
 *     "schedule": "0 0 13 10 *"
 *   }]
 * }
 *
 * Security: Vercel automatically verifies CRON_SECRET header
 */

export async function GET(request: NextRequest) {
  try {
    // Verify this is a Vercel cron request
    const cronSecret = request.headers.get('x-vercel-cron-secret');
    if (cronSecret !== process.env.CRON_SECRET) {
      console.warn('[CRON] Unauthorized cron request');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Double-check it's actually October 13
    const now = new Date();
    if (!isBirthday(now)) {
      console.log('[CRON] Not birthday, skipping');
      return NextResponse.json({
        message: 'Not birthday, email not sent',
        date: now.toISOString()
      });
    }

    const recipientEmail = process.env.BIRTHDAY_RECIPIENT_EMAIL || 'madelynvillaflores2@gmail.com';
    const letterUrl = process.env.NEXT_PUBLIC_LETTER_URL || 'https://letter.example.com';

    console.log(`[CRON] Sending birthday email to ${recipientEmail}`);

    // Send the email
    const result = await sendLetterEmail({
      to: recipientEmail,
      letterUrl,
      recipientName: 'Madelyn'
    });

    // Log the event
    await logEmailEvent(recipientEmail, 'sent', {
      messageId: result.messageId,
      source: 'cron',
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: `Birthday email sent to ${recipientEmail}`,
      messageId: result.messageId,
      timestamp: now.toISOString()
    });

  } catch (error) {
    console.error('[CRON] Failed to send birthday email:', error);

    // Log failure
    await logEmailEvent(
      process.env.BIRTHDAY_RECIPIENT_EMAIL || 'unknown',
      'failed',
      {
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      }
    );

    return NextResponse.json(
      {
        error: 'Failed to send birthday email',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  // Also accept POST for manual triggering during testing
  return GET(request);
}
