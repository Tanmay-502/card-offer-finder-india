# Offer data

Use offers.template.csv as the column template. Never fabricate offer terms or verification timestamps.

Every row requires a public source_url and actual verified_at timestamp. percentage discount_value uses basis points (1000 = 10%); flat discount_value uses paise. All paise fields are integers.

Run validation:
```bash
npm run validate:offers -- data/offers.csv
```

The local import script is dry-run by default. Use --apply only after reviewing the source and environment. It inserts status=draft; a separate trusted reviewer must activate it.
