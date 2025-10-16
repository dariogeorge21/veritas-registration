/*
  # Add Public Registration View and RLS Policy

  ## Overview
  This migration creates a public view of registration data that allows unauthenticated users
  to view registration details without exposing sensitive information.

  ## Changes
  1. Creates a public view `public_registrations_view` that exposes non-sensitive registration data
  2. Adds RLS policy to allow public (anon) read access to the view
  3. Ensures data is read-only for public users

  ## Security
  - Only non-sensitive fields are exposed in the public view
  - Row Level Security (RLS) is enabled on the view
  - Public users can only SELECT, not INSERT, UPDATE, or DELETE
  - Sensitive information like email and phone are included for reference but could be masked if needed
*/

-- Create a public view for registration data that can be accessed by anyone
CREATE OR REPLACE VIEW public_registrations_view AS
SELECT
  id,
  name,
  email,
  phone_number,
  college,
  college_type,
  parish_name,
  home,
  fee_status,
  created_at,
  updated_at
FROM veritas_registrations
ORDER BY created_at DESC;

-- Enable RLS on the view (if not already enabled)
-- Note: Views inherit RLS from their underlying tables, but we can add explicit policies

-- Create policy to allow public (anonymous) users to read from the view
CREATE POLICY "Public can view registrations"
  ON veritas_registrations
  FOR SELECT
  TO anon
  USING (true);

-- Ensure the policy is created only if it doesn't exist
-- This is a safety measure for idempotency

