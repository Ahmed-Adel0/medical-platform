CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    description TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX reviews_user_id_idx ON public.reviews(user_id);
CREATE INDEX reviews_status_idx ON public.reviews(status);

-- RLS
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- أي حد يقدر يشوف الـ reviews
CREATE POLICY "Anyone can see reviews"
    ON public.reviews FOR SELECT
    USING (true);

-- اليوزر يقدر يضيف review باسمه بس
CREATE POLICY "Users can insert their own review"
    ON public.reviews FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- الـ ADMIN و RECEPTIONIST بس يحذفوا
CREATE POLICY "Admins and Receptionists can delete reviews"
    ON public.reviews FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid()
            AND role IN ('ADMIN', 'RECEPTIONIST')
        )
    );