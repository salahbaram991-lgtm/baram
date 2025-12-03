/*
  # Create contact_messages table

  ## Query Description:
  This query creates a table to store contact form submissions coming from the website.
  It enables Row Level Security (RLS) to allow anyone to send a message, but restricts reading messages to administrators only.

  ## Metadata:
  - Schema-Category: "Safe"
  - Impact-Level: "Low"
  - Requires-Backup: false
  - Reversible: true

  ## Structure Details:
  - Table: contact_messages
  - Columns: 
    - id (UUID, PK)
    - created_at (Timestamp)
    - name (Text)
    - email (Text)
    - phone (Text, Optional)
    - project_type (Text, Optional)
    - message (Text)
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  project_type TEXT,
  message TEXT NOT NULL
);

-- Enable RLS for security
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone (public/anon) to INSERT messages
CREATE POLICY "Allow public insertion" ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Restrict SELECT to service_role only (admins can view via dashboard)
-- This prevents public users from reading other people's messages
CREATE POLICY "Allow admin read access" ON public.contact_messages
  FOR SELECT
  TO service_role
  USING (true);
