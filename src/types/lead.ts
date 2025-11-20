export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface Lead {
  id: string;
  name: string;
  firm_name: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  phone: string | null;
  website: string | null;
  email: string | null;
  owner_name: string | null;
  has_website: boolean;
  lighthouse_score: number | null;
  mobile_screenshot_url: string | null;
  desktop_screenshot_url: string | null;
  priority: Priority;
  email_sent: boolean;
  replied: boolean;
  notes: string | null;
  created_at: string;
}