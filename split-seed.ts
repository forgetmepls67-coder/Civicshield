import fs from 'node:fs';

const template = fs.readFileSync('/home/project/.tmp_seed.sql', 'utf8');
const start = template.indexOf("jsonb_to_recordset('") + "jsonb_to_recordset('".length;
const end = template.indexOf("'::jsonb::jsonb)", start);
type Row = {
  topic_id: string; title: string; category: string; explanation: string;
  example: string; provisions: string[]; steps: string[];
};
const rows: Row[] = JSON.parse(template.slice(start, end));

const slim = rows.map((r) => ({
  topic_id: r.topic_id,
  title: r.title,
  category: r.category,
  explanation: r.explanation,
  example: r.example,
  provisions: r.provisions,
  steps: r.steps,
}));

const sqlFor = (rows: unknown[], part: number, label: string) => {
  const json = JSON.stringify(rows);
  return `/*
# Seed rights_kb, part ${part} of 2 (idempotent)

1. Purpose
- Loads the ${label} verified topics from src/data/rights.ts into rights_kb.
- Constant columns are derived in SQL: verification_status is always 'source_verified'
  (source-checked by the project team, never auto-marked legal_reviewed); source_urls
  are the per-category official portals; jurisdiction_scope is 'State' for tenancy and
  minimum-wage topics, 'Central' otherwise; review_notes states the no-lawyer-review
  limitation on every row.
2. Idempotency
- INSERT ... ON CONFLICT (topic_id) DO UPDATE refreshes content while preserving any
  manually advanced verification_status. Re-running never duplicates rows.
3. Security
- Runs as service role (migration context); RLS deny-all on rights_kb unchanged.
*/

INSERT INTO rights_kb AS k
  (topic_id, title, category, explanation, example, provisions, steps,
   jurisdiction_scope, applicable_state, source_urls,
   verification_status, review_notes)
SELECT
  r.topic_id, r.title, r.category, r.explanation, r.example, r.provisions, r.steps,
  CASE WHEN r.category = 'Tenant and Rental Rights' OR r.topic_id = 'minimum-wages'
       THEN 'State' ELSE 'Central' END,
  NULL,
  CASE r.category
    WHEN 'Fundamental Rights' THEN ARRAY['https://www.indiacode.nic.in','https://nalsa.gov.in']
    WHEN 'Women''s Rights' THEN ARRAY['https://ncw.gov.in','https://nalsa.gov.in']
    WHEN 'Consumer Rights' THEN ARRAY['https://consumerhelpline.gov.in']
    WHEN 'Cybercrime Awareness' THEN ARRAY['https://cybercrime.gov.in']
    WHEN 'Labour Rights' THEN ARRAY['https://labour.gov.in']
    WHEN 'Tenant and Rental Rights' THEN ARRAY['https://www.indiacode.nic.in']
  END,
  'source_verified',
  'Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority.'
  || CASE WHEN r.category = 'Tenant and Rental Rights' OR r.topic_id = 'minimum-wages'
     THEN E'\n\nState-specific: exact rates, caps and procedure vary by state.' ELSE '' END
FROM jsonb_to_recordset($kb$${json}$kb$::jsonb) AS r(
  topic_id text, title text, category text, explanation text, example text,
  provisions text[], steps text[]
)
ON CONFLICT (topic_id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  explanation = EXCLUDED.explanation,
  example = EXCLUDED.example,
  provisions = EXCLUDED.provisions,
  steps = EXCLUDED.steps,
  jurisdiction_scope = EXCLUDED.jurisdiction_scope,
  applicable_state = EXCLUDED.applicable_state,
  source_urls = EXCLUDED.source_urls,
  review_notes = CASE
    WHEN k.verification_status = 'legal_reviewed' THEN k.review_notes
    ELSE EXCLUDED.review_notes
  END,
  verification_status = CASE
    WHEN k.verification_status = 'legal_reviewed' THEN k.verification_status
    ELSE EXCLUDED.verification_status
  END,
  last_reviewed_at = k.last_reviewed_at;
`;
};

fs.writeFileSync('/home/project/.tmp_part1.sql', sqlFor(slim.slice(0, 17), 1, 'first 17 of 33'));
fs.writeFileSync('/home/project/.tmp_part2.sql', sqlFor(slim.slice(17), 2, 'remaining 16 of 33'));
console.log('written', slim.length);
