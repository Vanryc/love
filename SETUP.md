# 💌 Annual Letter System - Setup & Documentation

A production-ready full-stack application that sends a beautiful, personalized letter every year on October 13. Built with Next.js 16, TypeScript, Resend, and React.

---

## 🎯 System Overview

This system consists of:

1. **Frontend**: Beautiful interactive letter UI with envelope animation and music player
2. **Email Service**: Automated yearly email delivery using Resend
3. **Cron Job**: Vercel Cron runs every October 13 at midnight UTC
4. **Admin Dashboard**: Test email functionality and system monitoring

---

## 🚀 Features Implemented

### ✅ Frontend
- **Envelope Interaction**: Click to open/fold the letter with smooth animations
- **Dust Particle Effect**: Golden dust particles when opening (25 particles, 4s animation)
- **Music Player**: Soft ambient background music with play/pause controls
- **Responsive Design**: Works perfectly on desktop and mobile
- **Typography**: Beautiful Georgia serif font for the letter content
- **Dark Room Aesthetic**: Professional dark background with radial gradient
- **Date Calculations**: Displays days remaining until birthday, dynamically shows letter based on date

### ✅ Backend Infrastructure
- **Email API** (`/api/send-email`): On-demand email sending with validation
- **Test Email API** (`/api/test-email`): Immediate test emails to verified recipients
- **Cron Job** (`/api/cron/send-birthday-email`): Automatic October 13 emails at midnight UTC
- **Email Templates**: Beautiful HTML email with seal imagery and call-to-action
- **Error Handling**: Comprehensive try-catch with logging
- **Security**: API keys, CORS headers, and input validation

### ✅ Admin Dashboard
- **Email Management**: Change test recipient and send immediately
- **Status Display**: Success/error messages with icons
- **Automation Info**: Shows cron schedule, recipient, and API endpoint
- **User-Friendly**: Fixed position widget that doesn't interfere with letter

---

## 📋 Environment Variables Required

Add these to your Vercel project settings (Settings → Vars):

```
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=onboarding@resend.dev
INTERNAL_API_KEY=your-secure-random-string-here
CRON_SECRET=another-secure-random-string-here
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_LETTER_URL=https://yourdomain.com
BIRTHDAY_RECIPIENT_EMAIL=madelynvillaflores2@gmail.com
```

### Getting Resend API Key
1. Go to [resend.com](https://resend.com)
2. Create a free account
3. Navigate to API Keys
4. Copy your API key (starts with `re_`)

**Note on Resend Free Tier**: 
- Free tier limits sending to verified email addresses
- Test emails to unverified addresses will fail with "You can only send testing emails to your own email address"
- Solution: Verify your domain or use your registered email address in tests
- Production: Once domain is verified, you can send to any email

---

## 🔄 How It Works

### When User Visits the Site (Before Oct 13)
1. Site loads with interactive envelope
2. Shows countdown: "X DAYS UNTIL YOUR BIRTHDAY"
3. Letter displays a waiting message: "Not yet, love. Return on October 13. I will be here."

### On October 13 (Birthday)
1. Displays the full personalized letter
2. Shows age: "You are now X years old"
3. Displays full letter content with custom paragraphs

### Automated Email Delivery
1. **Cron Trigger**: Every year at 00:00 UTC on October 13
2. **Vercel Crons**: Calls `/api/cron/send-birthday-email` 
3. **Email Sent**: Beautiful HTML email to madelynvillaflores2@gmail.com
4. **Email Contains**:
   - Decorative seal imagery
   - Message: "A Letter Awaits - Break the seal and read"
   - Button linking to the full letter
   - Footer with date info

---

## 📁 Project Structure

```
/app
  /api
    /send-email           # On-demand email endpoint
    /test-email          # Test email endpoint
    /cron
      /send-birthday-email  # Vercel cron job
  /page.tsx              # Main page with letter and admin
  /layout.tsx            # Root layout
  /globals.css           # Global styles + custom theme

/components
  /letter.tsx            # Main letter component with state
  /envelope.tsx          # Interactive envelope SVG
  /music-player.tsx      # Audio player component
  /admin-dashboard.tsx   # Admin controls widget

/lib
  /email.ts              # Resend email service
  /letter-data.ts        # Letter content, dates, age calculations

vercel.json              # Cron job configuration
```

---

## 🎨 Customization Guide

### Change Recipient Email
Edit in `/vercel/share/v0-project/app/api/cron/send-birthday-email/route.ts`:
```typescript
const RECIPIENT_EMAIL = 'newemail@example.com';
```

### Change Cron Schedule
Edit `/vercel/share/v0-project/vercel.json`:
```json
"schedule": "0 12 13 10 *"  // Change to noon UTC instead of midnight
```

### Modify Letter Content
Edit `/vercel/share/v0-project/lib/letter-data.ts`:
- `letterBodies` - Main letter paragraphs (10 variations for each year digit)
- `poeticLines` - Poetic opening lines

### Customize Colors
Edit `/vercel/share/v0-project/app/globals.css`:
```css
--room: #1a1410;        /* Dark background */
--room-mid: #2d2420;    /* Lighter dark for gradient */
--paper: #f5f1eb;       /* Letter paper color */
--ink: #2a1810;         /* Text color */
--ink-ghost: #8b7355;   /* Light gray text */
--seal: #8b1a1a;        /* Red seal color */
```

### Add Different Music
Replace the audio source in `/vercel/share/v0-project/components/music-player.tsx`:
```typescript
const AUDIO_URL = 'your-audio-url-here.mp3';
```

---

## 🧪 Testing

### Test Email Flow
1. Open the app at http://localhost:3000 (or your deployment)
2. Look for "Email Admin" widget in bottom-right
3. Update email address to one verified in your Resend account
4. Click "Send Test Email"
5. Check your email inbox for the letter link

### Test Envelope Opening
1. On home page, click the golden envelope
2. Watch dust particles animation
3. See the full letter appear
4. Click "FOLD ←" to close it

### Test Cron Job
Run manually:
```bash
curl https://yourdomain.com/api/cron/send-birthday-email?cron_secret=YOUR_CRON_SECRET
```

---

## 📊 Monitoring & Logs

### Check Email Send Status
- Console logs on server: `[EMAIL]` prefix
- Email event logs: `[EMAIL EVENT]` prefix
- Test email logs: `[TEST EMAIL]` prefix

### Cron Job Status
- Vercel Dashboard → Functions → Crons
- Shows last run time, next scheduled run
- Displays execution logs and error details

### Email Delivery
- Resend Dashboard → Emails
- View sent email status
- Check bounce and complaint rates

---

## 🔐 Security Notes

1. **CRON_SECRET**: Change from default, used to verify legitimate cron requests
2. **INTERNAL_API_KEY**: Secure random string, used for API authentication
3. **RESEND_API_KEY**: Never commit to git, always use env vars
4. **Input Validation**: All email endpoints validate recipient emails
5. **Error Messages**: Production code should not expose sensitive details

---

## 🚢 Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Connect repo to Vercel project
3. Add environment variables in Vercel Settings
4. Deploy from main branch
5. Cron job automatically enabled

### Verify Cron Is Active
1. Go to Vercel Dashboard
2. Project → Functions → Crons
3. Should see `/api/cron/send-birthday-email`
4. Schedule shows: "0 0 13 10 *" (Oct 13, midnight UTC)

---

## 🐛 Troubleshooting

### "Invalid from field" Error
**Problem**: Resend rejecting sender email
**Solution**: Use `onboarding@resend.dev` or verify your domain in Resend

### "Only send testing emails to your own email address"
**Problem**: Trying to send test to unverified email
**Solution**: Either verify email in Resend OR use your registered email for testing

### Cron not running on October 13
**Problem**: Scheduled job didn't execute
**Solution**: 
1. Check Vercel crons page for errors
2. Verify vercel.json syntax
3. Ensure env vars are set correctly
4. Check API logs for 500 errors

### Music not playing
**Problem**: Audio doesn't start
**Solution**: 
1. Check browser permissions for audio
2. Verify audio file URL is accessible
3. Check browser console for CORS errors

### Letter content not showing
**Problem**: Blank letter page
**Solution**: 
1. Check browser console for errors
2. Verify letter-data.ts has correct content
3. Ensure current date calculations are correct

---

## 📞 Support

For issues:
1. Check Vercel logs: Dashboard → Functions → Logs
2. Check browser console: F12 → Console tab
3. Check Resend dashboard for email errors
4. Review this documentation for troubleshooting

---

## 🎁 What You Get

✅ Fully functional letter app  
✅ Automated yearly email delivery  
✅ Beautiful UI with animations  
✅ Admin dashboard for testing  
✅ Production-ready code  
✅ Comprehensive documentation  
✅ TypeScript type safety  
✅ Error handling & logging  

---

**Created with ❤️ by v0 - Ready for production deployment on Vercel**
