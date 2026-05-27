import { Resend } from 'resend';

if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not set');
}

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  to: string;
  letterUrl: string;
  recipientName?: string;
}

export async function sendLetterEmail(options: EmailOptions) {
  const { to, letterUrl, recipientName = 'Madelyn' } = options;

  try {
    // Use the provided from email or default to Resend's test email
    let fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
    
    // Ensure proper email format
    if (!fromEmail.includes('@')) {
      fromEmail = 'onboarding@resend.dev';
    }

    const result = await resend.emails.send({
      from: fromEmail,
      to,
      subject: `💌 A Letter for ${recipientName} - October 13`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <style>
              body {
                font-family: 'Georgia', serif;
                background-color: #f0e8d5;
                padding: 20px;
                margin: 0;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 40px;
                border: 1px solid #c8b088;
                box-shadow: 0 4px 20px rgba(0,0,0,0.1);
              }
              .seal {
                text-align: center;
                font-size: 48px;
                margin-bottom: 30px;
              }
              h1 {
                color: #1a1009;
                text-align: center;
                font-weight: normal;
                font-style: italic;
                margin-bottom: 20px;
                font-size: 28px;
              }
              .message {
                color: #3a2a1a;
                line-height: 1.8;
                margin-bottom: 30px;
                text-align: center;
              }
              .button {
                display: inline-block;
                background-color: #8b1a1a;
                color: #f0e8d5;
                padding: 14px 40px;
                text-decoration: none;
                border-radius: 2px;
                font-weight: bold;
                letter-spacing: 0.05em;
                margin-top: 20px;
              }
              .button:hover {
                background-color: #a02020;
              }
              .footer {
                margin-top: 40px;
                padding-top: 20px;
                border-top: 1px solid #c8b088;
                text-align: center;
                color: #7a6a55;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="seal">🔴</div>
              <h1>A Letter Awaits</h1>
              <p class="message">
                On this October 13, a letter was written with you in mind.
                <br />
                <br />
                Break the seal and read words penned for this moment.
              </p>
              <div style="text-align: center;">
                <a href="${letterUrl}" class="button">Read the Letter</a>
              </div>
              <div class="footer">
                <p>This letter is sent automatically every year on October 13.</p>
                <p>If you have any questions, please reply to this email.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (result.error) {
      throw new Error(`Resend error: ${result.error.message}`);
    }

    return { success: true, messageId: result.data?.id };
  } catch (error) {
    console.error('[EMAIL] Failed to send letter:', error);
    throw error;
  }
}

export async function logEmailEvent(
  recipientEmail: string,
  eventType: 'sent' | 'failed' | 'opened',
  metadata?: Record<string, any>
) {
  console.log(`[EMAIL EVENT] ${eventType.toUpperCase()} - ${recipientEmail}`, metadata);
  // In production, you'd store this in a database
}
