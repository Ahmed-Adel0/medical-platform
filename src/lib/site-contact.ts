export function getWhatsAppHref(messageText: string): string {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201000000000';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;
}
