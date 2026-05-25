import { supabaseBrowser } from "@/lib/api/client";

export async function cancelBooking(id: string) {
    const { error } = await supabaseBrowser
        .from('bookings')
        .update({ status: 'CANCELLED' })
        .eq('id', id);
    if (error) throw error;
}