'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { VeritasRegistration } from '@/lib/supabase/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, AlertCircle } from 'lucide-react';

export function RegistrationDetails() {
  const [registrations, setRegistrations] = useState<VeritasRegistration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const { data, error: fetchError } = await supabase
          .from('veritas_registrations')
          .select('*')
          .order('created_at', { ascending: false });

        if (fetchError) {
          console.error('Fetch error:', fetchError);
          setError('Failed to load registration details. Please try again later.');
          return;
        }

        setRegistrations(data || []);
      } catch (err) {
        console.error('Error fetching registrations:', err);
        setError('An unexpected error occurred while loading registrations.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-divine-gold-dark animate-spin" />
        <span className="ml-3 text-gray-700 font-semibold">Loading registrations...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-300 rounded-lg p-6 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-red-800">Error</h3>
          <p className="text-red-700 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (registrations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No registrations found yet.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="bg-divine-gold-dark/10 border-divine-gold-dark/20">
            <TableHead className="text-divine-gold-dark font-bold">Name</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Email</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Phone</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">College</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">College Type</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Parish</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Home</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Fee Status</TableHead>
            <TableHead className="text-divine-gold-dark font-bold">Registered</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {registrations.map((registration, index) => (
            <TableRow
              key={registration.id}
              className={`border-divine-gold-dark/10 ${
                index % 2 === 0 ? 'bg-white' : 'bg-divine-white-soft'
              } hover:bg-divine-gold/5 transition-colors`}
            >
              <TableCell className="font-medium text-gray-900">{registration.name}</TableCell>
              <TableCell className="text-gray-700">{registration.email}</TableCell>
              <TableCell className="text-gray-700">{registration.phone_number}</TableCell>
              <TableCell className="text-gray-700">{registration.college}</TableCell>
              <TableCell className="text-gray-700">{registration.college_type}</TableCell>
              <TableCell className="text-gray-700">{registration.parish_name}</TableCell>
              <TableCell className="text-gray-700">{registration.home}</TableCell>
              <TableCell>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    registration.fee_status === 'Paid'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {registration.fee_status}
                </span>
              </TableCell>
              <TableCell className="text-gray-600 text-sm">
                {new Date(registration.created_at).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-6 text-center text-gray-600">
        <p className="text-sm">
          Total Registrations: <span className="font-bold text-divine-gold-dark">{registrations.length}</span>
        </p>
      </div>
    </div>
  );
}

