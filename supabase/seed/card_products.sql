-- PLACEHOLDER variants only; replace with reviewed catalogue records before real use.
insert into public.card_products (bank_id, name, slug, card_type, network, is_placeholder)
select b.id, v.name, v.slug, v.card_type, v.network, true
from public.banks b
join (values
  ('placeholder-hdfc', 'PLACEHOLDER — HDFC credit variant', 'placeholder-credit', 'credit', 'PLACEHOLDER'),
  ('placeholder-icici', 'PLACEHOLDER — ICICI debit variant', 'placeholder-debit', 'debit', 'PLACEHOLDER'),
  ('placeholder-sbi', 'PLACEHOLDER — SBI credit variant', 'placeholder-credit', 'credit', 'PLACEHOLDER')
) as v(bank_slug, name, slug, card_type, network) on b.slug = v.bank_slug
on conflict (bank_id, slug) do nothing;
