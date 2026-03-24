'use client';

import { useState } from 'react';
import Calendar from './Calendar';
import styles from './BookingContent.module.css';
import { format } from 'date-fns';
import { Check, Clock, User, Sparkles, Loader2 } from 'lucide-react';
import { createAppointment } from '@/app/booking/actions';
import { useRouter } from 'next/navigation';

interface BookingProps {
  services: any[];
  stylists: any[];
}

const TIME_SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export default function BookingContent({ services, stylists }: BookingProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [service, setService] = useState<any>(null);
  const [stylist, setStylist] = useState<any>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleConfirm = async () => {
    if (!service || !stylist || !date || !time) return;
    
    setIsSubmitting(true);
    setError(null);

    const scheduledAt = new Date(date);
    const [hours, minutes] = time.split(':');
    scheduledAt.setHours(parseInt(hours), parseInt(minutes));

    try {
      await createAppointment({
        serviceId: service.id,
        stylistId: stylist.id,
        scheduledAt: scheduledAt.toISOString(),
        totalPrice: service.price,
      });
      // Redirect happens in the action
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.steps}>
        <div className={`${styles.step} ${step >= 1 ? styles.activeStep : ""}`}>1. Service</div>
        <div className={`${styles.step} ${step >= 2 ? styles.activeStep : ""}`}>2. Professional</div>
        <div className={`${styles.step} ${step >= 3 ? styles.activeStep : ""}`}>3. When</div>
      </div>

      <div className={styles.content}>
        {error && <div className={styles.errorAlert}>{error}</div>}

        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className={styles.title}>Select <span className="text-gold">Service</span></h2>
            <div className={styles.grid}>
              {(services.length > 0 ? services : []).map((s) => (
                <div 
                   key={s.id} 
                   className={`${styles.item} glass-card ${service?.id === s.id ? styles.selectedItem : ""}`}
                   onClick={() => { setService(s); nextStep(); }}
                >
                  <div className={styles.itemHeader}>
                    <h3>{s.name}</h3>
                    <span className="text-gold">{s.price}K</span>
                  </div>
                  <p className={styles.itemInfo}><Clock size={14} /> {s.duration} MIN</p>
                </div>
              ))}
              {services.length === 0 && <p className={styles.prompt}>No services found. Run the seed.sql script.</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className={styles.title}>With <span className="text-gold">Whom?</span></h2>
            <div className={styles.grid}>
              {(stylists.length > 0 ? stylists : []).map((t) => (
                <div 
                   key={t.id} 
                   className={`${styles.item} glass-card ${stylist?.id === t.id ? styles.selectedItem : ""}`}
                   onClick={() => { setStylist(t); nextStep(); }}
                >
                  <div className={styles.itemHeader}>
                    <h3>{t.full_name}</h3>
                    <User size={18} className="text-gold" />
                  </div>
                  <p className={styles.itemInfo}>{t.bio || 'Bali Luxe Artisan'}</p>
                </div>
              ))}
              {stylists.length === 0 && <p className={styles.prompt}>No stylists found. Create a user with role 'stylist'.</p>}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className={styles.title}>Select <span className="text-gold">Date & Time</span></h2>
            <div className={styles.calendarLayout}>
              <div className={styles.calendarWrapper}>
                <Calendar selectedDate={date} onDateChange={(d) => setDate(d)} />
              </div>
              <div className={styles.timeWrapper}>
                {date ? (
                  <>
                    <h3>Available on {format(date, 'MMM do')}</h3>
                    <div className={styles.timeGrid}>
                      {TIME_SLOTS.map((slot) => (
                        <button 
                           key={slot} 
                           className={`${styles.timeSlot} ${time === slot ? styles.selectedTime : ""}`}
                           onClick={() => setTime(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className={styles.prompt}>Select a date to see available slots</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.summary}>
          {service && <span className={styles.summaryItem}><Sparkles size={14} /> {service.name}</span>}
          {stylist && <span className={styles.summaryItem}><User size={14} /> {stylist.full_name}</span>}
          {date && time && <span className={styles.summaryItem}><Clock size={14} /> {format(date, 'MMM do')} @ {time}</span>}
        </div>
        <div className={styles.actions}>
          {step > 1 && <button className="button button-outline" onClick={prevStep} disabled={isSubmitting}>Back</button>}
          {step === 3 && date && time && (
            <button className="button button-primary" onClick={handleConfirm} disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="animate-spin" size={16} /> Confirming...</> : "Confirm Booking"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
