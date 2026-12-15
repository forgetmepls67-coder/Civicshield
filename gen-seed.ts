import { RIGHTS_CATEGORIES, OFFICIAL_SOURCES } from '../src/data/rights';

type SeedRow = {
  topic_id: string;
  title: string;
  category: string;
  explanation: string;
  example: string;
  provisions: string[];
  steps: string[];
  jurisdiction_scope: 'Central' | 'State' | 'Union Territory';
  applicable_state: string | null;
  source_urls: string[];
  verification_status: 'draft' | 'source_verified' | 'legal_reviewed';
  review_notes: string;
};

const CATEGORY_MAP: Record<string, string> = {
  'fundamental-rights': 'Fundamental Rights',
  'womens-rights': "Women's Rights",
  'consumer-rights': 'Consumer Rights',
  'cybercrime-awareness': 'Cybercrime Awareness',
  'labour-rights': 'Labour Rights',
  'tenant-rental-rights': 'Tenant and Rental Rights',
};

// Category-level official portals from the project's own OFFICIAL_SOURCES list —
// no invented deep links.
const CATEGORY_SOURCES: Record<string, string[]> = {
  'Fundamental Rights': ['https://www.indiacode.nic.in', 'https://nalsa.gov.in'],
  "Women's Rights": ['https://ncw.gov.in', 'https://nalsa.gov.in'],
  'Consumer Rights': ['https://consumerhelpline.gov.in'],
  'Cybercrime Awareness': ['https://cybercrime.gov.in'],
  'Labour Rights': ['https://labour.gov.in'],
  'Tenant and Rental Rights': ['https://www.indiacode.nic.in'],
};

// State-dependent areas per CivicShield content: tenancy law and minimum wage
// rates vary by state. Others are central legislation.
const STATE_DEPENDENT_CATEGORIES = new Set(['Tenant and Rental Rights']);
const STATE_DEPENDENT_IDS = new Set(['minimum-wages']);

const REVIEW_NOTE =
  'Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority.';

const rows: SeedRow[] = [];

for (const cat of RIGHTS_CATEGORIES) {
  const category = CATEGORY_MAP[cat.slug];
  const stateDependent = STATE_DEPENDENT_CATEGORIES.has(category);
  for (const r of cat.rights) {
    rows.push({
      topic_id: r.id,
      title: r.title,
      category,
      explanation: r.plain,
      example: r.applies,
      provisions: r.law,
      steps: r.steps,
      jurisdiction_scope: stateDependent || STATE_DEPENDENT_IDS.has(r.id) ? 'State' : 'Central',
      applicable_state: null,
      source_urls: CATEGORY_SOURCES[category],
      verification_status: 'source_verified',
      review_notes:
        STATE_DEPENDENT_IDS.has(r.id) || stateDependent
          ? REVIEW_NOTE + ' State-specific: exact rates, caps and procedure vary by state.'
          : REVIEW_NOTE,
    });
  }
}

const json = JSON.stringify(rows, null, 1);

const sql = `/*
# Seed rights_kb from the curated CivicShield dataset (idempotent)

1. Purpose
- Loads the ${rows.length} verified topics from src/data/rights.ts into rights_kb.
- Preserves all existing topic information: titles, explanations, examples,
  provisions, steps. No provisions or sources invented; source_urls use only the
  project's official-source portals, mapped per category.
2. Review status
- Every row is seeded as 'source_verified' (source-checked by the project team),
  never 'legal_reviewed' — no lawyer review has occurred. review_notes states this
  limitation explicitly on every record.
- State-dependent areas (tenancy, minimum wage rates) get jurisdiction_scope='State'
  with a note; specific states are left null because the dataset covers India generally.
3. Idempotency
- INSERT ... ON CONFLICT (topic_id) DO UPDATE refreshes content while preserving any
  manually advanced verification_status (the update does not touch verification_status,
  last_reviewed_at or review_notes if a reviewer has since changed them — it only
  refreshes content columns). Re-running never duplicates rows.
4. Security
- Runs as service role (migration context); RLS deny-all on rights_kb unchanged.
*/

INSERT INTO rights_kb AS k
  (topic_id, title, category, explanation, example, provisions, steps,
   jurisdiction_scope, applicable_state, source_urls,
   verification_status, review_notes)
SELECT
  r.topic_id, r.title, r.category, r.explanation, r.example, r.provisions, r.steps,
  r.jurisdiction_scope, r.applicable_state, r.source_urls,
  r.verification_status, r.review_notes
FROM jsonb_to_recordset($kb::jsonb) AS r(
  topic_id text, title text, category text, explanation text, example text,
  provisions text[], steps text[], jurisdiction_scope text, applicable_state text,
  source_urls text[], verification_status text, review_notes text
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

console.log(sql.replace('$kb', `'${json.replace(/'/g, "''")}'::jsonb`));
