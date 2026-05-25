# WhatsApp Notification System - Environment Variables Setup

## Overview
This document explains how to configure the WhatsApp notification system for automated booking confirmations and cancellations.

## Supported Providers
- **UltraMsg** (Recommended for most regions)
- **Twilio** (Better for international coverage)

---

## Option 1: UltraMsg Configuration

### Prerequisites
1. Create an account at [UltraMsg.com](https://ultramsg.com)
2. Create an Instance (WhatsApp Business Account)
3. Verify your phone number

### Environment Variables

```env
# WhatsApp Provider
WHATSAPP_PROVIDER=ultramsg

# UltraMsg Credentials (from Dashboard)
WHATSAPP_API_KEY=your_ultramsg_api_key_here
WHATSAPP_INSTANCE_ID=your_instance_id_here
```

### Example
```env
WHATSAPP_PROVIDER=ultramsg
WHATSAPP_API_KEY=abc123def456xyz789
WHATSAPP_INSTANCE_ID=instance_12345
```

### How to Get Credentials
1. Go to [UltraMsg Dashboard](https://dashboard.ultramsg.com)
2. Navigate to Settings → Instance ID
3. Copy your Instance ID and API Key
4. Add them to `.env.local`

---

## Option 2: Twilio Configuration

### Prerequisites
1. Create an account at [Twilio.com](https://www.twilio.com)
2. Set up WhatsApp Sandbox or production number
3. Get your Account SID and Auth Token

### Environment Variables

```env
# WhatsApp Provider
WHATSAPP_PROVIDER=twilio

# Twilio Credentials (from Twilio Console)
WHATSAPP_API_KEY=ACxxxxxxxxxxxxxx:your_auth_token_here
WHATSAPP_INSTANCE_ID=unused_for_twilio

# Twilio WhatsApp Number
TWILIO_WHATSAPP_NUMBER=+1234567890
```

### Example
```env
WHATSAPP_PROVIDER=twilio
WHATSAPP_API_KEY=ACe1234567890abcdef:3f1a5b9e2c4d8h7k6j9l0m2n
WHATSAPP_INSTANCE_ID=
TWILIO_WHATSAPP_NUMBER=+14155552671
TWILIO_AUTH_TOKEN=your_auth_token_here
```

### How to Get Credentials
1. Go to [Twilio Console](https://console.twilio.com)
2. Copy Account SID (starts with AC...)
3. Copy Auth Token
4. Get your WhatsApp Sandbox number or production number
5. Format as `WHATSAPP_API_KEY=AccountSID:AuthToken`

---

## Environment Variables Summary

| Variable | Required | Description |
|----------|----------|-------------|
| `WHATSAPP_PROVIDER` | Yes | `ultramsg` or `twilio` |
| `WHATSAPP_API_KEY` | Yes | API credentials (varies by provider) |
| `WHATSAPP_INSTANCE_ID` | Yes (UltraMsg) | Instance ID from UltraMsg dashboard |
| `TWILIO_WHATSAPP_NUMBER` | Yes (Twilio) | Your Twilio WhatsApp number |
| `TWILIO_AUTH_TOKEN` | Yes (Twilio) | Twilio auth token |

---

## .env.local Template

```env
# === Existing Variables ===
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# === WhatsApp Notification System ===
# Choose one provider: ultramsg or twilio
WHATSAPP_PROVIDER=ultramsg

# For UltraMsg
WHATSAPP_API_KEY=your_api_key
WHATSAPP_INSTANCE_ID=your_instance_id

# For Twilio (if using Twilio)
# WHATSAPP_PROVIDER=twilio
# WHATSAPP_API_KEY=ACxxxxx:your_auth_token
# TWILIO_WHATSAPP_NUMBER=+1234567890
# TWILIO_AUTH_TOKEN=your_auth_token
```

---

## Testing the Configuration

### Using curl (UltraMsg)
```bash
curl -X POST https://api.ultramsg.com/your_instance_id/messages/chat \
  -d "token=your_api_key&to=201234567890&body=مرحبا"
```

### Using curl (Twilio)
```bash
curl -X POST https://api.twilio.com/2010-04-01/Accounts/ACxxxxxx/Messages.json \
  -u ACxxxxxx:auth_token \
  -d "From=whatsapp:+14155552671&To=whatsapp:+201234567890&Body=Hello"
```

---

## Security Best Practices

1. **Never commit .env.local** - Add to .gitignore
2. **Use strong API keys** - Generate new ones periodically
3. **Limit permissions** - Ensure API keys have minimal required scope
4. **Monitor usage** - Check provider dashboard for suspicious activity
5. **Rotate credentials** - Change keys if compromised
6. **Environment separation** - Use different keys for dev/staging/production

---

## Message Customization

Messages are defined in `src/lib/actions/whatsapp/send-booking-notification.ts`

### Confirmation Message (Arabic)
```
مرحباً {patientName}،

تم تأكيد حجزك بنجاح! ✅

📅 التاريخ: {bookingDate}
⏰ الوقت: {timeSlot}
👨‍⚕️ الطبيب: {doctorName}
🏥 الخدمة: {serviceName}

شكراً لاختيارك ميديكال! نتطلع لرؤيتك.
```

### Cancellation Message (Arabic)
```
مرحباً {patientName}،

تم إلغاء حجزك. ❌

📅 التاريخ: {bookingDate}
⏰ الوقت: {timeSlot}

إذا كنت تريد إعادة الحجز، يرجى التواصل معنا من خلال التطبيق.
```

To customize messages, edit the `composeMessage()` function in the notification file.

---

## Troubleshooting

### Messages not sending?
1. Verify API credentials are correct
2. Check phone number format (should include country code)
3. Ensure phone number is registered with WhatsApp
4. Check provider dashboard for error logs
5. Review `whatsapp_notifications` table for failed messages

### Invalid phone number?
- Ensure format: `country_code + local_number`
- Example: Egypt (20) + 1012345678 = 201012345678
- The system auto-formats, but verify in logs

### API Key unauthorized?
- Double-check key copy/paste
- Generate a new key from provider dashboard
- Ensure key has proper permissions

### Rate limits exceeded?
- Check provider's rate limit policy
- Implement exponential backoff if needed
- Contact provider support for limit increase

---

## Performance Considerations

- **Non-blocking**: Notifications are sent asynchronously
- **No UI delay**: Admin sees update confirmation immediately
- **Timeout**: Server functions timeout after 60 seconds
- **Retry**: Consider implementing retry logic for production
- **Queuing**: For high volume, consider using Bull/Redis queue

---

## Production Deployment

### Vercel/Netlify
1. Add environment variables in deployment dashboard
2. Redeploy application
3. Test with real booking

### Docker
```dockerfile
ENV WHATSAPP_PROVIDER=ultramsg
ENV WHATSAPP_API_KEY=${WHATSAPP_API_KEY}
ENV WHATSAPP_INSTANCE_ID=${WHATSAPP_INSTANCE_ID}
```

### Build Command
```bash
# Variables must be set before build
export WHATSAPP_PROVIDER=ultramsg
npm run build
```

---

## Support & Resources

- **UltraMsg Documentation**: https://docs.ultramsg.com
- **Twilio WhatsApp Guide**: https://www.twilio.com/docs/whatsapp
- **Phone Number Formats**: https://en.wikipedia.org/wiki/List_of_country_calling_codes
