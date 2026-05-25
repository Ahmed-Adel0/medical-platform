-- Create whatsapp_notifications table for audit trail and debugging
CREATE TABLE IF NOT EXISTS whatsapp_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('SUCCESS', 'FAILED')),
    metadata JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    
    CONSTRAINT whatsapp_notifications_booking_id_fkey 
        FOREIGN KEY (booking_id) 
        REFERENCES bookings(id) 
        ON DELETE CASCADE
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_whatsapp_notifications_booking_id 
    ON whatsapp_notifications(booking_id);

CREATE INDEX IF NOT EXISTS idx_whatsapp_notifications_status 
    ON whatsapp_notifications(status);

CREATE INDEX IF NOT EXISTS idx_whatsapp_notifications_created_at 
    ON whatsapp_notifications(created_at DESC);

-- Create RLS policies
ALTER TABLE whatsapp_notifications ENABLE ROW LEVEL SECURITY;

-- Admins can view all notifications
CREATE POLICY "admins_can_view_notifications"
    ON whatsapp_notifications
    FOR SELECT
    USING (
        auth.jwt() ->> 'role' = 'admin' OR
        auth.jwt() ->> 'role' = 'authenticated'
    );

-- Enable realtime for notifications (optional, for real-time monitoring)
ALTER PUBLICATION supabase_realtime ADD TABLE whatsapp_notifications;
