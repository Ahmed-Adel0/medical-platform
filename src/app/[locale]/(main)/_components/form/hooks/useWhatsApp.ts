import { BookingType } from '../booking.schema';

const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

function useWhatsApp() {

    const sendToWhatsApp = (data: BookingType) => {

        const text = `
📩 *طلب حجز جديد*

👤 الاسم: ${data.name}
📧 الإيميل: ${data.email}
📱 رقم الهاتف: ${data.phone}

🛎️ الخدمة:
${data.service.map(s => `• ${s}`).join("\n")}

📅 التاريخ: ${data.date}
⏰ الوقت: ${data.time}

📝 ملاحظات:
${data.note?.trim() ? data.note : "لا يوجد"}

━━━━━━━━━━━━━━
🚀 تم الإرسال من الموقع
    `.trim();

        const encodedText = encodeURIComponent(text);

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    };

    return { sendToWhatsApp };
}

export default useWhatsApp;