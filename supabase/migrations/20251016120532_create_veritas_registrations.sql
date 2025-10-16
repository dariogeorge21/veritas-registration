/*
  # Create Veritas Event Registration System

  ## Overview
  This migration creates the registration system for the Veritas Jesus Youth Pala event,
  enabling secure collection and storage of participant registration data.

  ## Tables Created
  
  ### `veritas_registrations`
  Main registration table for storing all event participant information.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for each registration, auto-generated
  - `name` (text, required) - Full name of the participant
  - `email` (text, required, unique) - Email address for communication and duplicate prevention
  - `phone_number` (text, required) - Contact phone number in Indian format (10 digits)
  - `college` (text, required) - Name of the educational institution
  - `college_type` (text, required) - Type/category of college (Engineering, Arts & Science, etc.)
  - `parish_name` (text, required) - Parish the participant belongs to
  - `home` (text, required) - Location where participant lives
  - `fee_status` (text, required) - Payment status indicator (Paid or Unpaid)
  - `created_at` (timestamptz) - Timestamp when registration was created
  - `updated_at` (timestamptz) - Timestamp when registration was last modified

  ## Indexes
  - `idx_veritas_email` - For fast email lookups and duplicate checking
  - `idx_veritas_created_at` - For efficient chronological queries and reporting

  ## Security
  - Row Level Security (RLS) enabled on the table
  - Public insert policy allows anyone to register
  - Admin read policy for authenticated users to view registrations (you can customize this)

  ## Constraints
  - Email uniqueness ensures no duplicate registrations
  - Fee status CHECK constraint ensures only valid values ('Paid' or 'Unpaid')
  - All required fields have NOT NULL constraints

  ## Notes
  - The table uses UUID for primary keys for better scalability
  - Timestamps are stored with timezone information
  - Update trigger automatically maintains updated_at timestamp
*/

-- Create the veritas_registrations table
CREATE TABLE IF NOT EXISTS veritas_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  phone_number text NOT NULL,
  college text NOT NULL,
  college_type text NOT NULL,
  parish_name text NOT NULL,
  home text NOT NULL,
  fee_status text NOT NULL CHECK (fee_status IN ('Paid', 'Unpaid')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_veritas_email ON veritas_registrations(email);
CREATE INDEX IF NOT EXISTS idx_veritas_created_at ON veritas_registrations(created_at);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_veritas_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to call the function before updates
DROP TRIGGER IF EXISTS veritas_updated_at_trigger ON veritas_registrations;
CREATE TRIGGER veritas_updated_at_trigger
  BEFORE UPDATE ON veritas_registrations
  FOR EACH ROW
  EXECUTE FUNCTION update_veritas_updated_at();

-- Enable Row Level Security
ALTER TABLE veritas_registrations ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert registrations (public registration)
CREATE POLICY "Anyone can register for Veritas event"
  ON veritas_registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policy for authenticated users to read all registrations (admin access)
CREATE POLICY "Authenticated users can view registrations"
  ON veritas_registrations
  FOR SELECT
  TO authenticated
  USING (true);

-- Create policy for authenticated users to update registrations
CREATE POLICY "Authenticated users can update registrations"
  ON veritas_registrations
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);