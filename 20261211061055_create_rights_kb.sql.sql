/*
# Legal knowledge base table for AI retrieval (RAG preparation)

1. New Tables
- `rights_kb`
  - `topic_id` (text, primary key) — stable slug, e.g. "security-deposit". Seeded from
    src/data/rights.ts ids; seeds reference rows by this stable value, never by generated uuid.
  - `title` (text, not null) — topic title.
  - `category` (text, not null) — one of the six CivicShield categories (check constraint).
  - `explanation` (text, not null) — plain-language explanation.
  - `example` (text, null) — practical "when does this apply" example.
  - `provisions` (text[], not null, default empty) — verified legal citations.
  - `steps` (text[], not null, default empty) — practical lawful steps.
  - `jurisdiction_scope` (text, not null, default 'Central') — 'Central', 'State' or 'Union Territory'.
  - `applicable_state` (text, null) — specific state/UT name when scope is not Central.
  - `source_urls` (text[], not null, default empty) — official government URLs only.
  - `verification_status` (text, not null, default 'draft') — 'draft' | 'source_verified' | 'legal_reviewed'.
  - `review_notes` (text, null) — reviewer notes / known limitations.
  - `last_reviewed_at` (timestamptz, null) — set only when a real review happens.
  - `search_tsv` (tsvector, null) — maintained by trigger from title/category/explanation/example/
    provisions/steps. (A generated column is not possible here: array_to_string is only STABLE,
    not IMMUTABLE.) Maintained automatically on INSERT/UPDATE by rights_kb_search_tsv_trigger.
  - `created_at` / `updated_at` (timestamptz, not null, default now; updated_at maintained by trigger).
2. Indexes
- Unique index on lower(title) within category to prevent duplicate topics.
- GIN index on `search_tsv` for keyword retrieval.
- BTree indexes on `category` and `verification_status`.
3. Security
- RLS enabled with ZERO policies: deny-all for anon/authenticated through the Data API.
- service_role receives SELECT only (the edge function retrieves records; nothing client-side
  writes or reads this table). service_role bypasses RLS but still needs the grant.
- No public write access: only future lawyer-review workflow (service-side) may update records.
4. Notes
- Full-text search uses the 'simple' dictionary (no English stemming assumptions for mixed
  Indian content); the edge function supplements with ILIKE keyword matching for
  Indian-language keywords that 'simple' does not stem.
- Seeds are marked 'source_verified' at most: content came from CivicShield's own curated,
  source-checked dataset, but no lawyer has reviewed it. Never 'legal_reviewed' automatically.
*/

CREATE TABLE IF NOT EXISTS rights_kb (
  topic_id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL CHECK (category IN (
    'Fundamental Rights',
    'Women''s Rights',
    'Consumer Rights',
    'Cybercrime Awareness',
    'Labour Rights',
    'Tenant and Rental Rights'
  )),
  explanation text NOT NULL,
  example text,
  provisions text[] NOT NULL DEFAULT '{}',
  steps text[] NOT NULL DEFAULT '{}',
  jurisdiction_scope text NOT NULL DEFAULT 'Central' CHECK (jurisdiction_scope IN ('Central', 'State', 'Union Territory')),
  applicable_state text,
  source_urls text[] NOT NULL DEFAULT '{}',
  verification_status text NOT NULL DEFAULT 'draft' CHECK (verification_status IN ('draft', 'source_verified', 'legal_reviewed')),
  review_notes text,
  last_reviewed_at timestamptz,
  search_tsv tsvector,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS rights_kb_search_tsv_idx ON rights_kb USING gin (search_tsv);
CREATE INDEX IF NOT EXISTS rights_kb_category_idx ON rights_kb (category);
CREATE INDEX IF NOT EXISTS rights_kb_verification_status_idx ON rights_kb (verification_status);
CREATE UNIQUE INDEX IF NOT EXISTS rights_kb_category_title_unique ON rights_kb (category, lower(title));

ALTER TABLE rights_kb ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON rights_kb TO service_role;

-- Maintain updated_at and search_tsv on INSERT/UPDATE.
CREATE OR REPLACE FUNCTION rights_kb_maintain()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  NEW.search_tsv :=
    setweight(to_tsvector('simple', coalesce(NEW.title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(NEW.category, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(NEW.explanation, '')), 'C') ||
    setweight(to_tsvector('simple', coalesce(NEW.example, '')), 'C') ||
    setweight(to_tsvector('simple', coalesce((SELECT string_agg(p, ' ') FROM unnest(NEW.provisions) p), '')), 'B') ||
    setweight(to_tsvector('simple', coalesce((SELECT string_agg(s, ' ') FROM unnest(NEW.steps) s), '')), 'D');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS rights_kb_maintain_trigger ON rights_kb;
CREATE TRIGGER rights_kb_maintain_trigger
  BEFORE INSERT OR UPDATE ON rights_kb
  FOR EACH ROW EXECUTE FUNCTION rights_kb_maintain();
