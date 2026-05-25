'use server';

import { supabaseAdmin } from "@/lib/api/admin";

interface WhatsAppNotificationPayload {
    bookingId: string;
    patientPhone: string;
    patientName: string;
    doctorName: string;
    bookingDate: string;
    timeSlot: string;
    serviceName: string;
    status: 'CONFIRMED' | 'CANCELLED';
}

export async function sendBookingNotification(payload: WhatsAppNotificationPayload) {
    try {
        const whatsappProvider = process.env.WHATSAPP_PROVIDER || 'ultramsg';
        const whatsappApiKey = process.env.WHATSAPP_API_KEY;
        const whatsappInstanceId = process.env.WHATSAPP_INSTANCE_ID;

        if (!whatsappApiKey || !whatsappInstanceId) {
            console.warn('WhatsApp credentials not configured — skipping notification.');
            return { success: false, error: 'WhatsApp not configured' };
        }

        if (!payload.patientPhone || payload.patientPhone.trim() === '') {
            console.warn('Patient phone is empty — skipping notification.');
            return { success: false, error: 'No patient phone number' };
        }

        const formattedPhone = formatPhoneNumber(payload.patientPhone);
        const message = composeMessage(payload);

        let response: { success: boolean; messageId?: string; error?: string };

        if (whatsappProvider === 'ultramsg') {
            response = await sendViaUltraMsg(formattedPhone, message, whatsappApiKey, whatsappInstanceId);
        } else if (whatsappProvider === 'twilio') {
            response = await sendViaTwilio(formattedPhone, message, whatsappApiKey);
        } else {
            return { success: false, error: `Unknown provider: ${whatsappProvider}` };
        }

        if (response.success) {
            await logNotification(payload.bookingId, 'SUCCESS', {
                messageId: response.messageId,
                provider: whatsappProvider,
                timestamp: new Date().toISOString(),
            });
            return { success: true, messageId: response.messageId, provider: whatsappProvider };
        } else {
            throw new Error(response.error || 'Failed to send WhatsApp message');
        }
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error('WhatsApp notification error:', errorMessage);
        try {
            await logNotification(payload.bookingId, 'FAILED', {
                error: errorMessage,
                timestamp: new Date().toISOString(),
            });
        } catch (logError) {
            console.error('Failed to log notification error:', logError);
        }
        return { success: false, error: errorMessage };
    }
}

async function sendViaUltraMsg(
    phone: string,
    message: string,
    apiKey: string,
    instanceId: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const url = `https://api.ultramsg.com/${instanceId}/messages/chat`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ token: apiKey, to: phone, body: message, priority: '1' }).toString(),
        });

        const data = (await response.json()) as any;
        const isSuccess =
            response.ok &&
            (data.sent === 'true' || data.sent === true || data.success === true || data.status === 'success');

        if (isSuccess) {
            return { success: true, messageId: String(data.id ?? data.messageId ?? '') };
        }

        return { success: false, error: data.error || data.message || `UltraMsg error (HTTP ${response.status})` };
    } catch (error) {
        return { success: false, error: `UltraMsg request failed: ${error instanceof Error ? error.message : 'Unknown'}` };
    }
}

async function sendViaTwilio(
    phone: string,
    message: string,
    accountSid: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const [sid, token] = accountSid.includes(':')
        ? accountSid.split(':')
        : [accountSid, process.env.TWILIO_AUTH_TOKEN || ''];

    const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER;

    if (!fromNumber) return { success: false, error: 'Twilio WhatsApp number not configured' };
    if (!token) return { success: false, error: 'Twilio auth token not configured' };

    const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;

    try {
        const auth = Buffer.from(`${sid}:${token}`).toString('base64');

        const response = await fetch(url, {
            method: 'POST',
            headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ From: `whatsapp:${fromNumber}`, To: `whatsapp:${phone}`, Body: message }).toString(),
        });

        const data = (await response.json()) as any;

        if (response.ok && data.sid) return { success: true, messageId: data.sid };
        return { success: false, error: data.message || `Twilio error (HTTP ${response.status})` };
    } catch (error) {
        return { success: false, error: `Twilio request failed: ${error instanceof Error ? error.message : 'Unknown'}` };
    }
}

function formatPhoneNumber(phone: string): string {
    let cleaned = phone.replace(/\D/g, '');

    if (cleaned.length >= 12) return cleaned;

    if (cleaned.startsWith('0') && cleaned.length === 11) {
        return `20${cleaned.slice(1)}`;
    }

    if (cleaned.length === 10) return `20${cleaned}`;

    return `20${cleaned}`;
}

function composeMessage(payload: WhatsAppNotificationPayload): string {
    const { patientName, doctorName, bookingDate, timeSlot, serviceName, status } = payload;

    if (status === 'CONFIRMED') {
        return [
            `مرحباً ${patientName}، ✅`,
            '',
            'تم *تأكيد* حجزك بنجاح!',
            '',
            `📅 التاريخ: ${bookingDate}`,
            `⏰ الوقت: ${timeSlot}`,
            `👨‍⚕️ الطبيب: ${doctorName}`,
            `🏥 الخدمة: ${serviceName}`,
            '',
            'شكراً لاختيارك — نتطلع لرؤيتك.',
        ].join('\n');
    }

    if (status === 'CANCELLED') {
        return [
            `مرحباً ${patientName}، ❌`,
            '',
            'تم *إلغاء* حجزك.',
            '',
            `📅 التاريخ: ${bookingDate}`,
            `⏰ الوقت: ${timeSlot}`,
            '',
            'للإعادة أو الاستفسار يرجى التواصل معنا.',
        ].join('\n');
    }

    return `مرحباً ${patientName}، شكراً لاختيارك خدماتنا.`;
}

async function logNotification(
    bookingId: string,
    status: 'SUCCESS' | 'FAILED',
    metadata: Record<string, any>
): Promise<void> {
    try {
        const { error } = await supabaseAdmin
            .from('whatsapp_notifications')
            .insert({ booking_id: bookingId, status, metadata, created_at: new Date().toISOString() });

        if (error) console.error('Failed to log notification:', error.message);
    } catch (error) {
        console.error('Error logging notification:', error);
    }
}