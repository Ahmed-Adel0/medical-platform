DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

DELETE FROM public.patients;
DELETE FROM public.doctors;
DELETE FROM public.profiles;

DELETE FROM auth.refresh_tokens;
DELETE FROM auth.identities;
DELETE FROM auth.sessions;
DELETE FROM auth.users;

CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
DECLARE
    user_role TEXT;
    base_username TEXT;
BEGIN
    user_role := COALESCE(NEW.raw_user_meta_data->>'role', 'PATIENT');
    
    base_username := COALESCE(
        NEW.raw_user_meta_data->>'username', 
        NEW.raw_user_meta_data->>'fullName', 
        SPLIT_PART(NEW.email, '@', 1)
    );

    INSERT INTO public.profiles (id, username, email, role, status)
    VALUES (
        NEW.id,
        LOWER(REGEXP_REPLACE(base_username, '\s+', '_', 'g')) || '_' || SUBSTRING(NEW.id::text FROM 1 FOR 4),
        NEW.email,
        user_role,
        'ACTIVE'
    );

    IF user_role = 'DOCTOR' THEN
        INSERT INTO public.doctors (id, specialty, license_number, experience_years)
        VALUES (NEW.id, 'General', 'PENDING_' || SUBSTRING(NEW.id::text FROM 1 FOR 5), 0);
    ELSIF user_role = 'PATIENT' THEN
        INSERT INTO public.patients (id, date_of_birth)
        VALUES (NEW.id, CURRENT_DATE);
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow users to read their own profile" ON public.profiles;

CREATE POLICY "Allow users to read their own profile"
ON public.profiles
FOR SELECT 
TO authenticated, anon 
USING (true);