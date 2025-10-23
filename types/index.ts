export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  price: number;
  is_free: boolean;
  max_attendees: number;
  current_attendees: number;
  category: string;
  image_url?: string;
  organizer_id: string;
  status: 'draft' | 'published' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  wallet_balance: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  event_id?: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

export interface Ticket {
  id: string;
  user_id: string;
  event_id: string;
  purchase_date: string;
  qr_code: string;
  status: 'active' | 'used' | 'cancelled';
}
