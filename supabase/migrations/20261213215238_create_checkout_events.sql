/*
# Create checkout_events table (checkout funnel tracking)

1. New Tables
- `checkout_events`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `session_id` (text, not null) — random id generated per visitor session in the browser; groups all events from one ordering attempt
  - `step` (text, not null) — name of the step reached: menu, order, pickup, tip, payment, confirmed
  - `abandoned` (boolean, not null, default false) — true when the user left the flow without completing this step's path (final known step of an incomplete order)
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `checkout_events`.
- This prototype has no sign-in, so policies are scoped `TO anon, authenticated` (documented public data).
- Grant SELECT, INSERT to `anon` + `authenticated` so the Data API can write events and read the funnel counts.
- Four separate policies (SELECT, INSERT) using `(true)` because the table is intentionally shared/public for this prototype.

3. Notes
- Abandonment is derived by the app: when a session's last event is not `confirmed`, that last step row is updated to `abandoned = true` on page unload or when a new session starts.
- No user data, no PII: sessions are anonymous random ids.
*/

CREATE TABLE IF NOT EXISTS checkout_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  step text NOT NULL,
  abandoned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_checkout_events_session ON checkout_events (session_id);
CREATE INDEX IF NOT EXISTS idx_checkout_events_step ON checkout_events (step);

ALTER TABLE checkout_events ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON checkout_events TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read checkout events" ON checkout_events;
CREATE POLICY "Public can read checkout events"
ON checkout_events FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can insert checkout events" ON checkout_events;
CREATE POLICY "Public can insert checkout events"
ON checkout_events FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can update checkout events" ON checkout_events;
CREATE POLICY "Public can update checkout events"
ON checkout_events FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
