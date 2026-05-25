'use server';

import { sendBookingNotification } from './send-booking-notification';

/**
 * Test WhatsApp notification with sample data
 * Use this to verify WhatsApp integration is working correctly
 * 
 * How to use:
 * 1. In Next.js App Router, create an API route or use in a Server Action
 * 2. Call this function with test phone number
 * 3. Check your WhatsApp for the test message
 * 
 * Example:
 * const result = await testWhatsAppNotification('201012345678');
 * console.log(result);
 */
export async function testWhatsAppNotification(phoneNumber: string) {
  const testPayload = {
    bookingId: 'test-booking-' + Date.now(),
    patientPhone: phoneNumber,
    patientName: 'احمد محمد',
    doctorName: 'د. سارة علي',
    bookingDate: '2026-06-15',
    timeSlot: '14:30',
    serviceName: 'استشارة عامة',
    status: 'CONFIRMED' as const,
  };

  console.log('📤 Sending test WhatsApp notification...');
  console.log('Payload:', testPayload);

  const result = await sendBookingNotification(testPayload);

  console.log('📥 Response:', result);

  return {
    success: result.success,
    message: result.success
      ? `Test notification sent successfully! Message ID: ${result.messageId}`
      : `Failed to send test notification: ${result.error}`,
    details: result,
  };
}

/**
 * Test WhatsApp API connectivity
 * Verifies that credentials and network are configured correctly
 */
export async function testWhatsAppConnectivity() {
  const apiKey = process.env.WHATSAPP_API_KEY;
  const instanceId = process.env.WHATSAPP_INSTANCE_ID;
  const provider = process.env.WHATSAPP_PROVIDER || 'ultramsg';

  console.log('🔍 WhatsApp Configuration Check:');
  console.log(`Provider: ${provider}`);
  console.log(`API Key configured: ${apiKey ? '✅ Yes' : '❌ No'}`);
  console.log(`Instance ID configured: ${instanceId ? '✅ Yes' : '❌ No'}`);

  if (!apiKey || !instanceId) {
    return {
      success: false,
      message: 'Missing WhatsApp credentials',
      missing: {
        apiKey: !apiKey,
        instanceId: !instanceId,
      },
    };
  }

  // Try a simple API call to verify connectivity
  if (provider === 'ultramsg') {
    try {
      const response = await fetch(
        `https://api.ultramsg.com/${instanceId}/contacts`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: apiKey,
          }),
        }
      );

      const isConnected = response.ok;
      return {
        success: isConnected,
        message: isConnected
          ? '✅ WhatsApp API is reachable'
          : `❌ API returned status ${response.status}`,
        statusCode: response.status,
      };
    } catch (error) {
      return {
        success: false,
        message: `❌ Network error: ${error instanceof Error ? error.message : 'Unknown'}`,
        error,
      };
    }
  }

  return {
    success: true,
    message: 'Credentials look valid. Manual testing recommended.',
  };
}

/**
 * Get WhatsApp configuration status
 * Useful for debugging and monitoring
 */
export function getWhatsAppConfigStatus() {
  const provider = process.env.WHATSAPP_PROVIDER;
  const apiKey = process.env.WHATSAPP_API_KEY;
  const instanceId = process.env.WHATSAPP_INSTANCE_ID;
  const twilioNumber = process.env.TWILIO_WHATSAPP_NUMBER;

  const status = {
    provider: provider || 'not-set',
    hasApiKey: !!apiKey,
    hasInstanceId: !!instanceId,
    hasTwilioNumber: !!twilioNumber,
    isConfigured: !!apiKey && (provider === 'twilio' || !!instanceId),
  };

  return status;
}

/**
 * Format phone number for WhatsApp
 * Useful for validating user input
 */
export function formatPhoneForWhatsApp(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // If already has country code (10+ digits), return as is
  if (cleaned.length >= 10) {
    return cleaned;
  }

  // Default to Egypt country code (20) if not specified
  // Adjust based on your region
  return `20${cleaned.slice(-10)}`;
}

/**
 * Validate WhatsApp phone number
 */
export function isValidWhatsAppPhone(phone: string): boolean {
  const formatted = formatPhoneForWhatsApp(phone);
  // Valid if after formatting it's between 10 and 15 digits
  return /^\d{10,15}$/.test(formatted);
}
