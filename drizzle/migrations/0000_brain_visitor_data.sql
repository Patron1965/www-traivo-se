CREATE TABLE public.brain_conversations (
  id uuid PRIMARY KEY,
  language text NOT NULL DEFAULT 'sv' CHECK (language IN ('sv','en')),
  site_url text,
  messages jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX brain_conversations_created_at_idx ON public.brain_conversations (created_at DESC);
GRANT ALL ON public.brain_conversations TO service_role;
ALTER TABLE public.brain_conversations ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.brain_route_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid,
  language text NOT NULL DEFAULT 'sv' CHECK (language IN ('sv','en')),
  start_address text,
  objects jsonb NOT NULL DEFAULT '[]'::jsonb,
  result jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX brain_route_requests_created_at_idx ON public.brain_route_requests (created_at DESC);
CREATE INDEX brain_route_requests_visitor_id_idx ON public.brain_route_requests (visitor_id);
GRANT ALL ON public.brain_route_requests TO service_role;
ALTER TABLE public.brain_route_requests ENABLE ROW LEVEL SECURITY;