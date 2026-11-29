-- PLACEHOLDER catalogue rows only; public RLS excludes these.
insert into public.banks (name, slug, is_placeholder)
values
  ('PLACEHOLDER — HDFC Bank', 'placeholder-hdfc', true),
  ('PLACEHOLDER — ICICI Bank', 'placeholder-icici', true),
  ('PLACEHOLDER — SBI', 'placeholder-sbi', true)
on conflict (slug) do nothing;
