-- CardScout V1. No card credentials are stored.
-- Currency is integer paise. Percentage discount_value is basis points (1000 = 10%).

create table if not exists public.banks (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(btrim(name)) > 0),
 slug text not null unique,
 is_placeholder boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.card_products (
 id uuid primary key default gen_random_uuid(),
 bank_id uuid not null references public.banks(id) on update cascade on delete restrict,
 name text not null check(length(btrim(name)) > 0),
 slug text not null,
 card_type text not null check(card_type in ('credit','debit')),
 network text,
 is_placeholder boolean not null default false,
 created_at timestamptz not null default now(),
 unique(bank_id,slug)
);
create table if not exists public.platforms (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(btrim(name)) > 0),
 slug text not null unique,
 base_url text not null check(base_url ~ '^https://'),
 is_active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.offers (
 id uuid primary key default gen_random_uuid(),
 platform_id uuid not null references public.platforms(id) on update cascade on delete restrict,
 card_product_id uuid not null references public.card_products(id) on update cascade on delete restrict,
 discount_type text not null check(discount_type in ('percentage','flat','cashback_percentage','cashback_flat')),
 discount_value integer not null check(discount_value > 0),
 cap_paise bigint check(cap_paise is null or cap_paise > 0),
 min_order_paise bigint not null default 0 check(min_order_paise >= 0),
 min_tickets integer not null default 0 check(min_tickets >= 0),
 monthly_limit integer check(monthly_limit is null or monthly_limit > 0),
 valid_from timestamptz not null,
 valid_to timestamptz,
 source_url text not null check(source_url ~ '^https?://' and length(btrim(source_url)) > 10),
 verified_at timestamptz not null,
 status text not null default 'draft' check(status in ('draft','active','paused','expired')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(valid_to is null or valid_to >= valid_from),
 check(discount_type not in ('percentage','cashback_percentage') or discount_value <= 10000)
);
comment on column public.offers.discount_value is 'Percentages: basis points (1000 = 10%). Flat discounts: paise.';
comment on column public.offers.verified_at is 'Timestamp of last human source verification.';

create table if not exists public.user_cards (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 card_product_id uuid not null references public.card_products(id) on update cascade on delete restrict,
 created_at timestamptz not null default now(),
 unique(user_id,card_product_id)
);

create index if not exists card_products_bank_idx on public.card_products(bank_id);
create index if not exists offers_lookup_idx on public.offers(platform_id,card_product_id,status,valid_from,valid_to);
create index if not exists offers_verified_idx on public.offers(verified_at desc);
create index if not exists user_cards_owner_idx on public.user_cards(user_id);

alter table public.banks enable row level security;
alter table public.card_products enable row level security;
alter table public.platforms enable row level security;
alter table public.offers enable row level security;
alter table public.user_cards enable row level security;

create policy "public reads non-placeholder banks" on public.banks for select to anon,authenticated using(is_placeholder=false);
create policy "public reads non-placeholder cards" on public.card_products for select to anon,authenticated using(is_placeholder=false);
create policy "public reads active platforms" on public.platforms for select to anon,authenticated using(is_active=true);
create policy "public reads verified active current offers" on public.offers for select to anon,authenticated using(
 status='active' and verified_at is not null and verified_at <= now() and valid_from <= now() and (valid_to is null or valid_to >= now())
);
create policy "users read own cards" on public.user_cards for select to authenticated using(auth.uid()=user_id);
create policy "users add own cards" on public.user_cards for insert to authenticated with check(auth.uid()=user_id);
create policy "users update own cards" on public.user_cards for update to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
create policy "users delete own cards" on public.user_cards for delete to authenticated using(auth.uid()=user_id);

grant select on public.banks,public.card_products,public.platforms,public.offers to anon,authenticated;
grant select,insert,update,delete on public.user_cards to authenticated;
revoke insert,update,delete on public.banks,public.card_products,public.platforms,public.offers from public,anon,authenticated;
revoke all on public.user_cards from public,anon;
grant select,insert,update,delete on public.offers to service_role;
