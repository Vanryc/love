# 💌 Annual Letter System - Quick Start Guide

## 🎯 What This Does

Sends a beautiful, personalized letter to **madelynvillaflores2@gmail.com** automatically every year on **October 13 at midnight UTC**.

---

## ⚡ 5-Minute Setup

### 1. Get Resend API Key
- Go to [resend.com](https://resend.com) and create free account
- Grab your API key (looks like `re_xxxxxxxxxxxx`)

### 2. Deploy to Vercel
- Push code to GitHub
- Connect to Vercel project
- Add environment variables:
  ```
  RESEND_API_KEY=re_xxxxxxxxxxxx
  RESEND_FROM_EMAIL=onboarding@resend.dev
  INTERNAL_API_KEY=random-secret-string
  CRON_SECRET=another-secret-string
  NEXT_PUBLIC_APP_URL=https://yourdomain.com
  NEXT_PUBLIC_LETTER_URL=https://yourdomain.com
  BIRTHDAY_RECIPIENT_EMAIL=madelynvillaflores2@gmail.com
  ```

### 3. That's It!
The cron job is automatically configured in `vercel.json`. Every October 13 at midnight UTC, an email gets sent.

---

## 🧪 Test It Right Now

1. Open the app: http://localhost:3000
2. Look for "Email Admin" box (bottom-right)
3. Click "Send Test Email"
4. Check your inbox (use verified email in Resend)

✅ You should receive an email with a link to the letter!

---

## 📧 What Gets Sent

**Email Subject**: "💌 A Letter for Madelyn - October 13"

**Email Body**:
- 🔴 Decorative seal image
- "A Letter Awaits" headline
- "Break the seal and read" message
- Button: "Read the Letter" (links to your site)
- Footer with date info

---

## 🎨 What Users See

### Before October 13
```
┌──────────────────────┐
│    Open Envelope     │
│                      │
│     [M]  🔴          │
│                      │
│  BREAK THE SEAL      │
└──────────────────────┘

"139 DAYS UNTIL YOUR BIRTHDAY"

"Not yet, love.
Return on October 13.
I will be here."
```

### On October 13
```
Full beautiful letter appears with:
- Age: "You are now 22 years old"
- Letter content
- Beautiful typography
- "FOLD" button to close
```

### Features
- ✅ Click envelope to open/close
- ✅ Dust particle animation (golden sparkles)
- ✅ Soft background music (play/pause controls)
- ✅ Countdown days until birthday
- ✅ Automatically sends email each year

---

## 🔄 How the Annual Email Works

```
October 13, 00:00 UTC
        ↓
Vercel Cron Job Triggers
        ↓
Calls: /api/cron/send-birthday-email
        ↓
Resend sends email to madelynvillaflores2@gmail.com
        ↓
Email contains link to letter
        ↓
User clicks link → sees beautiful letter
```

---

## 🎵 Music Player

- Located in top-left (or top-right on mobile)
- Play/pause button
- Volume slider
- Soft ambient piano music
- Can be muted

**To use different music**: Edit `/components/music-player.tsx` and change `AUDIO_URL`

---

## 🎨 Customization Cheat Sheet

| Want to change | Where | How |
|---|---|---|
| Recipient email | `/app/api/cron/send-birthday-email/route.ts` | Change `RECIPIENT_EMAIL` |
| Birthday date | `/lib/letter-data.ts` | Change `BIRTHDAY_MONTH`, `BIRTHDAY_DAY` |
| Letter content | `/lib/letter-data.ts` | Edit `letterBodies` object |
| Colors/styles | `/app/globals.css` | Edit CSS variables in `:root` |
| Music URL | `/components/music-player.tsx` | Change `AUDIO_URL` |
| Cron time | `/vercel.json` | Change `schedule` (cron format) |

---

## 🧐 Troubleshooting

### ❌ "Invalid from field" in email
**Fix**: Make sure `RESEND_FROM_EMAIL` is set to `onboarding@resend.dev` (free tier) or verify your domain in Resend

### ❌ Email sends to wrong person
**Fix**: Check `BIRTHDAY_RECIPIENT_EMAIL` environment variable and `/app/api/cron/send-birthday-email/route.ts`

### ❌ Test email says "can only send to own email"
**Fix**: That's normal for Resend free tier. Test with an email verified in your Resend account, or verify your domain

### ❌ No email on October 13
**Fix**: 
1. Check Vercel dashboard → Functions → Crons
2. Verify cron status
3. Check error logs
4. Manually test: curl `https://yourdomain.com/api/cron/send-birthday-email?cron_secret=YOUR_SECRET`

---

## 📁 Key Files

| File | Purpose |
|---|---|
| `/app/page.tsx` | Main page with letter |
| `/components/letter.tsx` | Letter component + animations |
| `/components/envelope.tsx` | Interactive envelope SVG |
| `/components/music-player.tsx` | Audio player |
| `/components/admin-dashboard.tsx` | Test email widget |
| `/lib/email.ts` | Resend email service |
| `/lib/letter-data.ts` | Letter content & date logic |
| `/app/api/cron/send-birthday-email/route.ts` | Annual cron job |
| `/vercel.json` | Cron schedule config |

---

## 🚀 Deployment Checklist

- [ ] Resend API key obtained
- [ ] Environment variables added to Vercel
- [ ] Code pushed to GitHub
- [ ] Project connected to Vercel
- [ ] Test email sent successfully
- [ ] Email arrives in inbox
- [ ] Cron shows in Vercel dashboard
- [ ] Schedule shows "0 0 13 10 *" (Oct 13, midnight UTC)

---

## 📊 Monitoring

### Check if cron ran
1. Go to Vercel Dashboard
2. Select project
3. Functions → Crons
4. Click `/api/cron/send-birthday-email`
5. See last run time and status

### Check email delivery
1. Go to [resend.com](https://resend.com) dashboard
2. Emails section
3. Should see October 13 email
4. Check status: Delivered/Bounced/Failed

---

## 🎁 What You Get

✅ Beautiful interactive letter UI  
✅ Automated yearly email (set once, runs forever)  
✅ No maintenance required  
✅ Professional quality  
✅ Test functionality included  
✅ Admin dashboard for debugging  
✅ Full production-ready code  

---

## 📞 Need Help?

1. **Letter not showing**: Check browser console for errors
2. **Email not sending**: Check Resend dashboard for error details
3. **Cron not running**: Check Vercel Functions → Crons logs
4. **Music not playing**: Check browser volume, CORS issues in console

For detailed docs, see `SETUP.md`

---

## 💡 Pro Tips

1. **Test on October 13**: Set your system clock forward to test the full letter experience
2. **Use admin dashboard**: Don't hardcode emails, use the admin widget
3. **Keep secrets safe**: Never commit API keys to git, always use env vars
4. **Monitor regularly**: Check Vercel crons dashboard occasionally to ensure scheduled task is active
5. **Customize early**: Add personal touches to letter content before first deployment

---

## 🎉 Done!

Your annual letter system is ready. It will automatically send every October 13 for years to come with zero effort.

**Built with ❤️ using Next.js 16, TypeScript, Resend, and Vercel Crons**
