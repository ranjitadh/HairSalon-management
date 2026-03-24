import BookingContent from "@/components/booking/BookingContent";
import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Book Your Appointment | Bali Luxe",
  description: "Schedule your luxury Balinese beauty experience. Select services, professionals, and pick your preferred time slot.",
};

export default async function BookingPage() {
  const supabase = await createClient();

  // Fetch real services
  const { data: services, error: serviceError } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true);

  // Fetch real stylists
  const { data: stylists, error: stylistError } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'stylist');

  if (serviceError || stylistError) {
    console.error('Error fetching booking data:', serviceError || stylistError);
  }

  return (
    <main className="container">
       <BookingContent 
          services={services || []} 
          stylists={stylists || []} 
       />
    </main>
  );
}
