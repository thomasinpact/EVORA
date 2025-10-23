/*
  # Création du système de gestion d'événements EVORA

  1. Nouvelles Tables
    - `profiles`
      - `id` (uuid, clé primaire, référence auth.users)
      - `email` (text)
      - `full_name` (text)
      - `avatar_url` (text, optionnel)
      - `wallet_balance` (numeric, par défaut 0)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `events`
      - `id` (uuid, clé primaire)
      - `title` (text)
      - `description` (text)
      - `date` (timestamptz)
      - `location` (text)
      - `price` (numeric, par défaut 0)
      - `is_free` (boolean, par défaut false)
      - `max_attendees` (integer)
      - `current_attendees` (integer, par défaut 0)
      - `category` (text)
      - `image_url` (text, optionnel)
      - `organizer_id` (uuid, référence profiles)
      - `status` (text, draft/published/cancelled)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `tickets`
      - `id` (uuid, clé primaire)
      - `user_id` (uuid, référence profiles)
      - `event_id` (uuid, référence events)
      - `purchase_date` (timestamptz)
      - `qr_code` (text)
      - `status` (text, active/used/cancelled)
      - `created_at` (timestamptz)
    
    - `transactions`
      - `id` (uuid, clé primaire)
      - `user_id` (uuid, référence profiles)
      - `event_id` (uuid, optionnel, référence events)
      - `amount` (numeric)
      - `type` (text, credit/debit)
      - `description` (text)
      - `status` (text, pending/completed/failed)
      - `created_at` (timestamptz)

  2. Sécurité
    - Activation de RLS sur toutes les tables
    - Politiques pour permettre aux utilisateurs de :
      - Lire leur propre profil et ceux des autres
      - Mettre à jour uniquement leur propre profil
      - Créer et gérer leurs propres événements
      - Acheter des tickets pour les événements
      - Voir leurs propres transactions

  3. Notes importantes
    - Les soldes de portefeuille sont gérés avec précision (numeric)
    - Les statuts sont définis pour une gestion claire du cycle de vie
    - Les contraintes de clés étrangères assurent l'intégrité référentielle
    - Les timestamps sont automatiquement gérés
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  avatar_url text,
  wallet_balance numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  date timestamptz NOT NULL,
  location text NOT NULL,
  price numeric DEFAULT 0,
  is_free boolean DEFAULT false,
  max_attendees integer NOT NULL,
  current_attendees integer DEFAULT 0,
  category text NOT NULL,
  image_url text,
  organizer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  purchase_date timestamptz DEFAULT now(),
  qr_code text NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'used', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, event_id)
);

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_id uuid REFERENCES events(id) ON DELETE SET NULL,
  amount numeric NOT NULL,
  type text NOT NULL CHECK (type IN ('credit', 'debit')),
  description text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Anyone can read published events"
  ON events FOR SELECT
  TO authenticated
  USING (status = 'published' OR organizer_id = auth.uid());

CREATE POLICY "Users can create events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = organizer_id);

CREATE POLICY "Users can update own events"
  ON events FOR UPDATE
  TO authenticated
  USING (auth.uid() = organizer_id)
  WITH CHECK (auth.uid() = organizer_id);

CREATE POLICY "Users can delete own events"
  ON events FOR DELETE
  TO authenticated
  USING (auth.uid() = organizer_id);

CREATE POLICY "Users can read own tickets"
  ON tickets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can purchase tickets"
  ON tickets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_events_organizer ON events(organizer_id);
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);
CREATE INDEX IF NOT EXISTS idx_tickets_user ON tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_tickets_event ON tickets(event_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user ON transactions(user_id);
