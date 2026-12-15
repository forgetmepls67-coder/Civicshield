/*
# Rate limiting table for the AI assistant edge function

1. New Tables
- `ai_request_log`
  - `id` (uuid, primary key, auto-generated)
  - `client_hash` (text, not null) — salted hash of the caller's IP; raw IPs are never stored
  - `created_at` (timestamptz, not null, default now)
2. Security
- RLS enabled on `ai_request_log` (defence in depth; the edge function uses the service role).
- No anon/authenticated policies: clients cannot read or write this table through the Data API.
- `service_role` receives INSERT, SELECT and DELETE (it bypasses RLS but NOT grants), which is all
  the edge function uses to record a request and count requests in the current window.
3. Notes
- The edge function counts rows per client_hash in a sliding 60-second window and deletes rows
  older than 1 hour opportunistically. No personally identifying data is stored.
*/

CREATE TABLE IF NOT EXISTS ai_request_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS ai_request_log_client_hash_created_at_idx
  ON ai_request_log (client_hash, created_at);

ALTER TABLE ai_request_log ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT, DELETE ON ai_request_log TO service_role;
