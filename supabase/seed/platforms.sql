insert into public.platforms (name, slug, base_url, is_active)
values
  ('Amazon', 'amazon', 'https://www.amazon.in', true),
  ('Flipkart', 'flipkart', 'https://www.flipkart.com', true),
  ('BookMyShow', 'bookmyshow', 'https://in.bookmyshow.com', true),
  ('District', 'district', 'https://www.district.in', true)
on conflict (slug) do update set name = excluded.name, base_url = excluded.base_url;
