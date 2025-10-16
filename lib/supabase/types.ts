export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      veritas_registrations: {
        Row: {
          id: string
          name: string
          email: string
          phone_number: string
          college: string
          college_type: string
          parish_name: string
          home: string
          fee_status: 'Paid' | 'Unpaid'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone_number: string
          college: string
          college_type: string
          parish_name: string
          home: string
          fee_status: 'Paid' | 'Unpaid'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone_number?: string
          college?: string
          college_type?: string
          parish_name?: string
          home?: string
          fee_status?: 'Paid' | 'Unpaid'
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

export type VeritasRegistration = Database['public']['Tables']['veritas_registrations']['Row'];
export type VeritasRegistrationInsert = Database['public']['Tables']['veritas_registrations']['Insert'];
