DROP TRIGGER  IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user_signup() CASCADE;
DROP FUNCTION IF EXISTS public.handle_updated_at() CASCADE;

DROP TABLE IF EXISTS public.bookings          CASCADE;
DROP TABLE IF EXISTS public.doctor_schedules  CASCADE;
DROP TABLE IF EXISTS public.medical_services  CASCADE;
DROP TABLE IF EXISTS public."Testimonials"    CASCADE;
DROP TABLE IF EXISTS public.departments       CASCADE;
DROP TABLE IF EXISTS public.patients          CASCADE;
DROP TABLE IF EXISTS public.doctors           CASCADE;
DROP TABLE IF EXISTS public.profiles          CASCADE;

CREATE TABLE public.profiles (
    id          UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username    TEXT        UNIQUE NOT NULL,
    email       TEXT        UNIQUE NOT NULL,
    role        TEXT        NOT NULL CONSTRAINT profiles_role_check CHECK (role IN ('PATIENT', 'DOCTOR', 'ADMIN', 'RECEPTIONIST')),
    status      TEXT        NOT NULL DEFAULT 'ACTIVE' CONSTRAINT profiles_status_check CHECK (status IN ('PENDING', 'ACTIVE', 'SUSPENDED')),
    img_url     TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE TABLE public.doctors (
    id               UUID    PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    specialties      TEXT[]  NOT NULL DEFAULT '{}',
    license_number   TEXT    UNIQUE NOT NULL,
    experience_years INTEGER NOT NULL DEFAULT 0 CONSTRAINT doctors_exp_check CHECK (experience_years >= 0),
    bio              TEXT,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE TABLE public.patients (
    id            UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    phone         TEXT,
    date_of_birth DATE,
    blood_type    TEXT CONSTRAINT patients_blood_type_check CHECK (blood_type IN ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE TABLE public.departments (
    id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    name         TEXT    NOT NULL CONSTRAINT departments_name_len CHECK (char_length(name) >= 2),
    description  TEXT,
    address      TEXT    CONSTRAINT departments_address_len CHECK (address IS NULL OR (char_length(address) >= 3 AND char_length(address) <= 100)),
    manager_name TEXT,
    is_active    BOOLEAN NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE TABLE public.medical_services (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    name_en          TEXT          NOT NULL UNIQUE,
    name_ar          TEXT          NOT NULL UNIQUE,
    price            NUMERIC(10,2) NOT NULL CONSTRAINT services_price_check CHECK (price >= 0),
    duration_minutes INTEGER       NOT NULL DEFAULT 30 CONSTRAINT services_duration_check CHECK (duration_minutes >= 5),
    is_active        BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at       TIMESTAMPTZ   NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at       TIMESTAMPTZ   NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE TABLE public.doctor_schedules (
    id            UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id     UUID    NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
    day_of_week   TEXT    NOT NULL CONSTRAINT schedules_day_check CHECK (day_of_week IN ('SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY')),
    start_time    TIME    NOT NULL,
    end_time      TIME    NOT NULL,
    slot_duration INTEGER NOT NULL DEFAULT 30 CONSTRAINT schedules_slot_check CHECK (slot_duration >= 5),
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    CONSTRAINT unique_doctor_day_schedule UNIQUE (doctor_id, day_of_week),
    CONSTRAINT schedules_time_order_check CHECK (end_time > start_time)
);

CREATE TABLE public.bookings (
    id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id   UUID    NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
    doctor_id    UUID    NOT NULL REFERENCES public.doctors(id)  ON DELETE CASCADE,
    schedule_id  UUID    REFERENCES public.doctor_schedules(id)  ON DELETE SET NULL,
    name         TEXT    NOT NULL,
    phone        TEXT    NOT NULL,
    service      TEXT    NOT NULL,
    booking_date DATE    NOT NULL,
    time_slot    TEXT    NOT NULL,
    notes        TEXT,
    status       TEXT    NOT NULL DEFAULT 'PENDING' CONSTRAINT bookings_status_check CHECK (status IN ('PENDING','CONFIRMED','CANCELLED','COMPLETED')),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW()),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE UNIQUE INDEX unique_active_doctor_booking_slot ON public.bookings (doctor_id, booking_date, time_slot) WHERE status IN ('PENDING', 'CONFIRMED');
CREATE INDEX idx_bookings_patient_id  ON public.bookings (patient_id);
CREATE INDEX idx_bookings_doctor_date ON public.bookings (doctor_id, booking_date);
CREATE INDEX idx_bookings_status      ON public.bookings (status);

CREATE TABLE public."Testimonials" (
    id         UUID      PRIMARY KEY DEFAULT gen_random_uuid(),
    name       TEXT      NOT NULL,
    message    TEXT      NOT NULL,
    rating     SMALLINT  NOT NULL CONSTRAINT testimonials_rating_check CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMPTZ NOT NULL DEFAULT TIMEZONE('utc', NOW())
);

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at      BEFORE UPDATE ON public.profiles        FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_doctors_updated_at       BEFORE UPDATE ON public.doctors         FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_patients_updated_at      BEFORE UPDATE ON public.patients        FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_departments_updated_at   BEFORE UPDATE ON public.departments     FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_medical_services_updated_at BEFORE UPDATE ON public.medical_services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_doctor_schedules_updated_at BEFORE UPDATE ON public.doctor_schedules FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_bookings_updated_at      BEFORE UPDATE ON public.bookings        FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
DECLARE
    v_role TEXT;
BEGIN
    v_role := COALESCE(NEW.raw_user_meta_data->>'role', 'PATIENT');

    INSERT INTO public.profiles (id, username, email, role, status, img_url)
    VALUES (
        NEW.id,
        COALESCE(
            NEW.raw_user_meta_data->>'username',
            NEW.raw_user_meta_data->>'fullName',
            SPLIT_PART(NEW.email, '@', 1)
        ) || '_' || SUBSTRING(NEW.id::TEXT FROM 1 FOR 4),
        NEW.email,
        v_role,
        'ACTIVE',
        NEW.raw_user_meta_data->>'img_url'
    );

    IF v_role = 'DOCTOR' THEN
        INSERT INTO public.doctors (id, specialties, license_number, experience_years)
        VALUES (
            NEW.id,
            COALESCE(
                ARRAY(SELECT jsonb_array_elements_text(NEW.raw_user_meta_data->'specialties')),
                '{}'::TEXT[]
            ),
            COALESCE(NEW.raw_user_meta_data->>'license_number', 'PENDING_' || gen_random_uuid()::TEXT),
            COALESCE((NEW.raw_user_meta_data->>'experience_years')::INTEGER, 0)
        );

    ELSIF v_role = 'PATIENT' THEN
        INSERT INTO public.patients (id, date_of_birth)
        VALUES (NEW.id, NULL);
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();