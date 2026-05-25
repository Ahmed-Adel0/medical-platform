# WhatsApp Notification System - Implementation Guide

## 📋 Overview

This guide walks you through implementing automated WhatsApp notifications when booking statuses are updated. The system is:
- ✅ **Non-blocking** - Doesn't delay the UI response
- ✅ **Secure** - Uses environment variables for API keys
- ✅ **Scalable** - Works with UltraMsg or Twilio
- ✅ **Auditable** - Logs all notifications for debugging
- ✅ **Bilingual** - Supports Arabic and English messages

---

## 🏗️ Architecture

```
Admin Dashboard (React)
         ↓
   Update Booking Status
         ↓
   updateBookingStatusWithNotification (Server Action)
         ↓
   ├─→ Update Supabase (immediate)
   └─→ Send WhatsApp notification (async, non-blocking)
         ↓
   sendBookingNotification (Server Action)
         ↓
   ├─→ Format phone number
   ├─→ Compose message
   ├─→ Call WhatsApp API (UltraMsg or Twilio)
   └─→ Log result to whatsapp_notifications table
```

---

## 📦 Files Created

### Server Actions
- **`src/lib/actions/whatsapp/send-booking-notification.ts`**
  - Main notification logic
  - Supports UltraMsg and Twilio
  - Phone number formatting
  - Message composition
  - Error logging

- **`src/lib/actions/whatsapp/test-whatsapp.ts`**
  - Test utilities for debugging
  - Configuration validation
  - Phone number formatting

### Services
- **`src/lib/services/booking/update-booking-with-notification.ts`**
  - Updates booking status
  - Triggers WhatsApp notification asynchronously
  - Fetches required data for notification

### Database
- **`supabase/migrations/create_whatsapp_notifications.sql`**
  - Creates `whatsapp_notifications` table
  - Adds audit trail for all notifications
  - Includes RLS policies

### Documentation
- **`WHATSAPP_SETUP.md`**
  - Environment variables
  - Provider setup guides
  - Testing instructions
  - Troubleshooting

---

## 🚀 Quick Start

### Step 1: Set Up WhatsApp Provider

Choose either **UltraMsg** (easier) or **Twilio** (more features):

#### Option A: UltraMsg (Recommended)
```bash
# 1. Go to https://ultramsg.com
# 2. Create account and instance
# 3. Add to .env.local:
WHATSAPP_PROVIDER=ultramsg
WHATSAPP_API_KEY=your_api_key
WHATSAPP_INSTANCE_ID=your_instance_id
```

#### Option B: Twilio
```bash
# 1. Go to https://twilio.com
# 2. Set up WhatsApp sandbox
# 3. Add to .env.local:
WHATSAPP_PROVIDER=twilio
WHATSAPP_API_KEY=ACxxxxxx:auth_token
TWILIO_WHATSAPP_NUMBER=+1234567890
TWILIO_AUTH_TOKEN=your_auth_token
```

### Step 2: Run Database Migration

```bash
# Using Supabase CLI
supabase db push

# Or manually:
# 1. Go to Supabase Dashboard
# 2. SQL Editor
# 3. Run the migration in supabase/migrations/create_whatsapp_notifications.sql
```

### Step 3: Update Patient Data Model

Ensure your `patients` table has a `phone` column:

```sql
-- If not already present, add phone column:
ALTER TABLE patients ADD COLUMN phone TEXT;

-- Create index for performance
CREATE INDEX idx_patients_phone ON patients(phone);
```

### Step 4: Test the Configuration

Create a test API route or use Next.js App Router:

```typescript
// app/api/test-whatsapp/route.ts
import { testWhatsAppNotification, testWhatsAppConnectivity } from '@/lib/actions/whatsapp/test-whatsapp';

export async function GET() {
  const connectivity = await testWhatsAppConnectivity();
  console.log('Connectivity:', connectivity);

  if (connectivity.success) {
    const result = await testWhatsAppNotification('201012345678');
    console.log('Test result:', result);
    return Response.json(result);
  }

  return Response.json(connectivity, { status: 500 });
}
```

Visit `http://localhost:3000/api/test-whatsapp` to test.

---

## 💻 Usage in Dashboard

The dashboard bookings page already uses the integrated system:

```typescript
// src/app/[locale]/(main)/dashboard/r/bookings/page.tsx

export default function page() {
  const { bookings, isLoading, updateBookingStatus, isUpdating } = useBooking();

  return (
    <button
      onClick={() => updateBookingStatus({
        id: booking.id,
        status: 'CONFIRMED'
      })}
      disabled={isUpdating}
    >
      Confirm
    </button>
  );
}
```

**What happens:**
1. Admin clicks "Confirm"
2. UI shows loading toast
3. Booking status updates in Supabase immediately
4. Success toast appears
5. WhatsApp notification is sent asynchronously (no delay)
6. Notification logged to `whatsapp_notifications` table

---

## 🔐 Security Checklist

- [ ] API keys added to `.env.local` (not committed to Git)
- [ ] `.gitignore` includes `.env.local`
- [ ] Service role key is server-side only
- [ ] RLS policies enabled on tables
- [ ] Phone numbers validated before sending
- [ ] Error messages don't expose API details
- [ ] Rate limiting considered for production
- [ ] Notifications table has backup

---

## 📊 Monitoring & Logging

### Check notification status
```sql
-- View all notifications
SELECT * FROM whatsapp_notifications ORDER BY created_at DESC;

-- View failed notifications
SELECT * FROM whatsapp_notifications 
WHERE status = 'FAILED' 
ORDER BY created_at DESC;

-- Stats
SELECT status, COUNT(*) as count 
FROM whatsapp_notifications 
GROUP BY status;
```

### Check logs in server
```typescript
// View in Next.js server logs:
// /logs or monitoring dashboard
```

---

## 🧪 Testing

### Manual Test
```typescript
import { testWhatsAppNotification } from '@/lib/actions/whatsapp/test-whatsapp';

// In a Server Action or API route:
const result = await testWhatsAppNotification('your_phone_here');
console.log(result);
```

### Automated Test (Jest)
```typescript
import { sendBookingNotification } from '@/lib/actions/whatsapp/send-booking-notification';

describe('WhatsApp Notifications', () => {
  it('should send confirmation message', async () => {
    const result = await sendBookingNotification({
      bookingId: 'test-123',
      patientPhone: '201012345678',
      patientName: 'Ahmed',
      doctorName: 'Dr. Sara',
      bookingDate: '2026-06-15',
      timeSlot: '14:30',
      serviceName: 'Consultation',
      status: 'CONFIRMED',
    });

    expect(result.success).toBe(true);
  });
});
```

---

## 🔧 Customization

### Change Message Template

Edit `composeMessage()` in `send-booking-notification.ts`:

```typescript
function composeMessage(payload: WhatsAppNotificationPayload): string {
  const { patientName, doctorName, bookingDate, timeSlot, serviceName, status } = payload;

  if (status === 'CONFIRMED') {
    return `Custom message: Hello ${patientName}...`;
  }
  // ... more templates
}
```

### Add New Status
```typescript
function composeMessage(payload: WhatsAppNotificationPayload): string {
  // ... existing code ...
  
  if (status === 'RESCHEDULED') {
    return `Your appointment was rescheduled to ${bookingDate} at ${timeSlot}`;
  }
}
```

### Support Multiple Languages

```typescript
function composeMessage(payload: WhatsAppNotificationPayload, language: 'ar' | 'en'): string {
  if (language === 'ar') {
    // Arabic message
  } else {
    // English message
  }
}
```

---

## ⚠️ Common Issues & Solutions

### Issue: "WhatsApp credentials not configured"
**Solution:** Ensure `.env.local` has:
```env
WHATSAPP_PROVIDER=ultramsg
WHATSAPP_API_KEY=your_key
WHATSAPP_INSTANCE_ID=your_instance
```

### Issue: "Invalid phone number"
**Solution:** Ensure phone includes country code:
```typescript
// Wrong: 1234567890
// Right: 201234567890 (country code 20 for Egypt)

// The system auto-formats, but verify in logs
```

### Issue: "API returns unauthorized"
**Solution:**
1. Double-check API key is correct
2. Generate new API key from provider dashboard
3. Verify instance ID matches API key's instance
4. Check provider's status dashboard

### Issue: "Notifications not being sent"
**Solution:**
1. Check `whatsapp_notifications` table for errors
2. Run `testWhatsAppConnectivity()` to verify setup
3. Check provider's dashboard for blocked numbers
4. Verify patient phone number exists and is valid

### Issue: "Rate limit exceeded"
**Solution:**
```typescript
// Implement retry with exponential backoff
async function sendWithRetry(payload, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    const result = await sendBookingNotification(payload);
    if (result.success) return result;
    
    // Wait: 1s, 2s, 4s, 8s...
    await new Promise(r => setTimeout(r, Math.pow(2, i) * 1000));
  }
}
```

---

## 📈 Production Deployment

### Vercel
```bash
# Add environment variables in Vercel dashboard
# Settings → Environment Variables

WHATSAPP_PROVIDER=ultramsg
WHATSAPP_API_KEY=***
WHATSAPP_INSTANCE_ID=***
```

### Docker
```dockerfile
ENV WHATSAPP_PROVIDER=ultramsg
ENV WHATSAPP_API_KEY=${WHATSAPP_API_KEY}
ENV WHATSAPP_INSTANCE_ID=${WHATSAPP_INSTANCE_ID}
```

### Performance Tips
1. **Use Redis for queue** (if high volume):
   ```typescript
   // Queue notifications instead of sending directly
   const queue = new Bull('whatsapp-notifications');
   queue.add(payload); // Process asynchronously
   ```

2. **Batch notifications**:
   ```typescript
   // Send multiple notifications in one API call
   const batch = await Promise.all([...]);
   ```

3. **Cache doctor/patient data**:
   ```typescript
   // Use React Query or Redis cache
   ```

---

## 📞 Support Resources

- **UltraMsg Docs**: https://docs.ultramsg.com
- **Twilio Docs**: https://www.twilio.com/docs/whatsapp
- **WhatsApp API**: https://www.whatsapp.com/business/api/
- **Country Codes**: https://en.wikipedia.org/wiki/List_of_country_calling_codes

---

## ✅ Checklist for Production

- [ ] Environment variables configured
- [ ] Database migration applied
- [ ] Patient phone column verified
- [ ] Test notification sent successfully
- [ ] Error handling implemented
- [ ] Logging verified in database
- [ ] Messages customized (optional)
- [ ] Performance tested with high volume
- [ ] Rate limits considered
- [ ] Backup and monitoring in place
- [ ] Team trained on system
- [ ] Documentation updated
- [ ] Security review completed
- [ ] Cost estimates calculated
- [ ] Support contact info documented

---

**Last Updated:** May 25, 2026
**Version:** 1.0.0
**Status:** ✅ Ready for Production
