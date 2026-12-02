--
-- PostgreSQL database dump
--

\restrict Dyx0DbBlh4HPEtxLNzWdCvo4Wxts2HoDvu7304dxSnBmFeDVeT8SSO6jtV8EGjk

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: AdCategory; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."AdCategory" AS ENUM (
    'parts_sale',
    'parts_buy',
    'services',
    'rent',
    'other'
);


ALTER TYPE public."AdCategory" OWNER TO gsk_app;

--
-- Name: AdStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."AdStatus" AS ENUM (
    'draft',
    'pending',
    'published',
    'rejected',
    'archived'
);


ALTER TYPE public."AdStatus" OWNER TO gsk_app;

--
-- Name: AdjustmentType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."AdjustmentType" AS ENUM (
    'surcharge',
    'refund',
    'transfer',
    'reading_fix',
    'tariff_fix',
    'recalculation',
    'correction',
    'discount',
    'penalty',
    'write_off'
);


ALTER TYPE public."AdjustmentType" OWNER TO gsk_app;

--
-- Name: AppealStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."AppealStatus" AS ENUM (
    'new',
    'in_progress',
    'resolved',
    'rejected'
);


ALTER TYPE public."AppealStatus" OWNER TO gsk_app;

--
-- Name: AppealTopic; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."AppealTopic" AS ENUM (
    'access',
    'metering',
    'payment',
    'negative_reading',
    'meter_replacement',
    'other'
);


ALTER TYPE public."AppealTopic" OWNER TO gsk_app;

--
-- Name: ChargeSource; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ChargeSource" AS ENUM (
    'reading',
    'average',
    'norm',
    'manual',
    'adjustment',
    'debt_carryover',
    'debt_payment'
);


ALTER TYPE public."ChargeSource" OWNER TO gsk_app;

--
-- Name: ChargeStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ChargeStatus" AS ENUM (
    'pending',
    'awaiting_payment',
    'paid',
    'overdue',
    'cancelled',
    'partial'
);


ALTER TYPE public."ChargeStatus" OWNER TO gsk_app;

--
-- Name: DocumentStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."DocumentStatus" AS ENUM (
    'draft',
    'active',
    'repealed'
);


ALTER TYPE public."DocumentStatus" OWNER TO gsk_app;

--
-- Name: DocumentType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."DocumentType" AS ENUM (
    'general_meeting',
    'board_report',
    'board_decision',
    'announcement',
    'other'
);


ALTER TYPE public."DocumentType" OWNER TO gsk_app;

--
-- Name: GarageStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."GarageStatus" AS ENUM (
    'active',
    'archived',
    'no_owner',
    'disabled',
    'inactive',
    'under_construction'
);


ALTER TYPE public."GarageStatus" OWNER TO gsk_app;

--
-- Name: ImportRowStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ImportRowStatus" AS ENUM (
    'success',
    'error',
    'warning',
    'skipped'
);


ALTER TYPE public."ImportRowStatus" OWNER TO gsk_app;

--
-- Name: ImportStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ImportStatus" AS ENUM (
    'uploaded',
    'processing',
    'preview',
    'completed',
    'failed',
    'cancelled'
);


ALTER TYPE public."ImportStatus" OWNER TO gsk_app;

--
-- Name: ImportType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ImportType" AS ENUM (
    'garages',
    'owners',
    'owner_garage',
    'meters',
    'debts'
);


ALTER TYPE public."ImportType" OWNER TO gsk_app;

--
-- Name: MeterStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."MeterStatus" AS ENUM (
    'active',
    'replaced',
    'removed',
    'under_check',
    'inactive',
    'faulty'
);


ALTER TYPE public."MeterStatus" OWNER TO gsk_app;

--
-- Name: MeteringType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."MeteringType" AS ENUM (
    'single',
    'dual'
);


ALTER TYPE public."MeteringType" OWNER TO gsk_app;

--
-- Name: NewsCategory; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."NewsCategory" AS ENUM (
    'important',
    'electricity',
    'documents',
    'meetings',
    'improvement',
    'announcements',
    'other'
);


ALTER TYPE public."NewsCategory" OWNER TO gsk_app;

--
-- Name: NewsPriority; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."NewsPriority" AS ENUM (
    'normal',
    'important',
    'urgent'
);


ALTER TYPE public."NewsPriority" OWNER TO gsk_app;

--
-- Name: NewsStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."NewsStatus" AS ENUM (
    'draft',
    'scheduled',
    'published',
    'archived',
    'unpublished'
);


ALTER TYPE public."NewsStatus" OWNER TO gsk_app;

--
-- Name: NotificationChannel; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."NotificationChannel" AS ENUM (
    'sms',
    'email',
    'push',
    'internal'
);


ALTER TYPE public."NotificationChannel" OWNER TO gsk_app;

--
-- Name: NotificationStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."NotificationStatus" AS ENUM (
    'queued',
    'sent',
    'delivered',
    'failed'
);


ALTER TYPE public."NotificationStatus" OWNER TO gsk_app;

--
-- Name: OwnershipType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."OwnershipType" AS ENUM (
    'owner',
    'co_owner',
    'tenant',
    'family',
    'other'
);


ALTER TYPE public."OwnershipType" OWNER TO gsk_app;

--
-- Name: PaymentAttemptStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."PaymentAttemptStatus" AS ENUM (
    'created',
    'pending',
    'processing',
    'succeeded',
    'failed',
    'expired',
    'canceled'
);


ALTER TYPE public."PaymentAttemptStatus" OWNER TO gsk_app;

--
-- Name: PaymentProvider; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."PaymentProvider" AS ENUM (
    'yookassa',
    'cloudpayments',
    'sberbank',
    'tinkoff',
    'manual',
    'other'
);


ALTER TYPE public."PaymentProvider" OWNER TO gsk_app;

--
-- Name: PaymentStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."PaymentStatus" AS ENUM (
    'pending',
    'succeeded',
    'failed',
    'refunded',
    'canceled'
);


ALTER TYPE public."PaymentStatus" OWNER TO gsk_app;

--
-- Name: PaymentType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."PaymentType" AS ENUM (
    'electricity',
    'debt_payment',
    'debt_carryover',
    'membership_fee',
    'maintenance_fee',
    'targeted_fee',
    'penalty',
    'adjustment',
    'garage_connection',
    'meter_replacement',
    'parking_guarded_daily',
    'parking_guarded_month',
    'tow_territory',
    'tow_call',
    'lift_rent',
    'box_rent_daily',
    'box_rent_month'
);


ALTER TYPE public."PaymentType" OWNER TO gsk_app;

--
-- Name: PhoneStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."PhoneStatus" AS ENUM (
    'pending_confirmation',
    'confirmed',
    'disabled',
    'archived'
);


ALTER TYPE public."PhoneStatus" OWNER TO gsk_app;

--
-- Name: ProblemStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ProblemStatus" AS ENUM (
    'new',
    'in_progress',
    'resolved',
    'ignored'
);


ALTER TYPE public."ProblemStatus" OWNER TO gsk_app;

--
-- Name: ProblemType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ProblemType" AS ENUM (
    'negative_reading_attempts',
    'no_readings_multiple_periods',
    'repeated_payment_failures',
    'other',
    'seal_violation'
);


ALTER TYPE public."ProblemType" OWNER TO gsk_app;

--
-- Name: ReadingSource; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ReadingSource" AS ENUM (
    'owner',
    'admin',
    'import',
    'operator',
    'system'
);


ALTER TYPE public."ReadingSource" OWNER TO gsk_app;

--
-- Name: ReadingStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."ReadingStatus" AS ENUM (
    'submitted',
    'verified',
    'rejected',
    'requires_check',
    'pending'
);


ALTER TYPE public."ReadingStatus" OWNER TO gsk_app;

--
-- Name: TariffStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."TariffStatus" AS ENUM (
    'draft',
    'active',
    'archived'
);


ALTER TYPE public."TariffStatus" OWNER TO gsk_app;

--
-- Name: TariffType; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."TariffType" AS ENUM (
    'single',
    'dual'
);


ALTER TYPE public."TariffType" OWNER TO gsk_app;

--
-- Name: TariffUnit; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."TariffUnit" AS ENUM (
    'hour',
    'day',
    'month',
    'unit',
    't1_t2'
);


ALTER TYPE public."TariffUnit" OWNER TO gsk_app;

--
-- Name: UserRole; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."UserRole" AS ENUM (
    'owner',
    'accountant',
    'chairman',
    'admin',
    'moderator',
    'electrician',
    'senior'
);


ALTER TYPE public."UserRole" OWNER TO gsk_app;

--
-- Name: UserStatus; Type: TYPE; Schema: public; Owner: gsk_app
--

CREATE TYPE public."UserStatus" AS ENUM (
    'active',
    'blocked',
    'archived'
);


ALTER TYPE public."UserStatus" OWNER TO gsk_app;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO gsk_app;

--
-- Name: ad_photos; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.ad_photos (
    id text NOT NULL,
    ad_id text NOT NULL,
    url text NOT NULL,
    sort_order integer DEFAULT 0 NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.ad_photos OWNER TO gsk_app;

--
-- Name: adjustments; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.adjustments (
    id text NOT NULL,
    charge_id text,
    payment_id text,
    type public."AdjustmentType" NOT NULL,
    amount numeric(12,2) NOT NULL,
    reason text NOT NULL,
    period timestamp(3) without time zone,
    author_id text,
    document_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.adjustments OWNER TO gsk_app;

--
-- Name: ads; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.ads (
    id text NOT NULL,
    user_id text NOT NULL,
    category public."AdCategory" NOT NULL,
    title text NOT NULL,
    body text NOT NULL,
    price numeric(12,2),
    price_negotiable boolean DEFAULT false NOT NULL,
    contact_phone text,
    contact_method text,
    status public."AdStatus" DEFAULT 'draft'::public."AdStatus" NOT NULL,
    moderation_comment text,
    moderated_by_id text,
    published_at timestamp(3) without time zone,
    expires_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.ads OWNER TO gsk_app;

--
-- Name: appeals; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.appeals (
    id text NOT NULL,
    user_id text,
    topic public."AppealTopic" NOT NULL,
    subject text NOT NULL,
    body text NOT NULL,
    contact_phone text,
    contact_email text,
    status public."AppealStatus" DEFAULT 'new'::public."AppealStatus" NOT NULL,
    assigned_to_id text,
    resolution text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    is_read_by_owner boolean DEFAULT true NOT NULL,
    garage_id text
);


ALTER TABLE public.appeals OWNER TO gsk_app;

--
-- Name: audit_log; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.audit_log (
    id text NOT NULL,
    actor_id text,
    actor_role text,
    action text NOT NULL,
    entity_type text,
    entity_id text,
    before jsonb,
    after jsonb,
    reason text,
    ip text,
    user_agent text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.audit_log OWNER TO gsk_app;

--
-- Name: auth_codes; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.auth_codes (
    id text NOT NULL,
    phone text NOT NULL,
    code text NOT NULL,
    expires_at timestamp(3) without time zone NOT NULL,
    attempts integer DEFAULT 0 NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.auth_codes OWNER TO gsk_app;

--
-- Name: charges; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.charges (
    id text NOT NULL,
    garage_id text NOT NULL,
    owner_id text NOT NULL,
    meter_id text,
    reading_id text,
    period timestamp(3) without time zone NOT NULL,
    payment_type public."PaymentType" NOT NULL,
    consumption_t1 numeric(12,2),
    consumption_t2 numeric(12,2),
    tariff_t1 numeric(10,2),
    tariff_t2 numeric(10,2),
    amount numeric(12,2) NOT NULL,
    tariff_set_id text,
    source public."ChargeSource" NOT NULL,
    is_provisional boolean DEFAULT false NOT NULL,
    recalculated_at timestamp(3) without time zone,
    recalculated_by_reading_id text,
    paid_amount numeric(12,2) DEFAULT 0 NOT NULL,
    attempt_in_progress boolean DEFAULT false NOT NULL,
    last_attempt_at timestamp(3) without time zone,
    status public."ChargeStatus" DEFAULT 'pending'::public."ChargeStatus" NOT NULL,
    previous_reading_id text,
    previous_reading_source text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.charges OWNER TO gsk_app;

--
-- Name: cooperative_settings; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.cooperative_settings (
    id text NOT NULL,
    name text DEFAULT 'ГСК «Контакт»'::text NOT NULL,
    address text,
    inn text,
    ogrn text,
    start_date timestamp(3) without time zone NOT NULL,
    chairman_user_id text,
    average_months integer DEFAULT 3 NOT NULL,
    norm_kwh_per_month numeric(10,2) DEFAULT 200 NOT NULL,
    max_months_without_readings integer DEFAULT 3 NOT NULL,
    reading_period_start_day integer DEFAULT 25 NOT NULL,
    reading_period_end_day integer DEFAULT 5 NOT NULL,
    payment_due_days integer DEFAULT 10 NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.cooperative_settings OWNER TO gsk_app;

--
-- Name: debt_settlement_payments; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.debt_settlement_payments (
    id text NOT NULL,
    settlement_id text NOT NULL,
    period timestamp(3) without time zone NOT NULL,
    amount numeric(12,2) NOT NULL,
    charge_id text,
    status text DEFAULT 'pending'::text NOT NULL,
    paid_at timestamp(3) without time zone
);


ALTER TABLE public.debt_settlement_payments OWNER TO gsk_app;

--
-- Name: debt_settlement_proposals; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.debt_settlement_proposals (
    id text NOT NULL,
    owner_id text NOT NULL,
    garage_id text NOT NULL,
    total_debt numeric(12,2) NOT NULL,
    proposed_months integer NOT NULL,
    proposed_monthly_amount numeric(12,2) NOT NULL,
    proposed_start_period timestamp(3) without time zone NOT NULL,
    status text DEFAULT 'draft'::text NOT NULL,
    sent_at timestamp(3) without time zone,
    responded_at timestamp(3) without time zone,
    rejection_reason text,
    board_decision_document_id text,
    created_by_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.debt_settlement_proposals OWNER TO gsk_app;

--
-- Name: debt_settlements; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.debt_settlements (
    id text NOT NULL,
    owner_id text NOT NULL,
    garage_id text NOT NULL,
    total_amount numeric(12,2) NOT NULL,
    months integer NOT NULL,
    monthly_amount numeric(12,2) NOT NULL,
    paid_amount numeric(12,2) DEFAULT 0 NOT NULL,
    remaining_amount numeric(12,2) NOT NULL,
    start_period timestamp(3) without time zone NOT NULL,
    end_period timestamp(3) without time zone NOT NULL,
    status text DEFAULT 'active'::text NOT NULL,
    document_id text,
    owner_consent_at timestamp(3) without time zone,
    created_by_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.debt_settlements OWNER TO gsk_app;

--
-- Name: documents; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.documents (
    id text NOT NULL,
    type public."DocumentType" NOT NULL,
    number text,
    title text NOT NULL,
    description text,
    status public."DocumentStatus" DEFAULT 'draft'::public."DocumentStatus" NOT NULL,
    adopted_at timestamp(3) without time zone,
    published_at timestamp(3) without time zone,
    pdf_url text,
    version integer DEFAULT 1 NOT NULL,
    replaces_document_id text,
    published_by_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    requires_auth boolean DEFAULT true NOT NULL
);


ALTER TABLE public.documents OWNER TO gsk_app;

--
-- Name: garage_balances; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.garage_balances (
    garage_id text NOT NULL,
    balance numeric(12,2) DEFAULT 0 NOT NULL,
    debt_amount numeric(12,2) DEFAULT 0 NOT NULL,
    advance_amount numeric(12,2) DEFAULT 0 NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.garage_balances OWNER TO gsk_app;

--
-- Name: garages; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.garages (
    id text NOT NULL,
    block text NOT NULL,
    "row" text NOT NULL,
    number integer NOT NULL,
    status public."GarageStatus" DEFAULT 'active'::public."GarageStatus" NOT NULL,
    area_sqm numeric(10,2),
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    cadastral_number text,
    floors integer DEFAULT 1 NOT NULL,
    notes text
);


ALTER TABLE public.garages OWNER TO gsk_app;

--
-- Name: import_batches; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.import_batches (
    id text NOT NULL,
    type public."ImportType" NOT NULL,
    file_url text,
    file_name text,
    file_size integer,
    status public."ImportStatus" DEFAULT 'uploaded'::public."ImportStatus" NOT NULL,
    total_rows integer DEFAULT 0 NOT NULL,
    success_rows integer DEFAULT 0 NOT NULL,
    error_rows integer DEFAULT 0 NOT NULL,
    warning_rows integer DEFAULT 0 NOT NULL,
    errors jsonb,
    uploaded_by_id text,
    uploaded_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    processed_at timestamp(3) without time zone,
    confirmed_at timestamp(3) without time zone,
    confirmed_by_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.import_batches OWNER TO gsk_app;

--
-- Name: import_rows; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.import_rows (
    id text NOT NULL,
    batch_id text NOT NULL,
    row_number integer NOT NULL,
    raw_data jsonb,
    parsed_data jsonb,
    status public."ImportRowStatus" NOT NULL,
    error_message text,
    error_field text,
    entity_id text,
    entity_type text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.import_rows OWNER TO gsk_app;

--
-- Name: legal_debts; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.legal_debts (
    id text NOT NULL,
    owner_id text NOT NULL,
    garage_id text NOT NULL,
    amount numeric(12,2) NOT NULL,
    period_from timestamp(3) without time zone NOT NULL,
    period_to timestamp(3) without time zone NOT NULL,
    court_case_number text,
    court_date timestamp(3) without time zone,
    status text DEFAULT 'pre_trial'::text NOT NULL,
    notes text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.legal_debts OWNER TO gsk_app;

--
-- Name: meter_replacements; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.meter_replacements (
    id text NOT NULL,
    old_meter_id text NOT NULL,
    new_meter_id text NOT NULL,
    replaced_at timestamp(3) without time zone NOT NULL,
    old_final_reading_t1 numeric(12,2) NOT NULL,
    old_final_reading_t2 numeric(12,2),
    reason text NOT NULL,
    performed_by_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.meter_replacements OWNER TO gsk_app;

--
-- Name: meters; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.meters (
    id text NOT NULL,
    garage_id text NOT NULL,
    serial_number text NOT NULL,
    metering_type public."MeteringType" NOT NULL,
    initial_reading_t1 numeric(12,2) NOT NULL,
    initial_reading_t2 numeric(12,2),
    initial_reading_date timestamp(3) without time zone NOT NULL,
    installed_at timestamp(3) without time zone,
    removed_at timestamp(3) without time zone,
    status public."MeterStatus" DEFAULT 'active'::public."MeterStatus" NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.meters OWNER TO gsk_app;

--
-- Name: news; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.news (
    id text NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    excerpt text,
    body text NOT NULL,
    category public."NewsCategory" NOT NULL,
    priority public."NewsPriority" DEFAULT 'normal'::public."NewsPriority" NOT NULL,
    status public."NewsStatus" DEFAULT 'draft'::public."NewsStatus" NOT NULL,
    requires_acknowledgement boolean DEFAULT false NOT NULL,
    published_at timestamp(3) without time zone,
    expires_at timestamp(3) without time zone,
    cover_url text,
    author_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.news OWNER TO gsk_app;

--
-- Name: news_acknowledgements; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.news_acknowledgements (
    id text NOT NULL,
    news_id text NOT NULL,
    user_id text NOT NULL,
    acknowledged_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.news_acknowledgements OWNER TO gsk_app;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.notifications (
    id text NOT NULL,
    user_id text,
    type text NOT NULL,
    channel public."NotificationChannel" NOT NULL,
    template_code text,
    payload jsonb,
    status public."NotificationStatus" DEFAULT 'queued'::public."NotificationStatus" NOT NULL,
    sent_at timestamp(3) without time zone,
    delivered_at timestamp(3) without time zone,
    error_message text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.notifications OWNER TO gsk_app;

--
-- Name: owner_balances; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.owner_balances (
    owner_id text NOT NULL,
    balance numeric(12,2) DEFAULT 0 NOT NULL,
    debt_amount numeric(12,2) DEFAULT 0 NOT NULL,
    advance_amount numeric(12,2) DEFAULT 0 NOT NULL,
    pending_refund_amount numeric(12,2) DEFAULT 0 NOT NULL,
    last_charge_at timestamp(3) without time zone,
    last_payment_at timestamp(3) without time zone,
    last_reconciled_at timestamp(3) without time zone,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.owner_balances OWNER TO gsk_app;

--
-- Name: owner_garage; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.owner_garage (
    id text NOT NULL,
    owner_id text NOT NULL,
    garage_id text NOT NULL,
    ownership_type public."OwnershipType" NOT NULL,
    share numeric(5,2) DEFAULT 1.0 NOT NULL,
    started_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ended_at timestamp(3) without time zone
);


ALTER TABLE public.owner_garage OWNER TO gsk_app;

--
-- Name: owners; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.owners (
    id text NOT NULL,
    user_id text,
    full_name text NOT NULL,
    status text DEFAULT 'active'::text NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.owners OWNER TO gsk_app;

--
-- Name: payment_allocations; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.payment_allocations (
    id text NOT NULL,
    payment_id text NOT NULL,
    charge_id text NOT NULL,
    amount numeric(12,2) NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.payment_allocations OWNER TO gsk_app;

--
-- Name: payment_attempts; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.payment_attempts (
    id text NOT NULL,
    charge_id text,
    user_id text,
    amount numeric(12,2) NOT NULL,
    provider public."PaymentProvider" NOT NULL,
    idempotency_key text,
    provider_payment_id text,
    status public."PaymentAttemptStatus" DEFAULT 'created'::public."PaymentAttemptStatus" NOT NULL,
    webhook_payload jsonb,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.payment_attempts OWNER TO gsk_app;

--
-- Name: payments; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.payments (
    id text NOT NULL,
    charge_id text,
    user_id text,
    amount numeric(12,2) NOT NULL,
    payment_type public."PaymentType" NOT NULL,
    provider public."PaymentProvider" NOT NULL,
    provider_payment_id text,
    status public."PaymentStatus" DEFAULT 'pending'::public."PaymentStatus" NOT NULL,
    paid_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    receipt_url text
);


ALTER TABLE public.payments OWNER TO gsk_app;

--
-- Name: problem_garages; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.problem_garages (
    id text NOT NULL,
    garage_id text NOT NULL,
    type public."ProblemType" NOT NULL,
    severity text DEFAULT 'medium'::text NOT NULL,
    details jsonb,
    status public."ProblemStatus" DEFAULT 'new'::public."ProblemStatus" NOT NULL,
    assigned_to_id text,
    resolved_at timestamp(3) without time zone,
    resolution_note text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.problem_garages OWNER TO gsk_app;

--
-- Name: reading_attempts; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.reading_attempts (
    id text NOT NULL,
    meter_id text NOT NULL,
    period timestamp(3) without time zone NOT NULL,
    user_id text,
    entered_t1 numeric(12,2) NOT NULL,
    entered_t2 numeric(12,2),
    previous_t1 numeric(12,2) NOT NULL,
    previous_t2 numeric(12,2),
    calculated_consumption numeric(12,2) NOT NULL,
    reason text NOT NULL,
    resolution text,
    appeal_id text,
    corrected_reading_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.reading_attempts OWNER TO gsk_app;

--
-- Name: readings; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.readings (
    id text NOT NULL,
    meter_id text NOT NULL,
    period timestamp(3) without time zone NOT NULL,
    reading_t1 numeric(12,2) NOT NULL,
    reading_t2 numeric(12,2),
    photo_url text,
    source public."ReadingSource" DEFAULT 'owner'::public."ReadingSource" NOT NULL,
    status public."ReadingStatus" DEFAULT 'submitted'::public."ReadingStatus" NOT NULL,
    is_first boolean DEFAULT false NOT NULL,
    submitted_by_id text,
    submitted_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    verified_by_id text,
    verified_at timestamp(3) without time zone,
    rejection_reason text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.readings OWNER TO gsk_app;

--
-- Name: receipts; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.receipts (
    id text NOT NULL,
    number text NOT NULL,
    payment_id text NOT NULL,
    charge_id text,
    user_id text,
    amount numeric(12,2) NOT NULL,
    pdf_url text,
    issued_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.receipts OWNER TO gsk_app;

--
-- Name: refund_requests; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.refund_requests (
    id text NOT NULL,
    owner_id text NOT NULL,
    payment_id text,
    amount numeric(12,2) NOT NULL,
    reason text NOT NULL,
    card_details jsonb,
    status text DEFAULT 'submitted'::text NOT NULL,
    reviewed_by_id text,
    reviewed_at timestamp(3) without time zone,
    rejection_reason text,
    provider_refund_id text,
    processed_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.refund_requests OWNER TO gsk_app;

--
-- Name: refunds; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.refunds (
    id text NOT NULL,
    request_id text,
    payment_id text NOT NULL,
    owner_id text NOT NULL,
    amount numeric(12,2) NOT NULL,
    provider text NOT NULL,
    provider_refund_id text,
    status text DEFAULT 'pending'::text NOT NULL,
    reason text NOT NULL,
    created_by_id text,
    processed_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.refunds OWNER TO gsk_app;

--
-- Name: sessions; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.sessions (
    id text NOT NULL,
    user_id text NOT NULL,
    token_hash text NOT NULL,
    ip text,
    user_agent text,
    expires_at timestamp(3) without time zone NOT NULL,
    last_activity_at timestamp(3) without time zone,
    revoked_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.sessions OWNER TO gsk_app;

--
-- Name: tariff_sets; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.tariff_sets (
    id text NOT NULL,
    name text NOT NULL,
    payment_type public."PaymentType" DEFAULT 'electricity'::public."PaymentType" NOT NULL,
    tariff_type public."TariffType" NOT NULL,
    price_t1 numeric(10,2) NOT NULL,
    price_t2 numeric(10,2),
    valid_from timestamp(3) without time zone NOT NULL,
    valid_to timestamp(3) without time zone,
    status public."TariffStatus" DEFAULT 'draft'::public."TariffStatus" NOT NULL,
    document_id text,
    created_by_id text,
    replaces_id text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    unit public."TariffUnit" DEFAULT 'month'::public."TariffUnit" NOT NULL
);


ALTER TABLE public.tariff_sets OWNER TO gsk_app;

--
-- Name: user_phones; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.user_phones (
    id text NOT NULL,
    user_id text NOT NULL,
    phone text NOT NULL,
    status public."PhoneStatus" DEFAULT 'pending_confirmation'::public."PhoneStatus" NOT NULL,
    confirmed_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.user_phones OWNER TO gsk_app;

--
-- Name: users; Type: TABLE; Schema: public; Owner: gsk_app
--

CREATE TABLE public.users (
    id text NOT NULL,
    phone text,
    email text,
    full_name text NOT NULL,
    role public."UserRole" NOT NULL,
    status public."UserStatus" DEFAULT 'active'::public."UserStatus" NOT NULL,
    password_hash text,
    last_login_at timestamp(3) without time zone,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    deleted_at timestamp(3) without time zone
);


ALTER TABLE public.users OWNER TO gsk_app;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
cac838ac-9d99-4872-96dc-df2541aad954	9924d039d0d0e693372d4effc2bc2093891f2d99e3ab62f675071e701009e602	2026-11-25 22:34:48.881486+03	20261028193932_init	\N	\N	2026-11-25 22:34:47.703858+03	1
ae9bea32-040f-43f0-a349-f4159189cc7c	1ae8d90491642a6df8b2fab9eecf27328676680352cd1a8d9b4a59dd94832333	2026-11-25 22:34:49.013009+03	20261029133921_add_receipt_url	\N	\N	2026-11-25 22:34:48.88374+03	1
d7785c97-5060-45a3-ae18-b94b370aeddf	abab339d7d8a9130fb1a2440fe37962120954be5cef3caba8d9b43f680dcec8f	2026-11-25 22:34:49.027797+03	20261103190956_add_floors_and_cadastral	\N	\N	2026-11-25 22:34:49.016173+03	1
66882b97-0603-49d4-8696-03fac0f8e22a	bbedc4c6c72c7cd9eb6a45c70351a5ea377531fbe493f30a368c4a7ad36419e8	2026-11-25 22:34:49.084489+03	20261103211001_reorder_garage_fields	\N	\N	2026-11-25 22:34:49.029714+03	1
721b7489-e6ea-44b1-9217-a0da72db0843	a6bbf04ea85cf74ff4bcb14cd687361757831255343f53b001945ae2e41ff654	2026-11-25 22:34:49.263973+03	20261106181847_add_news_author_relation	\N	\N	2026-11-25 22:34:49.087058+03	1
d8161f1a-1785-4b7a-8c0a-1d80d6bd7ac0	98b4382f861c798dfe6b5d8967dd05f2848a2b615a4a12215948843f2df0de9d	2026-11-25 22:34:49.287198+03	20261108063547_add_appeal_relations	\N	\N	2026-11-25 22:34:49.266946+03	1
\.


--
-- Data for Name: ad_photos; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.ad_photos (id, ad_id, url, sort_order, created_at) FROM stdin;
\.


--
-- Data for Name: adjustments; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.adjustments (id, charge_id, payment_id, type, amount, reason, period, author_id, document_id, created_at) FROM stdin;
\.


--
-- Data for Name: ads; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.ads (id, user_id, category, title, body, price, price_negotiable, contact_phone, contact_method, status, moderation_comment, moderated_by_id, published_at, expires_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: appeals; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.appeals (id, user_id, topic, subject, body, contact_phone, contact_email, status, assigned_to_id, resolution, created_at, updated_at, is_read_by_owner, garage_id) FROM stdin;
a13a4e6b-639c-4ef5-9f65-d72992aa7957	e2385921-6702-4b3d-9897-fcdea549149e	meter_replacement	сгорел счётчик	Мне надо заменить счётчик в воскресенье, с 10 до 13 часов	\N	\N	in_progress	978f5ca1-7ffb-408f-ac58-a97db60e75f5	Передал вашу заявку электрику. Он вам должен позвонить и согласовать время.	2026-11-26 21:18:00.984	2026-11-29 22:21:55.462	t	\N
\.


--
-- Data for Name: audit_log; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.audit_log (id, actor_id, actor_role, action, entity_type, entity_id, before, after, reason, ip, user_agent, created_at) FROM stdin;
\.


--
-- Data for Name: auth_codes; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.auth_codes (id, phone, code, expires_at, attempts, created_at) FROM stdin;
\.


--
-- Data for Name: charges; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.charges (id, garage_id, owner_id, meter_id, reading_id, period, payment_type, consumption_t1, consumption_t2, tariff_t1, tariff_t2, amount, tariff_set_id, source, is_provisional, recalculated_at, recalculated_by_reading_id, paid_amount, attempt_in_progress, last_attempt_at, status, previous_reading_id, previous_reading_source, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: cooperative_settings; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.cooperative_settings (id, name, address, inn, ogrn, start_date, chairman_user_id, average_months, norm_kwh_per_month, max_months_without_readings, reading_period_start_day, reading_period_end_day, payment_due_days, updated_at) FROM stdin;
170a1422-7ee0-416b-b68c-df8ab411b1fb	ГСК «Контакт»	164500, Архангельская область, г. Северодвинск, ул. Окружная, д. 28	2902027646	1032901001968	2026-11-28 14:53:56.645	\N	3	200.00	2	25	5	10	2026-11-28 14:53:56.663
\.


--
-- Data for Name: debt_settlement_payments; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.debt_settlement_payments (id, settlement_id, period, amount, charge_id, status, paid_at) FROM stdin;
\.


--
-- Data for Name: debt_settlement_proposals; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.debt_settlement_proposals (id, owner_id, garage_id, total_debt, proposed_months, proposed_monthly_amount, proposed_start_period, status, sent_at, responded_at, rejection_reason, board_decision_document_id, created_by_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: debt_settlements; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.debt_settlements (id, owner_id, garage_id, total_amount, months, monthly_amount, paid_amount, remaining_amount, start_period, end_period, status, document_id, owner_consent_at, created_by_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: documents; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.documents (id, type, number, title, description, status, adopted_at, published_at, pdf_url, version, replaces_document_id, published_by_id, created_at, updated_at, requires_auth) FROM stdin;
d7815dda-2a4e-4c7f-ae80-3da83c3f591b	other	\N	Политика обработки персональных данных	\N	active	2026-11-30 00:00:00	2026-11-29 21:46:21.367	/uploads/documents/doc_1795988781294_document.pdf	1	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	2026-11-29 21:46:21.394	2026-11-29 21:46:21.394	f
\.


--
-- Data for Name: garage_balances; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.garage_balances (garage_id, balance, debt_amount, advance_amount, updated_at) FROM stdin;
\.


--
-- Data for Name: garages; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.garages (id, block, "row", number, status, area_sqm, created_at, updated_at, cadastral_number, floors, notes) FROM stdin;
a6ec5679-49ce-4367-9db5-76ceb183485a	1	1	17	active	\N	2026-11-25 19:53:02.271	2026-11-25 19:53:02.271	\N	1	\N
26fdd902-0f50-4894-b1b9-af14107e7436	1	6	1	active	33.00	2026-11-25 20:14:01.847	2026-11-25 20:30:40.905	29:01:000000:00	1	\N
cef0ef50-c2d7-46b3-85e8-bd5ac97f2ab7	1	6	2	active	33.00	2026-11-25 20:14:02.306	2026-11-25 20:30:40.938	\N	1	\N
3eb223e5-71b1-4e4b-b587-70988a37e519	1	6	3	active	33.00	2026-11-25 20:14:02.344	2026-11-25 20:30:41.023	\N	1	\N
438552da-c681-402b-bd4b-88fef6011999	1	6	4	active	33.00	2026-11-25 20:14:02.377	2026-11-25 20:30:41.039	\N	1	\N
907d2d5f-16fc-40f0-b2f4-2c8d218d03d2	1	6	5	active	33.00	2026-11-25 20:14:02.423	2026-11-25 20:30:41.056	\N	1	\N
5e1dfab7-4217-4e66-9c6f-7061fb8d9d4f	1	6	6	active	33.00	2026-11-25 20:14:02.44	2026-11-25 20:30:41.077	\N	1	\N
864b4ff9-78fd-4a87-9120-890ee87d29f8	1	6	7	active	33.00	2026-11-25 20:14:02.463	2026-11-25 20:30:41.127	\N	1	\N
3914c4f2-9f0f-46c1-825d-1309e2d17d47	1	6	8	active	33.00	2026-11-25 20:14:02.495	2026-11-25 20:30:41.169	\N	1	\N
ce443af3-5753-49f5-96ae-c203c8869d7c	1	6	9	active	33.00	2026-11-25 20:14:02.538	2026-11-25 20:30:41.178	\N	1	\N
eea35016-6700-4795-b92d-e24eed51af01	1	6	10	active	33.00	2026-11-25 20:14:02.562	2026-11-25 20:30:41.193	\N	1	\N
6ed33828-4260-4561-b292-20ff6581252c	1	6	11	active	33.00	2026-11-25 20:14:02.597	2026-11-25 20:30:41.212	\N	1	\N
4a94bf3e-844e-45e7-b86f-8f0d4f7a46bc	1	6	12	active	33.00	2026-11-25 20:14:02.639	2026-11-25 20:30:41.243	\N	1	\N
f789e0c6-fc31-409e-b80f-a6b14f03e7eb	1	6	13	active	33.00	2026-11-25 20:14:02.679	2026-11-25 20:30:41.261	\N	1	\N
37521536-99f9-4812-922a-b3949e392033	1	6	14	active	33.00	2026-11-25 20:14:02.71	2026-11-25 20:30:41.327	\N	1	\N
e3be322f-e8de-45c5-9f2d-7caea66d3686	1	6	15	active	33.00	2026-11-25 20:14:02.737	2026-11-25 20:30:41.394	\N	1	\N
bee08ee8-8075-48f9-aa24-26fc7b44858c	1	6	16	active	33.00	2026-11-25 20:14:02.771	2026-11-25 20:30:41.427	\N	1	\N
8a2aa5b2-c341-4717-ac83-b2b95bf68771	1	6	17	active	33.00	2026-11-25 20:14:02.827	2026-11-25 20:30:41.471	\N	1	\N
413b77e7-9fc2-4129-82e8-d301c0ab0e07	1	6	18	active	33.00	2026-11-25 20:14:02.839	2026-11-25 20:30:41.491	\N	1	\N
6608cbc0-0cba-4c60-808d-302b0c6c0e60	1	6	19	active	33.00	2026-11-25 20:14:02.85	2026-11-25 20:30:41.537	\N	1	\N
57491b23-37d1-4ff5-9bd8-88b5a6936074	1	6	20	active	33.00	2026-11-25 20:14:02.881	2026-11-25 20:30:41.558	\N	1	\N
922f149f-4210-4f2f-a7db-22024f60243e	1	6	21	active	33.00	2026-11-25 20:14:02.919	2026-11-25 20:30:41.594	\N	1	\N
76d88cc5-e0c8-437d-bd8c-ff74cf36d8a2	1	6	22	active	33.00	2026-11-25 20:14:02.947	2026-11-25 20:30:41.661	\N	1	\N
c50e4d68-0913-4668-b957-bba734aa13ad	1	6	23	active	33.00	2026-11-25 20:14:02.962	2026-11-25 20:30:41.812	\N	1	\N
ce5e6e71-f4c1-40e1-b209-f3e5a208e8a0	1	6	24	active	33.00	2026-11-25 20:14:03.002	2026-11-25 20:30:41.857	\N	1	\N
554f01ed-ef27-4e24-a888-88255fe9851c	1	6	25	active	33.00	2026-11-25 20:14:03.014	2026-11-25 20:30:41.878	\N	1	\N
93ef2656-46e5-4dae-bfa9-9ba21d2aa2f6	1	6	26	active	33.00	2026-11-25 20:14:03.061	2026-11-25 20:30:42.359	\N	1	\N
82ff7b56-9834-418d-a1ec-1653746c7692	2	6	27	active	33.00	2026-11-25 20:14:03.346	2026-11-25 20:30:42.388	\N	1	\N
2f7f75f3-8fe5-45eb-a636-7d2e843f6f69	2	6	28	active	33.00	2026-11-25 20:14:03.374	2026-11-25 20:30:42.44	\N	1	\N
253bcf1c-38d7-4197-b16b-ddc52aa30f75	2	6	29	active	33.00	2026-11-25 20:14:03.457	2026-11-25 20:30:42.476	\N	1	\N
378c42ab-432d-4f84-92d1-cbff11824440	2	6	30	active	33.00	2026-11-25 20:14:03.51	2026-11-25 20:30:42.685	\N	1	\N
f739b58d-b734-45cf-bf18-dc463248b8d3	2	6	31	active	33.00	2026-11-25 20:14:03.561	2026-11-30 13:28:24.855	\N	1	\N
cf9e94d0-9509-4ddb-b673-0129c3d82c2e	2	6	32	active	33.00	2026-11-25 20:14:03.878	2026-11-25 20:30:42.776	\N	1	\N
c551e26a-43be-466c-9823-b6f4a7c0229c	2	6	33	active	33.00	2026-11-25 20:14:03.895	2026-11-25 20:30:42.822	\N	1	\N
cd70be99-4709-41ad-aa9f-d5e5a0ee08bf	2	6	34	active	33.00	2026-11-25 20:30:42.843	2026-11-25 20:30:42.843	\N	1	\N
6af8c785-c36e-4f4e-96c8-7e5ac02b818a	2	6	35	active	33.00	2026-11-25 20:30:42.908	2026-11-25 20:30:42.908	\N	1	\N
7edd7cae-d4d7-4a99-8f5b-0f02c0f83527	2	6	36	active	33.00	2026-11-25 20:30:42.924	2026-11-25 20:30:42.924	\N	1	\N
3b1c1101-bc62-413a-b7d0-176a3158f98e	2	6	37	active	33.00	2026-11-25 20:30:42.973	2026-11-25 20:30:42.973	\N	1	\N
83c12fef-4ca0-4dd0-ae6b-dc6d6c9983bc	2	6	38	active	33.00	2026-11-25 20:30:43.045	2026-11-25 20:30:43.045	\N	1	\N
41b913cc-6408-4591-a798-a33e94f4988b	2	6	39	active	33.00	2026-11-25 20:30:43.058	2026-11-25 20:30:43.058	\N	1	\N
d2b9c36a-0d26-4c79-acca-34b05d6a3c06	2	6	40	active	33.00	2026-11-25 20:30:43.084	2026-11-25 20:30:43.084	\N	1	\N
68364512-3904-4259-addc-86ea2131972b	2	6	41	active	33.00	2026-11-25 20:30:43.127	2026-11-25 20:30:43.127	\N	1	\N
a2b6c0b1-3c15-4397-b96f-c79c04f5f1e2	2	6	42	active	33.00	2026-11-25 20:30:43.193	2026-11-25 20:30:43.193	\N	1	\N
736f2eee-5aca-43ea-acdb-28e6219a2b86	2	6	43	active	33.00	2026-11-25 20:30:43.212	2026-11-25 20:30:43.212	\N	1	\N
71237665-3a3a-4a09-88d8-d93a147c9b36	2	6	44	active	33.00	2026-11-25 20:30:43.391	2026-11-25 20:30:43.391	\N	1	\N
cd84310e-1c78-4129-ae31-46b438ce4cb5	2	6	45	active	33.00	2026-11-25 20:30:44.059	2026-11-25 20:30:44.059	\N	1	\N
fc6e253e-6726-4358-9a84-9fb143a35897	2	6	46	active	33.00	2026-11-25 20:30:44.268	2026-11-25 20:30:44.268	\N	1	\N
92237e57-ff23-4acc-af51-3ebaf557d4ea	2	6	47	active	33.00	2026-11-25 20:30:44.304	2026-11-25 20:30:44.304	\N	1	\N
d55507ec-b84c-4dca-8679-f7c7e16cc0ce	2	6	48	active	33.00	2026-11-25 20:30:44.359	2026-11-25 20:30:44.359	\N	1	\N
04e57dbd-6ff2-46b4-929b-d7359ba97d1f	2	6	49	active	33.00	2026-11-25 20:30:44.378	2026-11-25 20:30:44.378	\N	1	\N
5f90aa81-4207-4dc6-a53a-36c026107a83	2	6	50	active	33.00	2026-11-25 20:30:44.426	2026-11-25 20:30:44.426	\N	1	\N
fcf073ce-ab9e-4140-a876-3905cf249b4d	2	6	51	active	33.00	2026-11-25 20:30:45.087	2026-11-25 20:30:45.087	\N	1	\N
41f6f47f-f0ca-436b-a680-49264651ac05	2	6	52	active	33.00	2026-11-25 20:30:45.306	2026-11-25 20:30:45.306	\N	1	\N
ce6c67ff-3296-4eed-9414-1ed1f159502f	2	6	53	active	33.00	2026-11-25 20:30:45.343	2026-11-25 20:30:45.343	\N	1	\N
6d63f929-51c7-4689-aa41-f0142a16e3d0	2	6	55	active	33.00	2026-11-25 20:30:45.407	2026-11-25 20:30:45.407	\N	1	\N
f26485bd-ef66-4cde-ba9c-d42b6bd02ebf	2	6	56	active	33.00	2026-11-25 20:30:45.439	2026-11-25 20:30:45.439	\N	1	\N
6fd50fae-14b6-4e59-9fb7-dd9cd1e329c7	2	6	57	active	33.00	2026-11-25 20:30:45.462	2026-11-25 20:30:45.462	\N	1	\N
a36224f7-75d1-42c3-a4f2-e5464f5321a4	2	6	54	active	33.00	2026-11-25 20:30:45.376	2026-11-25 20:32:12.011	не учтён	1	\N
44c15998-abc4-43bf-a252-8fbf32cd8431	2	6	58	active	33.00	2026-11-25 20:30:45.495	2026-11-25 20:30:45.495	\N	1	\N
9f6b8bea-38c5-448e-bcde-5745ca428d85	2	6	59	active	33.00	2026-11-25 20:30:45.569	2026-11-25 20:30:45.569	\N	1	\N
7ed589cb-f8b4-4458-8a90-7d203531e83d	2	6	60	active	33.00	2026-11-25 20:30:45.612	2026-11-25 20:30:45.612	\N	1	\N
17f61f4a-b21e-4833-8b6c-47225eafd815	2	6	61	active	33.00	2026-11-25 20:30:45.644	2026-11-25 20:30:45.644	\N	1	\N
e329e439-d618-4d94-8087-8fe79905cea8	2	6	62	active	33.00	2026-11-25 20:30:45.679	2026-11-25 20:30:45.679	\N	1	\N
4cfd568c-917f-4856-90cb-3c6b173f45bb	2	6	63	active	33.00	2026-11-25 20:30:45.71	2026-11-25 20:30:45.71	\N	1	\N
5413e251-79bc-4b4a-879a-3437bc64fab9	2	6	64	active	33.00	2026-11-25 20:30:45.725	2026-11-25 20:30:45.725	\N	1	\N
\.


--
-- Data for Name: import_batches; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.import_batches (id, type, file_url, file_name, file_size, status, total_rows, success_rows, error_rows, warning_rows, errors, uploaded_by_id, uploaded_at, processed_at, confirmed_at, confirmed_by_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: import_rows; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.import_rows (id, batch_id, row_number, raw_data, parsed_data, status, error_message, error_field, entity_id, entity_type, created_at) FROM stdin;
\.


--
-- Data for Name: legal_debts; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.legal_debts (id, owner_id, garage_id, amount, period_from, period_to, court_case_number, court_date, status, notes, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: meter_replacements; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.meter_replacements (id, old_meter_id, new_meter_id, replaced_at, old_final_reading_t1, old_final_reading_t2, reason, performed_by_id, created_at) FROM stdin;
\.


--
-- Data for Name: meters; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.meters (id, garage_id, serial_number, metering_type, initial_reading_t1, initial_reading_t2, initial_reading_date, installed_at, removed_at, status, created_at) FROM stdin;
0326a32e-d950-4fac-b553-2d2285cd2777	a6ec5679-49ce-4367-9db5-76ceb183485a	112233	single	10.00	\N	2026-11-25 00:00:00	\N	\N	active	2026-11-25 20:35:25.62
10ae5897-5a86-48af-b9ed-95ac99d11c0b	26fdd902-0f50-4894-b1b9-af14107e7436	112234	single	5.00	\N	2026-11-25 00:00:00	\N	\N	active	2026-11-25 20:36:35.29
e6f39266-a852-4360-aac9-a5aa83502037	82ff7b56-9834-418d-a1ec-1653746c7692	123	single	100.00	\N	2026-11-25 00:00:00	\N	\N	active	2026-11-25 20:37:31.802
8eec3600-2607-40d3-864c-d10d1b08983b	a6ec5679-49ce-4367-9db5-76ceb183485a	112234455	single	125.00	\N	2026-11-30 00:00:00	\N	\N	active	2026-11-30 12:46:26.222
42325160-ca57-4908-ae29-d8d9e527a718	f739b58d-b734-45cf-bf18-dc463248b8d3	11122233	single	125.00	\N	2026-11-30 00:00:00	\N	\N	active	2026-11-30 12:47:10.247
\.


--
-- Data for Name: news; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.news (id, title, slug, excerpt, body, category, priority, status, requires_acknowledgement, published_at, expires_at, cover_url, author_id, created_at, updated_at) FROM stdin;
f088d249-2b2d-45b1-826d-1ec81526dee3	Новый онлайн сервис	novyy-onlayn-servis	Теперь можете заказать услуги электрика онлайн.	Мы запустили новый сервис. Теперь собственники могут заказать услугу по подключению гаража к сети ГСК или заменить счётчик сделав заявку в своём личном кабинете. Прямо с телефона зайдите в личный кабинет, создайте обращение Председателю и кратко опишите проблему. Ваша заявка будет направлена специалисту а администратор проследит её исполнение.  	announcements	normal	published	f	2026-11-30 20:45:03.994	\N	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	2026-11-30 20:45:03.999	2026-11-30 20:45:03.999
\.


--
-- Data for Name: news_acknowledgements; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.news_acknowledgements (id, news_id, user_id, acknowledged_at) FROM stdin;
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.notifications (id, user_id, type, channel, template_code, payload, status, sent_at, delivered_at, error_message, created_at) FROM stdin;
\.


--
-- Data for Name: owner_balances; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.owner_balances (owner_id, balance, debt_amount, advance_amount, pending_refund_amount, last_charge_at, last_payment_at, last_reconciled_at, updated_at) FROM stdin;
\.


--
-- Data for Name: owner_garage; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.owner_garage (id, owner_id, garage_id, ownership_type, share, started_at, ended_at) FROM stdin;
8b6fa92b-cc47-47b0-a467-b74539f11507	01ba6071-671b-4a21-90cb-43807269abba	26fdd902-0f50-4894-b1b9-af14107e7436	owner	1.00	2026-11-25 20:14:02.245	\N
25590b7f-18ad-4890-8ed2-8a415ae30a13	9f1c7cf9-b11b-4d8e-bd9d-ce3ae4ce3ddc	93ef2656-46e5-4dae-bfa9-9ba21d2aa2f6	owner	1.00	2026-11-25 20:14:03.313	\N
97146f38-cb08-4248-a723-99fd0d6a84bf	f92fafc3-27fc-46b8-80ce-5f2f1941934f	f739b58d-b734-45cf-bf18-dc463248b8d3	owner	1.00	2026-11-25 20:14:03.846	\N
9a205c39-b601-4b34-b3e3-4f691dc7c445	01ba6071-671b-4a21-90cb-43807269abba	a6ec5679-49ce-4367-9db5-76ceb183485a	owner	1.00	2026-11-25 19:53:02.29	2026-11-25 20:21:41.49
6053a797-3141-40ca-a603-0f5640f6911d	01ba6071-671b-4a21-90cb-43807269abba	a6ec5679-49ce-4367-9db5-76ceb183485a	owner	1.00	2026-11-25 20:21:41.537	\N
58b4fc59-c0c4-42c8-83aa-4500ccfac15a	649b6577-27f2-4b45-96c6-21a18302afe3	a36224f7-75d1-42c3-a4f2-e5464f5321a4	owner	1.00	2026-11-25 20:33:25.192	\N
\.


--
-- Data for Name: owners; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.owners (id, user_id, full_name, status, created_at, updated_at) FROM stdin;
9f1c7cf9-b11b-4d8e-bd9d-ce3ae4ce3ddc	ebcaf9d9-dbd0-48ea-949a-d841f1ea9dfb	Тетерин Виктор Николаевич	active	2026-11-25 20:14:03.245	2026-11-25 20:14:03.245
f92fafc3-27fc-46b8-80ce-5f2f1941934f	e2385921-6702-4b3d-9897-fcdea549149e	Илатовский Олег Юрьевич	active	2026-11-25 20:14:03.764	2026-11-25 20:14:03.764
01ba6071-671b-4a21-90cb-43807269abba	720e8494-2074-41f5-b324-e7b278c12e22	Иванов Иван Иванович 	active	2026-11-25 19:35:02.344	2026-11-25 20:21:41.469
649b6577-27f2-4b45-96c6-21a18302afe3	978f5ca1-7ffb-408f-ac58-a97db60e75f5	Коваленко Николай Николаевич	active	2026-11-25 20:33:24.861	2026-11-25 20:33:24.861
\.


--
-- Data for Name: payment_allocations; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.payment_allocations (id, payment_id, charge_id, amount, created_at) FROM stdin;
\.


--
-- Data for Name: payment_attempts; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.payment_attempts (id, charge_id, user_id, amount, provider, idempotency_key, provider_payment_id, status, webhook_payload, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.payments (id, charge_id, user_id, amount, payment_type, provider, provider_payment_id, status, paid_at, created_at, updated_at, receipt_url) FROM stdin;
\.


--
-- Data for Name: problem_garages; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.problem_garages (id, garage_id, type, severity, details, status, assigned_to_id, resolved_at, resolution_note, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: reading_attempts; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.reading_attempts (id, meter_id, period, user_id, entered_t1, entered_t2, previous_t1, previous_t2, calculated_consumption, reason, resolution, appeal_id, corrected_reading_id, created_at) FROM stdin;
\.


--
-- Data for Name: readings; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.readings (id, meter_id, period, reading_t1, reading_t2, photo_url, source, status, is_first, submitted_by_id, submitted_at, verified_by_id, verified_at, rejection_reason, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: receipts; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.receipts (id, number, payment_id, charge_id, user_id, amount, pdf_url, issued_at, created_at) FROM stdin;
\.


--
-- Data for Name: refund_requests; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.refund_requests (id, owner_id, payment_id, amount, reason, card_details, status, reviewed_by_id, reviewed_at, rejection_reason, provider_refund_id, processed_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: refunds; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.refunds (id, request_id, payment_id, owner_id, amount, provider, provider_refund_id, status, reason, created_by_id, processed_at, created_at) FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.sessions (id, user_id, token_hash, ip, user_agent, expires_at, last_activity_at, revoked_at, created_at) FROM stdin;
\.


--
-- Data for Name: tariff_sets; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.tariff_sets (id, name, payment_type, tariff_type, price_t1, price_t2, valid_from, valid_to, status, document_id, created_by_id, replaces_id, created_at, updated_at, unit) FROM stdin;
3d4eb68c-bc3b-4f0f-9a8f-43b5b90c1388	Электроэнергия 2025_11	electricity	single	9.75	\N	2025-11-01 00:00:00	2026-11-01 00:00:00	archived	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-25 20:51:09.472	2026-11-25 20:52:16.188	month
099e7150-df32-4219-a103-31284d568b2d	Членский взнос	membership_fee	single	5100.00	\N	2026-11-30 21:47:22.565	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:47:22.86	2026-11-30 21:47:22.86	unit
a320eb60-923a-4317-b330-bff97eba9963	Целевой взнос	targeted_fee	single	300.00	\N	2026-11-30 21:48:06.274	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:48:06.394	2026-11-30 21:48:06.394	unit
befffc7d-64c2-4863-992b-01a92f8f8904	Замена ПУ	meter_replacement	single	800.00	\N	2026-11-30 21:48:47.093	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:48:47.168	2026-11-30 21:48:47.168	unit
5bd36e3f-bd3f-425d-86b8-e22ce406ec9e	Заказ эвакуатора	tow_call	single	500.00	\N	2026-11-30 21:49:30.441	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:49:30.472	2026-11-30 21:49:30.472	unit
af852cd2-0a35-47ad-a85e-d05665e44e0f	Аренда подъёмника	lift_rent	single	300.00	\N	2026-11-30 21:49:46.753	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:49:46.786	2026-11-30 21:49:46.786	hour
855abe1b-c40a-428a-afc2-0601612c5c0a	Аренда бокса (сутки)	box_rent_daily	single	1500.00	\N	2026-11-30 21:50:28.996	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:50:29.237	2026-11-30 21:50:29.237	day
ae78f205-02e5-405e-a7cf-7280d046b5e4	Аренда бокса (месяц)	box_rent_month	single	12000.00	\N	2026-11-30 21:50:59.466	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:50:59.523	2026-11-30 21:50:59.523	month
341f1e93-57e2-46e1-aca9-6b587074c803	Электроэнергия 2026_10	electricity	single	11.00	\N	2026-11-01 00:00:00	2026-11-30 21:51:48.542	archived	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-25 20:52:16.504	2026-11-30 21:51:48.549	month
ca8ac82c-9e69-4456-9917-87bc43212e77	Электроэнергия	electricity	dual	11.00	5.00	2026-11-30 21:51:48.542	\N	active	\N	978f5ca1-7ffb-408f-ac58-a97db60e75f5	\N	2026-11-30 21:51:48.563	2026-11-30 21:51:48.563	month
\.


--
-- Data for Name: user_phones; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.user_phones (id, user_id, phone, status, confirmed_at, created_at) FROM stdin;
a96ba6c9-8c07-494a-91f3-1c1d95988473	978f5ca1-7ffb-408f-ac58-a97db60e75f5	+79007654321	confirmed	2026-11-25 19:35:02.049	2026-11-25 19:35:02.265
528a3a10-eef2-4175-90ae-d9b225cc9f65	3ed1df12-abac-4641-b694-d14352cede4e	+79007654322	confirmed	2026-11-25 19:35:02.317	2026-11-25 19:35:02.32
d220d565-6723-4bbe-99ea-26ebc4ff80a9	720e8494-2074-41f5-b324-e7b278c12e22	+79001234567	confirmed	2026-11-25 19:35:02.329	2026-11-25 19:35:02.332
9a16d3e6-9266-44d8-be8b-ba0717597423	862369b7-a95f-4032-ad5a-3f9183648069	+79007654323	confirmed	2026-11-25 20:00:06.394	2026-11-25 20:00:06.397
7909afcc-0027-42d0-94e8-13dc3fc231a0	ebcaf9d9-dbd0-48ea-949a-d841f1ea9dfb	+79002225566	confirmed	2026-11-25 20:14:03.077	2026-11-25 20:14:03.112
d69fa854-9a54-4c94-b0ae-e55d1875f442	e2385921-6702-4b3d-9897-fcdea549149e	+79001542637	confirmed	2026-11-25 20:14:03.662	2026-11-25 20:14:03.676
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: gsk_app
--

COPY public.users (id, phone, email, full_name, role, status, password_hash, last_login_at, created_at, updated_at, deleted_at) FROM stdin;
3ed1df12-abac-4641-b694-d14352cede4e	+79007654322	\N	Петрова Анна Сергеевна	accountant	active	$2a$12$iKHjqfDORTJwc6DRNTvzv.v5W0pI2jyfc6LWrJdjZSGj.Z1QWGrs6	2026-11-25 20:09:30.684	2026-11-25 19:35:02.32	2026-11-25 20:09:30.69	\N
ebcaf9d9-dbd0-48ea-949a-d841f1ea9dfb	+79002225566	\N	Тетерин Виктор Николаевич	owner	active	\N	\N	2026-11-25 20:14:03.112	2026-11-25 20:14:03.112	\N
720e8494-2074-41f5-b324-e7b278c12e22	+79001234567	\N	Иванов Иван Иванович 	owner	active	\N	\N	2026-11-25 19:35:02.332	2026-11-25 20:21:41.405	\N
e2385921-6702-4b3d-9897-fcdea549149e	+79001542637	\N	Илатовский Олег Юрьевич	owner	active	\N	2026-11-29 22:20:10.83	2026-11-25 20:14:03.676	2026-11-29 22:20:10.836	\N
862369b7-a95f-4032-ad5a-3f9183648069	+79007654323	\N	Николаев Николай Николаевич	electrician	active	$2a$12$GZp84igDPVmSjASRvISCJuVWk.DpA.A2o9BMVnu3gTwppOD1Pb/Ga	2026-11-30 12:30:17.314	2026-11-25 20:00:06.397	2026-11-30 12:30:17.325	\N
978f5ca1-7ffb-408f-ac58-a97db60e75f5	+79007654321	\N	Коваленко Николай Николаевич	chairman	active	$2a$12$iKHjqfDORTJwc6DRNTvzv.v5W0pI2jyfc6LWrJdjZSGj.Z1QWGrs6	2026-11-30 20:15:25.009	2026-11-25 19:35:02.265	2026-11-30 20:15:25.013	\N
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: ad_photos ad_photos_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.ad_photos
    ADD CONSTRAINT ad_photos_pkey PRIMARY KEY (id);


--
-- Name: adjustments adjustments_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.adjustments
    ADD CONSTRAINT adjustments_pkey PRIMARY KEY (id);


--
-- Name: ads ads_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.ads
    ADD CONSTRAINT ads_pkey PRIMARY KEY (id);


--
-- Name: appeals appeals_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.appeals
    ADD CONSTRAINT appeals_pkey PRIMARY KEY (id);


--
-- Name: audit_log audit_log_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.audit_log
    ADD CONSTRAINT audit_log_pkey PRIMARY KEY (id);


--
-- Name: auth_codes auth_codes_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.auth_codes
    ADD CONSTRAINT auth_codes_pkey PRIMARY KEY (id);


--
-- Name: charges charges_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.charges
    ADD CONSTRAINT charges_pkey PRIMARY KEY (id);


--
-- Name: cooperative_settings cooperative_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.cooperative_settings
    ADD CONSTRAINT cooperative_settings_pkey PRIMARY KEY (id);


--
-- Name: debt_settlement_payments debt_settlement_payments_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.debt_settlement_payments
    ADD CONSTRAINT debt_settlement_payments_pkey PRIMARY KEY (id);


--
-- Name: debt_settlement_proposals debt_settlement_proposals_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.debt_settlement_proposals
    ADD CONSTRAINT debt_settlement_proposals_pkey PRIMARY KEY (id);


--
-- Name: debt_settlements debt_settlements_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.debt_settlements
    ADD CONSTRAINT debt_settlements_pkey PRIMARY KEY (id);


--
-- Name: documents documents_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_pkey PRIMARY KEY (id);


--
-- Name: garage_balances garage_balances_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.garage_balances
    ADD CONSTRAINT garage_balances_pkey PRIMARY KEY (garage_id);


--
-- Name: garages garages_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.garages
    ADD CONSTRAINT garages_pkey PRIMARY KEY (id);


--
-- Name: import_batches import_batches_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.import_batches
    ADD CONSTRAINT import_batches_pkey PRIMARY KEY (id);


--
-- Name: import_rows import_rows_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.import_rows
    ADD CONSTRAINT import_rows_pkey PRIMARY KEY (id);


--
-- Name: legal_debts legal_debts_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.legal_debts
    ADD CONSTRAINT legal_debts_pkey PRIMARY KEY (id);


--
-- Name: meter_replacements meter_replacements_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.meter_replacements
    ADD CONSTRAINT meter_replacements_pkey PRIMARY KEY (id);


--
-- Name: meters meters_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.meters
    ADD CONSTRAINT meters_pkey PRIMARY KEY (id);


--
-- Name: news_acknowledgements news_acknowledgements_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.news_acknowledgements
    ADD CONSTRAINT news_acknowledgements_pkey PRIMARY KEY (id);


--
-- Name: news news_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.news
    ADD CONSTRAINT news_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: owner_balances owner_balances_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owner_balances
    ADD CONSTRAINT owner_balances_pkey PRIMARY KEY (owner_id);


--
-- Name: owner_garage owner_garage_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owner_garage
    ADD CONSTRAINT owner_garage_pkey PRIMARY KEY (id);


--
-- Name: owners owners_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owners
    ADD CONSTRAINT owners_pkey PRIMARY KEY (id);


--
-- Name: payment_allocations payment_allocations_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payment_allocations
    ADD CONSTRAINT payment_allocations_pkey PRIMARY KEY (id);


--
-- Name: payment_attempts payment_attempts_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payment_attempts
    ADD CONSTRAINT payment_attempts_pkey PRIMARY KEY (id);


--
-- Name: payments payments_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_pkey PRIMARY KEY (id);


--
-- Name: problem_garages problem_garages_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.problem_garages
    ADD CONSTRAINT problem_garages_pkey PRIMARY KEY (id);


--
-- Name: reading_attempts reading_attempts_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.reading_attempts
    ADD CONSTRAINT reading_attempts_pkey PRIMARY KEY (id);


--
-- Name: readings readings_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.readings
    ADD CONSTRAINT readings_pkey PRIMARY KEY (id);


--
-- Name: receipts receipts_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.receipts
    ADD CONSTRAINT receipts_pkey PRIMARY KEY (id);


--
-- Name: refund_requests refund_requests_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.refund_requests
    ADD CONSTRAINT refund_requests_pkey PRIMARY KEY (id);


--
-- Name: refunds refunds_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.refunds
    ADD CONSTRAINT refunds_pkey PRIMARY KEY (id);


--
-- Name: sessions sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT sessions_pkey PRIMARY KEY (id);


--
-- Name: tariff_sets tariff_sets_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.tariff_sets
    ADD CONSTRAINT tariff_sets_pkey PRIMARY KEY (id);


--
-- Name: user_phones user_phones_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.user_phones
    ADD CONSTRAINT user_phones_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: auth_codes_phone_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX auth_codes_phone_key ON public.auth_codes USING btree (phone);


--
-- Name: charges_garage_id_period_payment_type_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX charges_garage_id_period_payment_type_key ON public.charges USING btree (garage_id, period, payment_type);


--
-- Name: garages_row_block_number_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX garages_row_block_number_key ON public.garages USING btree ("row", block, number);


--
-- Name: meters_serial_number_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX meters_serial_number_key ON public.meters USING btree (serial_number);


--
-- Name: news_acknowledgements_news_id_user_id_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX news_acknowledgements_news_id_user_id_key ON public.news_acknowledgements USING btree (news_id, user_id);


--
-- Name: news_slug_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX news_slug_key ON public.news USING btree (slug);


--
-- Name: owners_user_id_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX owners_user_id_key ON public.owners USING btree (user_id);


--
-- Name: payment_attempts_idempotency_key_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX payment_attempts_idempotency_key_key ON public.payment_attempts USING btree (idempotency_key);


--
-- Name: payments_provider_payment_id_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX payments_provider_payment_id_key ON public.payments USING btree (provider_payment_id);


--
-- Name: readings_meter_id_period_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX readings_meter_id_period_key ON public.readings USING btree (meter_id, period);


--
-- Name: receipts_number_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX receipts_number_key ON public.receipts USING btree (number);


--
-- Name: refunds_provider_refund_id_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX refunds_provider_refund_id_key ON public.refunds USING btree (provider_refund_id);


--
-- Name: user_phones_phone_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX user_phones_phone_key ON public.user_phones USING btree (phone);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_phone_key; Type: INDEX; Schema: public; Owner: gsk_app
--

CREATE UNIQUE INDEX users_phone_key ON public.users USING btree (phone);


--
-- Name: ad_photos ad_photos_ad_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.ad_photos
    ADD CONSTRAINT ad_photos_ad_id_fkey FOREIGN KEY (ad_id) REFERENCES public.ads(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: appeals appeals_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.appeals
    ADD CONSTRAINT appeals_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: charges charges_garage_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.charges
    ADD CONSTRAINT charges_garage_id_fkey FOREIGN KEY (garage_id) REFERENCES public.garages(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: charges charges_meter_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.charges
    ADD CONSTRAINT charges_meter_id_fkey FOREIGN KEY (meter_id) REFERENCES public.meters(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: charges charges_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.charges
    ADD CONSTRAINT charges_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES public.owners(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: charges charges_reading_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.charges
    ADD CONSTRAINT charges_reading_id_fkey FOREIGN KEY (reading_id) REFERENCES public.readings(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: garage_balances garage_balances_garage_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.garage_balances
    ADD CONSTRAINT garage_balances_garage_id_fkey FOREIGN KEY (garage_id) REFERENCES public.garages(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: import_rows import_rows_batch_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.import_rows
    ADD CONSTRAINT import_rows_batch_id_fkey FOREIGN KEY (batch_id) REFERENCES public.import_batches(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: meter_replacements meter_replacements_new_meter_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.meter_replacements
    ADD CONSTRAINT meter_replacements_new_meter_id_fkey FOREIGN KEY (new_meter_id) REFERENCES public.meters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: meter_replacements meter_replacements_old_meter_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.meter_replacements
    ADD CONSTRAINT meter_replacements_old_meter_id_fkey FOREIGN KEY (old_meter_id) REFERENCES public.meters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: meters meters_garage_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.meters
    ADD CONSTRAINT meters_garage_id_fkey FOREIGN KEY (garage_id) REFERENCES public.garages(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: news_acknowledgements news_acknowledgements_news_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.news_acknowledgements
    ADD CONSTRAINT news_acknowledgements_news_id_fkey FOREIGN KEY (news_id) REFERENCES public.news(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: news news_author_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.news
    ADD CONSTRAINT news_author_id_fkey FOREIGN KEY (author_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: owner_balances owner_balances_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owner_balances
    ADD CONSTRAINT owner_balances_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES public.owners(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: owner_garage owner_garage_garage_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owner_garage
    ADD CONSTRAINT owner_garage_garage_id_fkey FOREIGN KEY (garage_id) REFERENCES public.garages(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: owner_garage owner_garage_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owner_garage
    ADD CONSTRAINT owner_garage_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES public.owners(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: owners owners_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.owners
    ADD CONSTRAINT owners_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: payment_allocations payment_allocations_charge_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payment_allocations
    ADD CONSTRAINT payment_allocations_charge_id_fkey FOREIGN KEY (charge_id) REFERENCES public.charges(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: payment_allocations payment_allocations_payment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payment_allocations
    ADD CONSTRAINT payment_allocations_payment_id_fkey FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: payments payments_charge_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_charge_id_fkey FOREIGN KEY (charge_id) REFERENCES public.charges(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: payments payments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: readings readings_meter_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.readings
    ADD CONSTRAINT readings_meter_id_fkey FOREIGN KEY (meter_id) REFERENCES public.meters(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: sessions sessions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_phones user_phones_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: gsk_app
--

ALTER TABLE ONLY public.user_phones
    ADD CONSTRAINT user_phones_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: pg_database_owner
--

GRANT ALL ON SCHEMA public TO gsk_app;


--
-- PostgreSQL database dump complete
--

\unrestrict Dyx0DbBlh4HPEtxLNzWdCvo4Wxts2HoDvu7304dxSnBmFeDVeT8SSO6jtV8EGjk

