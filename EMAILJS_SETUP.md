# EmailJS Setup Guide for Portfolio Contact Form

This guide will help you set up email functionality for your portfolio's contact form using EmailJS.

## 🚀 Quick Start

### 1. Install Dependencies

If you haven't already, install the required packages:

```bash
npm install
```

### 2. Create an EmailJS Account

1. Visit **[EmailJS](https://www.emailjs.com/)** and sign up for a FREE account
2. No credit card required for the free tier

### 3. Get Your Public Key

1. After signing up, go to your **Dashboard**
2. Click on **Account** (or your profile icon)
3. Go to **API Keys** section
4. Copy your **Public Key** (looks like: `abc123xyz789...`)

### 4. Create an Email Service

#### Option A: Using Gmail (Recommended)

1. In EmailJS Dashboard, click **Add Service**
2. Select **Gmail**
3. Follow the connection steps:
   - You'll need to allow EmailJS access to your Gmail
   - Or use an App Password if you have 2FA enabled
4. After successful connection, copy the **Service ID** (looks like: `service_abc123...`)

#### Option B: Using Another Email Provider

1. Click **Add Service** and select your provider (Outlook, Yahoo, etc.)
2. Follow the provider-specific setup steps

### 5. Create an Email Template

1. Go to **Email Templates** in your EmailJS Dashboard
2. Click **Create New Template**
3. Set up your template with these variables:

```
Hello,

I received a message from {{from_name}} ({{from_email}})

Subject: {{subject}}

Message:
{{message}}

---
This email was sent through the portfolio contact form.
```

Template variables available:

- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email address
- `{{subject}}` - Message subject
- `{{message}}` - Message content
- `{{to_email}}` - Recipient email (jannahlovellesendrijas@gmail.com)

4. Copy your **Template ID** (looks like: `template_xyz789...`)

## 📝 Update Contact Form

Now update your Contact component with your EmailJS credentials:

**File:** `src/components/Contact.jsx`

Find these lines and replace with your credentials:

```javascript
// Line 17 - Replace YOUR_EMAILJS_PUBLIC_KEY
emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");
// Example: emailjs.init("abc123xyz789def456...");

// Line 36-37 - Replace service and template IDs
await emailjs.send(
  "YOUR_EMAILJS_SERVICE_ID", // Replace this
  "YOUR_EMAILJS_TEMPLATE_ID", // Replace this
  templateParams,
);
// Example: emailjs.send("service_abc123...", "template_xyz789...", templateParams);
```

### Complete Example:

```javascript
// Initialize EmailJS with your public key
useEffect(() => {
  emailjs.init("abc123xyz789def456..."); // Your public key
}, []);

// In handleSubmit function:
await emailjs.send(
  "service_abc123def456...", // Your service ID
  "template_xyz789abc123...", // Your template ID
  templateParams,
);
```

## ✅ Test Your Setup

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Navigate to the **Contact** section of your portfolio

3. Fill out the contact form and submit

4. Check your email inbox for the test message

5. If successful, you'll see: "✓ Email sent successfully! I'll get back to you soon."

## 🐛 Troubleshooting

### "Email sending failed" error

**Problem:** You see an error message when trying to send

**Solutions:**

1. Check your API Keys are correct (no extra spaces)
2. Verify the Service ID is from the correct email provider
3. Verify the Template ID exists and is active
4. Check that your EmailJS account is on the free tier or has quota remaining

### Emails not arriving

**Problem:** Form submits successfully but you don't receive emails

**Solutions:**

1. Check your spam/junk folder
2. Verify the recipient email in Contact.jsx is correct
3. Make sure your template variables match the form field names
4. Test sending directly through EmailJS Dashboard

### CORS or network errors

**Problem:** You see CORS or network-related errors

**Solutions:**

1. Make sure you're using your PUBLIC key (not private key)
2. Clear browser cache and try again
3. Try from a different browser
4. Restart your development server

### Rate limiting

**Problem:** Too many requests, getting blocked

**Solutions:**

1. Free tier has limits - check your plan
2. Upgrade to a paid plan if needed
3. Implement request throttling in your form

## 📊 EmailJS Free Tier Limits

- **200 emails/month** on free tier
- **Unlimited emails** on paid plans
- Can send from multiple email addresses
- Full support and documentation

## 🔒 Security Best Practices

1. **Never commit your credentials** - Add to `.env` file (if using environment variables)
2. **Use public key only** - Never expose your private key
3. **Validate inputs** - Sanitize form data before sending
4. **Rate limiting** - Implement on production to prevent abuse

### (Optional) Using Environment Variables

1. Create `.env.local` file in project root:

   ```
   VITE_EMAILJS_PUBLIC_KEY=abc123xyz789...
   VITE_EMAILJS_SERVICE_ID=service_abc123...
   VITE_EMAILJS_TEMPLATE_ID=template_xyz789...
   ```

2. Update Contact.jsx to use environment variables:

   ```javascript
   emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

   // In handleSubmit:
   await emailjs.send(
     import.meta.env.VITE_EMAILJS_SERVICE_ID,
     import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
     templateParams,
   );
   ```

## 📞 Support

- **EmailJS Documentation:** https://www.emailjs.com/docs
- **EmailJS Support:** support@emailjs.com
- **Status Messages in Form:**
  - ✓ Success: "Email sent successfully! I'll get back to you soon."
  - ✗ Error: "Failed to send email. Please try again or contact directly via email."

## ✨ Features Added

Your contact form now has:

- ✅ Real email delivery
- ✅ Form validation
- ✅ Loading state (shows "Sending...")
- ✅ Success/error messages
- ✅ Auto-form reset on success
- ✅ 5-second message auto-dismiss
- ✅ Professional glassmorphism design
- ✅ Fully responsive mobile design

---

**Questions?** Check the EmailJS dashboard or contact support. Happy sending! 🎉
