-- امسح كل الجداول + القيود + أي حاجة موجودة
drop schema if exists public cascade;

-- إعادة إنشاء schema نظيف
create schema public;

-- إعادة صلاحيات Supabase الأساسية
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all on schema public to postgres, service_role;

-- إعادة extensions المهمة
create extension if not exists pgcrypto;
create extension if not exists "uuid-ossp";