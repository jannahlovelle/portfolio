# EmailJS Quick Reference Card

## 3-Step Email Setup

### Step 1: Get Your Credentials (5 minutes)

1. Visit: https://www.emailjs.com/
2. Sign up (FREE)
3. Copy these 3 values from your dashboard:
   - **Public Key** → API Keys section
   - **Service ID** → Add Service section
   - **Template ID** → Email Templates section

### Step 2: Configure Your Form (2 minutes)

Edit `src/components/Contact.jsx`:

**Find line 17:**

```javascript
emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");
```

**Replace with:**

```javascript
emailjs.init("abc123def456..."); // Your actual public key
```

**Find lines 36-37:**

```javascript
await emailjs.send(
  "YOUR_EMAILJS_SERVICE_ID",
  "YOUR_EMAILJS_TEMPLATE_ID",
```

**Replace with:**

```javascript
await emailjs.send(
  "service_abc123def456...",      // Your service ID
  "template_xyz789abc123...",     // Your template ID
```

### Step 3: Test It! (1 minute)

```bash
npm run dev
```

1. Open http://localhost:5173
2. Go to Contact section
3. Fill form and submit
4. Check your email inbox

---

## Your Credentials Checklist

```
□ Public Key:   ____________________________
□ Service ID:   ____________________________
□ Template ID:  ____________________________
```

Save these somewhere safe!

---

## EmailJS Template Example

Recommended email template structure:

```
Subject: New Portfolio Contact from {{from_name}}

---

Hi Jannah,

You received a new message from {{from_name}}

Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Best regards,
Your Portfolio Contact Form
```

---

## Troubleshooting Quick Fixes

| Problem            | Solution                                       |
| ------------------ | ---------------------------------------------- |
| Form won't submit  | Check all 3 credentials are correct (no typos) |
| Email not received | Check spam folder, verify template ID          |
| CORS error         | Make sure using PUBLIC key, not private        |
| Rate limit error   | Free tier = 200/month, consider paid plan      |

---

## Links You'll Need

- EmailJS Dashboard: https://dashboard.emailjs.com/
- EmailJS Docs: https://www.emailjs.com/docs
- Your Portfolio: http://localhost:5173

---

## After Setup

- ✅ Contact form sends real emails
- ✅ Mobile responsive design
- ✅ Professional UI/UX
- ✅ Success/error feedback
- ✅ Auto form reset

**Done!** Your portfolio is now fully functional! 🎉

---

## Need Help?

1. Read full guide: `EMAILJS_SETUP.md`
2. Check EmailJS docs: https://www.emailjs.com/docs
3. Common issues in: `RESPONSIVE_IMPROVEMENTS.md`

---

_Time to Complete: ~8 minutes_
_Difficulty: Easy ⭐_
