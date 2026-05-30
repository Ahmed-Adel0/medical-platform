create type "public"."booking_status" as enum ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED');


  create table "public"."bookings" (
    "id" uuid not null default gen_random_uuid(),
    "patient_id" uuid not null,
    "doctor_id" uuid not null,
    "schedule_id" uuid,
    "name" text not null,
    "phone" text not null,
    "service" text not null,
    "booking_date" date not null,
    "time_slot" text not null,
    "notes" text,
    "status" text not null default 'PENDING'::text,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."departments" (
    "id" uuid not null default gen_random_uuid(),
    "name" text not null,
    "description" text,
    "address" text,
    "manager_name" text,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."doctor_schedules" (
    "id" uuid not null default gen_random_uuid(),
    "doctor_id" uuid not null,
    "day_of_week" text not null,
    "start_time" time without time zone not null,
    "end_time" time without time zone not null,
    "slot_duration" integer not null default 30,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."doctors" (
    "id" uuid not null,
    "specialties" text[] not null default '{}'::text[],
    "license_number" text not null,
    "experience_years" integer not null default 0,
    "bio" text,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."patients" (
    "id" uuid not null,
    "phone" text,
    "date_of_birth" date,
    "blood_type" text,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."profiles" (
    "id" uuid not null,
    "username" text not null,
    "email" text not null,
    "role" text not null,
    "status" text not null default 'ACTIVE'::text,
    "img_url" text,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now())
      );

  create table "public"."reviews" (
    "id" uuid not null default gen_random_uuid(),
    "user_id" uuid not null,
    "rating" integer not null,
    "description" text,
    "status" text not null default 'PENDING'::text,
    "created_at" timestamp with time zone not null default now()
      );

alter table "public"."reviews" enable row level security;

  create table "public"."services" (
    "id" uuid not null default gen_random_uuid(),
    "name" text not null,
    "price" numeric(10,2) not null,
    "duration_minutes" integer not null default 30,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "updated_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "departmentId" text
      );

  create table "public"."testimonials" (
    "id" uuid not null default gen_random_uuid(),
    "name" text not null,
    "message" text not null,
    "rating" smallint not null,
    "created_at" timestamp with time zone not null default timezone('utc'::text, now()),
    "status" text default 'PENDING'::text
      );

CREATE UNIQUE INDEX "Testimonials_pkey" ON public.testimonials USING btree (id);

CREATE UNIQUE INDEX bookings_pkey ON public.bookings USING btree (id);

CREATE UNIQUE INDEX departments_pkey ON public.departments USING btree (id);

CREATE UNIQUE INDEX doctor_schedules_pkey ON public.doctor_schedules USING btree (id);

CREATE UNIQUE INDEX doctors_license_number_key ON public.doctors USING btree (license_number);

CREATE UNIQUE INDEX doctors_pkey ON public.doctors USING btree (id);

CREATE INDEX idx_bookings_doctor_date ON public.bookings USING btree (doctor_id, booking_date);

CREATE INDEX idx_bookings_patient_id ON public.bookings USING btree (patient_id);

CREATE INDEX idx_bookings_status ON public.bookings USING btree (status);

CREATE UNIQUE INDEX medical_services_name_ar_key ON public.services USING btree (name);

CREATE UNIQUE INDEX medical_services_pkey ON public.services USING btree (id);

CREATE UNIQUE INDEX patients_pkey ON public.patients USING btree (id);

CREATE UNIQUE INDEX profiles_email_key ON public.profiles USING btree (email);

CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id);

CREATE UNIQUE INDEX profiles_username_key ON public.profiles USING btree (username);

CREATE UNIQUE INDEX reviews_pkey ON public.reviews USING btree (id);

CREATE INDEX reviews_status_idx ON public.reviews USING btree (status);

CREATE INDEX reviews_user_id_idx ON public.reviews USING btree (user_id);

CREATE UNIQUE INDEX unique_active_doctor_booking_slot ON public.bookings USING btree (doctor_id, booking_date, time_slot) WHERE (status = ANY (ARRAY['PENDING'::text, 'CONFIRMED'::text]));

CREATE UNIQUE INDEX unique_doctor_day_schedule ON public.doctor_schedules USING btree (doctor_id, day_of_week);

alter table "public"."bookings" add constraint "bookings_pkey" PRIMARY KEY using index "bookings_pkey";

alter table "public"."departments" add constraint "departments_pkey" PRIMARY KEY using index "departments_pkey";

alter table "public"."doctor_schedules" add constraint "doctor_schedules_pkey" PRIMARY KEY using index "doctor_schedules_pkey";

alter table "public"."doctors" add constraint "doctors_pkey" PRIMARY KEY using index "doctors_pkey";

alter table "public"."patients" add constraint "patients_pkey" PRIMARY KEY using index "patients_pkey";

alter table "public"."profiles" add constraint "profiles_pkey" PRIMARY KEY using index "profiles_pkey";

alter table "public"."reviews" add constraint "reviews_pkey" PRIMARY KEY using index "reviews_pkey";

alter table "public"."services" add constraint "medical_services_pkey" PRIMARY KEY using index "medical_services_pkey";

alter table "public"."testimonials" add constraint "Testimonials_pkey" PRIMARY KEY using index "Testimonials_pkey";

alter table "public"."bookings" add constraint "bookings_doctor_id_fkey" FOREIGN KEY (doctor_id) REFERENCES public.doctors(id) ON DELETE CASCADE not valid;

alter table "public"."bookings" validate constraint "bookings_doctor_id_fkey";

alter table "public"."bookings" add constraint "bookings_patient_id_fkey" FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE CASCADE not valid;

alter table "public"."bookings" validate constraint "bookings_patient_id_fkey";

alter table "public"."bookings" add constraint "bookings_schedule_id_fkey" FOREIGN KEY (schedule_id) REFERENCES public.doctor_schedules(id) ON DELETE SET NULL not valid;

alter table "public"."bookings" validate constraint "bookings_schedule_id_fkey";

alter table "public"."bookings" add constraint "bookings_status_check" CHECK ((status = ANY (ARRAY['PENDING'::text, 'CONFIRMED'::text, 'CANCELLED'::text, 'COMPLETED'::text]))) not valid;

alter table "public"."bookings" validate constraint "bookings_status_check";

alter table "public"."departments" add constraint "departments_address_len" CHECK (((address IS NULL) OR ((char_length(address) >= 3) AND (char_length(address) <= 100)))) not valid;

alter table "public"."departments" validate constraint "departments_address_len";

alter table "public"."departments" add constraint "departments_name_len" CHECK ((char_length(name) >= 2)) not valid;

alter table "public"."departments" validate constraint "departments_name_len";

alter table "public"."doctor_schedules" add constraint "doctor_schedules_doctor_id_fkey" FOREIGN KEY (doctor_id) REFERENCES public.doctors(id) ON DELETE CASCADE not valid;

alter table "public"."doctor_schedules" validate constraint "doctor_schedules_doctor_id_fkey";

alter table "public"."doctor_schedules" add constraint "schedules_day_check" CHECK ((day_of_week = ANY (ARRAY['SUNDAY'::text, 'MONDAY'::text, 'TUESDAY'::text, 'WEDNESDAY'::text, 'THURSDAY'::text, 'FRIDAY'::text, 'SATURDAY'::text]))) not valid;

alter table "public"."doctor_schedules" validate constraint "schedules_day_check";

alter table "public"."doctor_schedules" add constraint "schedules_slot_check" CHECK ((slot_duration >= 5)) not valid;

alter table "public"."doctor_schedules" validate constraint "schedules_slot_check";

alter table "public"."doctor_schedules" add constraint "schedules_time_order_check" CHECK ((end_time > start_time)) not valid;

alter table "public"."doctor_schedules" validate constraint "schedules_time_order_check";

alter table "public"."doctor_schedules" add constraint "unique_doctor_day_schedule" UNIQUE using index "unique_doctor_day_schedule";

alter table "public"."doctors" add constraint "doctors_exp_check" CHECK ((experience_years >= 0)) not valid;

alter table "public"."doctors" validate constraint "doctors_exp_check";

alter table "public"."doctors" add constraint "doctors_id_fkey" FOREIGN KEY (id) REFERENCES public.profiles(id) ON DELETE CASCADE not valid;

alter table "public"."doctors" validate constraint "doctors_id_fkey";

alter table "public"."doctors" add constraint "doctors_license_number_key" UNIQUE using index "doctors_license_number_key";

alter table "public"."patients" add constraint "patients_blood_type_check" CHECK ((blood_type = ANY (ARRAY['A+'::text, 'A-'::text, 'B+'::text, 'B-'::text, 'AB+'::text, 'AB-'::text, 'O+'::text, 'O-'::text]))) not valid;

alter table "public"."patients" validate constraint "patients_blood_type_check";

alter table "public"."patients" add constraint "patients_id_fkey" FOREIGN KEY (id) REFERENCES public.profiles(id) ON DELETE CASCADE not valid;

alter table "public"."patients" validate constraint "patients_id_fkey";

alter table "public"."profiles" add constraint "profiles_email_key" UNIQUE using index "profiles_email_key";

alter table "public"."profiles" add constraint "profiles_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE not valid;

alter table "public"."profiles" validate constraint "profiles_id_fkey";

alter table "public"."profiles" add constraint "profiles_role_check" CHECK ((role = ANY (ARRAY['PATIENT'::text, 'DOCTOR'::text, 'ADMIN'::text, 'RECEPTIONIST'::text]))) not valid;

alter table "public"."profiles" validate constraint "profiles_role_check";

alter table "public"."profiles" add constraint "profiles_status_check" CHECK ((status = ANY (ARRAY['PENDING'::text, 'ACTIVE'::text, 'SUSPENDED'::text]))) not valid;

alter table "public"."profiles" validate constraint "profiles_status_check";

alter table "public"."profiles" add constraint "profiles_username_key" UNIQUE using index "profiles_username_key";

alter table "public"."reviews" add constraint "reviews_rating_check" CHECK (((rating >= 1) AND (rating <= 5))) not valid;

alter table "public"."reviews" validate constraint "reviews_rating_check";

alter table "public"."reviews" add constraint "reviews_status_check" CHECK ((status = ANY (ARRAY['PENDING'::text, 'APPROVED'::text, 'REJECTED'::text]))) not valid;

alter table "public"."reviews" validate constraint "reviews_status_check";

alter table "public"."reviews" add constraint "reviews_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE not valid;

alter table "public"."reviews" validate constraint "reviews_user_id_fkey";

alter table "public"."services" add constraint "medical_services_name_ar_key" UNIQUE using index "medical_services_name_ar_key";

alter table "public"."services" add constraint "services_duration_check" CHECK ((duration_minutes >= 5)) not valid;

alter table "public"."services" validate constraint "services_duration_check";

alter table "public"."services" add constraint "services_price_check" CHECK ((price >= (0)::numeric)) not valid;

alter table "public"."services" validate constraint "services_price_check";

alter table "public"."testimonials" add constraint "testimonials_rating_check" CHECK (((rating >= 1) AND (rating <= 5))) not valid;

alter table "public"."testimonials" validate constraint "testimonials_rating_check";

set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
begin
  insert into public.profiles (id, email, username, role)
  values (new.id, new.email, new.raw_user_meta_data->>'username', coalesce(new.raw_user_meta_data->>'role', 'PATIENT'));
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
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
$function$
;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$function$
;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$function$
;

grant delete on table "public"."bookings" to "anon";

grant insert on table "public"."bookings" to "anon";

grant references on table "public"."bookings" to "anon";

grant select on table "public"."bookings" to "anon";

grant trigger on table "public"."bookings" to "anon";

grant truncate on table "public"."bookings" to "anon";

grant update on table "public"."bookings" to "anon";

grant delete on table "public"."bookings" to "authenticated";

grant insert on table "public"."bookings" to "authenticated";

grant references on table "public"."bookings" to "authenticated";

grant select on table "public"."bookings" to "authenticated";

grant trigger on table "public"."bookings" to "authenticated";

grant truncate on table "public"."bookings" to "authenticated";

grant update on table "public"."bookings" to "authenticated";

grant delete on table "public"."bookings" to "service_role";

grant insert on table "public"."bookings" to "service_role";

grant references on table "public"."bookings" to "service_role";

grant select on table "public"."bookings" to "service_role";

grant trigger on table "public"."bookings" to "service_role";

grant truncate on table "public"."bookings" to "service_role";

grant update on table "public"."bookings" to "service_role";

grant delete on table "public"."departments" to "anon";

grant insert on table "public"."departments" to "anon";

grant references on table "public"."departments" to "anon";

grant select on table "public"."departments" to "anon";

grant trigger on table "public"."departments" to "anon";

grant truncate on table "public"."departments" to "anon";

grant update on table "public"."departments" to "anon";

grant delete on table "public"."departments" to "authenticated";

grant insert on table "public"."departments" to "authenticated";

grant references on table "public"."departments" to "authenticated";

grant select on table "public"."departments" to "authenticated";

grant trigger on table "public"."departments" to "authenticated";

grant truncate on table "public"."departments" to "authenticated";

grant update on table "public"."departments" to "authenticated";

grant delete on table "public"."departments" to "service_role";

grant insert on table "public"."departments" to "service_role";

grant references on table "public"."departments" to "service_role";

grant select on table "public"."departments" to "service_role";

grant trigger on table "public"."departments" to "service_role";

grant truncate on table "public"."departments" to "service_role";

grant update on table "public"."departments" to "service_role";

grant delete on table "public"."doctor_schedules" to "anon";

grant insert on table "public"."doctor_schedules" to "anon";

grant references on table "public"."doctor_schedules" to "anon";

grant select on table "public"."doctor_schedules" to "anon";

grant trigger on table "public"."doctor_schedules" to "anon";

grant truncate on table "public"."doctor_schedules" to "anon";

grant update on table "public"."doctor_schedules" to "anon";

grant delete on table "public"."doctor_schedules" to "authenticated";

grant insert on table "public"."doctor_schedules" to "authenticated";

grant references on table "public"."doctor_schedules" to "authenticated";

grant select on table "public"."doctor_schedules" to "authenticated";

grant trigger on table "public"."doctor_schedules" to "authenticated";

grant truncate on table "public"."doctor_schedules" to "authenticated";

grant update on table "public"."doctor_schedules" to "authenticated";

grant delete on table "public"."doctor_schedules" to "service_role";

grant insert on table "public"."doctor_schedules" to "service_role";

grant references on table "public"."doctor_schedules" to "service_role";

grant select on table "public"."doctor_schedules" to "service_role";

grant trigger on table "public"."doctor_schedules" to "service_role";

grant truncate on table "public"."doctor_schedules" to "service_role";

grant update on table "public"."doctor_schedules" to "service_role";

grant delete on table "public"."doctors" to "anon";

grant insert on table "public"."doctors" to "anon";

grant references on table "public"."doctors" to "anon";

grant select on table "public"."doctors" to "anon";

grant trigger on table "public"."doctors" to "anon";

grant truncate on table "public"."doctors" to "anon";

grant update on table "public"."doctors" to "anon";

grant delete on table "public"."doctors" to "authenticated";

grant insert on table "public"."doctors" to "authenticated";

grant references on table "public"."doctors" to "authenticated";

grant select on table "public"."doctors" to "authenticated";

grant trigger on table "public"."doctors" to "authenticated";

grant truncate on table "public"."doctors" to "authenticated";

grant update on table "public"."doctors" to "authenticated";

grant delete on table "public"."doctors" to "service_role";

grant insert on table "public"."doctors" to "service_role";

grant references on table "public"."doctors" to "service_role";

grant select on table "public"."doctors" to "service_role";

grant trigger on table "public"."doctors" to "service_role";

grant truncate on table "public"."doctors" to "service_role";

grant update on table "public"."doctors" to "service_role";

grant delete on table "public"."patients" to "anon";

grant insert on table "public"."patients" to "anon";

grant references on table "public"."patients" to "anon";

grant select on table "public"."patients" to "anon";

grant trigger on table "public"."patients" to "anon";

grant truncate on table "public"."patients" to "anon";

grant update on table "public"."patients" to "anon";

grant delete on table "public"."patients" to "authenticated";

grant insert on table "public"."patients" to "authenticated";

grant references on table "public"."patients" to "authenticated";

grant select on table "public"."patients" to "authenticated";

grant trigger on table "public"."patients" to "authenticated";

grant truncate on table "public"."patients" to "authenticated";

grant update on table "public"."patients" to "authenticated";

grant delete on table "public"."patients" to "service_role";

grant insert on table "public"."patients" to "service_role";

grant references on table "public"."patients" to "service_role";

grant select on table "public"."patients" to "service_role";

grant trigger on table "public"."patients" to "service_role";

grant truncate on table "public"."patients" to "service_role";

grant update on table "public"."patients" to "service_role";

grant delete on table "public"."profiles" to "anon";

grant insert on table "public"."profiles" to "anon";

grant references on table "public"."profiles" to "anon";

grant select on table "public"."profiles" to "anon";

grant trigger on table "public"."profiles" to "anon";

grant truncate on table "public"."profiles" to "anon";

grant update on table "public"."profiles" to "anon";

grant delete on table "public"."profiles" to "authenticated";

grant insert on table "public"."profiles" to "authenticated";

grant references on table "public"."profiles" to "authenticated";

grant select on table "public"."profiles" to "authenticated";

grant trigger on table "public"."profiles" to "authenticated";

grant truncate on table "public"."profiles" to "authenticated";

grant update on table "public"."profiles" to "authenticated";

grant delete on table "public"."profiles" to "service_role";

grant insert on table "public"."profiles" to "service_role";

grant references on table "public"."profiles" to "service_role";

grant select on table "public"."profiles" to "service_role";

grant trigger on table "public"."profiles" to "service_role";

grant truncate on table "public"."profiles" to "service_role";

grant update on table "public"."profiles" to "service_role";

grant delete on table "public"."reviews" to "anon";

grant insert on table "public"."reviews" to "anon";

grant references on table "public"."reviews" to "anon";

grant select on table "public"."reviews" to "anon";

grant trigger on table "public"."reviews" to "anon";

grant truncate on table "public"."reviews" to "anon";

grant update on table "public"."reviews" to "anon";

grant delete on table "public"."reviews" to "authenticated";

grant insert on table "public"."reviews" to "authenticated";

grant references on table "public"."reviews" to "authenticated";

grant select on table "public"."reviews" to "authenticated";

grant trigger on table "public"."reviews" to "authenticated";

grant truncate on table "public"."reviews" to "authenticated";

grant update on table "public"."reviews" to "authenticated";

grant delete on table "public"."reviews" to "service_role";

grant insert on table "public"."reviews" to "service_role";

grant references on table "public"."reviews" to "service_role";

grant select on table "public"."reviews" to "service_role";

grant trigger on table "public"."reviews" to "service_role";

grant truncate on table "public"."reviews" to "service_role";

grant update on table "public"."reviews" to "service_role";

grant delete on table "public"."services" to "anon";

grant insert on table "public"."services" to "anon";

grant references on table "public"."services" to "anon";

grant select on table "public"."services" to "anon";

grant trigger on table "public"."services" to "anon";

grant truncate on table "public"."services" to "anon";

grant update on table "public"."services" to "anon";

grant delete on table "public"."services" to "authenticated";

grant insert on table "public"."services" to "authenticated";

grant references on table "public"."services" to "authenticated";

grant select on table "public"."services" to "authenticated";

grant trigger on table "public"."services" to "authenticated";

grant truncate on table "public"."services" to "authenticated";

grant update on table "public"."services" to "authenticated";

grant delete on table "public"."services" to "service_role";

grant insert on table "public"."services" to "service_role";

grant references on table "public"."services" to "service_role";

grant select on table "public"."services" to "service_role";

grant trigger on table "public"."services" to "service_role";

grant truncate on table "public"."services" to "service_role";

grant update on table "public"."services" to "service_role";

grant delete on table "public"."testimonials" to "anon";

grant insert on table "public"."testimonials" to "anon";

grant references on table "public"."testimonials" to "anon";

grant select on table "public"."testimonials" to "anon";

grant trigger on table "public"."testimonials" to "anon";

grant truncate on table "public"."testimonials" to "anon";

grant update on table "public"."testimonials" to "anon";

grant delete on table "public"."testimonials" to "authenticated";

grant insert on table "public"."testimonials" to "authenticated";

grant references on table "public"."testimonials" to "authenticated";

grant select on table "public"."testimonials" to "authenticated";

grant trigger on table "public"."testimonials" to "authenticated";

grant truncate on table "public"."testimonials" to "authenticated";

grant update on table "public"."testimonials" to "authenticated";

grant delete on table "public"."testimonials" to "service_role";

grant insert on table "public"."testimonials" to "service_role";

grant references on table "public"."testimonials" to "service_role";

grant select on table "public"."testimonials" to "service_role";

grant trigger on table "public"."testimonials" to "service_role";

grant truncate on table "public"."testimonials" to "service_role";

grant update on table "public"."testimonials" to "service_role";


  create policy "Admins and Receptionists can delete reviews"
  on "public"."reviews"
  as permissive
  for delete
  to public
using ((EXISTS ( SELECT 1
   FROM public.profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['ADMIN'::text, 'RECEPTIONIST'::text]))))));



  create policy "Anyone can see reviews"
  on "public"."reviews"
  as permissive
  for select
  to public
using (true);



  create policy "Users can insert their own review"
  on "public"."reviews"
  as permissive
  for insert
  to public
with check ((auth.uid() = user_id));


CREATE TRIGGER set_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_departments_updated_at BEFORE UPDATE ON public.departments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_doctor_schedules_updated_at BEFORE UPDATE ON public.doctor_schedules FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_doctors_updated_at BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_patients_updated_at BEFORE UPDATE ON public.patients FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_medical_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();


