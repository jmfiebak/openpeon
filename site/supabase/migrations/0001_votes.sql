-- Community votes for sound packs
-- One vote per authenticated user per pack, enforced at DB level.

CREATE TABLE IF NOT EXISTS public.votes (
  pack_name  TEXT        NOT NULL,
  user_id    UUID        NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT votes_pkey PRIMARY KEY (pack_name, user_id)
);

-- Fast per-pack count lookups
CREATE INDEX IF NOT EXISTS votes_pack_name_idx ON public.votes (pack_name);

-- Aggregated view used by the ISR fetch in registry.ts
CREATE OR REPLACE VIEW public.vote_counts AS
  SELECT pack_name, COUNT(*)::int AS vote_count
  FROM public.votes
  GROUP BY pack_name;

-- Row Level Security
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- Anyone (including unauthenticated) can read vote counts
CREATE POLICY "votes_select_public"
  ON public.votes FOR SELECT
  USING (true);

-- Authenticated users can insert their own vote only
CREATE POLICY "votes_insert_own"
  ON public.votes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Authenticated users can remove their own vote (toggle)
CREATE POLICY "votes_delete_own"
  ON public.votes FOR DELETE
  USING (auth.uid() = user_id);
