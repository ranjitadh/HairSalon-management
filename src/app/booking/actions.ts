'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function createAppointment(data: {
  serviceId: string;
  stylistId: string;
  scheduledAt: string;
  totalPrice: number;
}) {
  const supabase = await createClient();

  // Get current user
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('You must be logged in to book an appointment.');
  }

  const { error } = await supabase
    .from('appointments')
    .insert({
      customer_id: user.id,
      service_id: data.serviceId,
      stylist_id: data.stylistId,
      scheduled_at: data.scheduledAt,
      total_price: data.totalPrice,
      status: 'pending',
      payment_status: 'unpaid'
    });

  if (error) {
    console.error('Booking error:', error.message);
    throw new Error('Failed to create appointment: ' + error.message);
  }

  // Redirect to a success page or dashboard
  redirect('/dashboard?success=Your booking has been received!');
}
