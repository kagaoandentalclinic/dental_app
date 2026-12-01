import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import portalClient from '../api/portalClient';
import DateTimePicker from '../components/DateTimePicker';
import { formatLongDate, formatSlotLabel } from '../utils/bookingTime';

const SERVICES = ['Checkup', 'Cleaning', 'Extraction', 'Braces Consultation', 'Tooth Filling', 'Root Canal', 'Whitening', 'Other'];
const START_HOUR = 8;
const END_HOUR = 18;
const DEFAULT_TIME = '09:00';
const DEFAULT_DURATION_MINUTES = 60;

function isSundayDate(dateText) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateText || ''))) return false;
    return new Date(`${dateText}T12:00:00`).getDay() === 0;
}

export default function PortalBook() {
    const [form, setForm] = useState({
        preferred_date: '',
        preferred_time: DEFAULT_TIME,
        service: 'Checkup',
        notes: '',
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [bookedIntervals, setBookedIntervals] = useState([]);

    const timeSlots = useMemo(() => {
        const slots = [];
        for (let hour = START_HOUR; hour < END_HOUR; hour += 1) {
            slots.push(`${String(hour).padStart(2, '0')}:00`);
            slots.push(`${String(hour).padStart(2, '0')}:30`);
        }
        return slots;
    }, []);

    useEffect(() => {
        if (!form.preferred_date) {
            setBookedIntervals([]);
            return;
        }
        if (isSundayDate(form.preferred_date)) {
            setBookedIntervals([]);
            return;
        }

        let active = true;
        setLoadingSlots(true);

        const dayStart = new Date(`${form.preferred_date}T00:00:00`);
        const dayEnd = new Date(`${form.preferred_date}T23:59:59`);
        const params = new URLSearchParams({
            start: dayStart.toISOString(),
            end: dayEnd.toISOString(),
        });

        portalClient.get(`/portal/booked-times?${params.toString()}`)
            .then((res) => {
                if (active) {
                    setBookedIntervals(res.data || []);
                }
            })
            .catch(() => {
                if (active) {
                    setBookedIntervals([]);
                }
            })
            .finally(() => {
                if (active) {
                    setLoadingSlots(false);
                }
            });

        return () => {
            active = false;
        };
    }, [form.preferred_date]);

    const isSlotTaken = (slotTime) => {
        const [hour, minute] = String(slotTime || '').split(':').map(Number);
        const slotStart = hour * 60 + minute;
        const slotEnd = slotStart + DEFAULT_DURATION_MINUTES;

        return bookedIntervals.some(({ appointment_date, duration_minutes }) => {
            const bookedDate = new Date(appointment_date);
            const bookedStart = bookedDate.getHours() * 60 + bookedDate.getMinutes();
            const bookedEnd = bookedStart + Number(duration_minutes || 60);
            return slotStart < bookedEnd && slotEnd > bookedStart;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        if (isSundayDate(form.preferred_date)) {
            setError('Sunday bookings are unavailable. Please choose Monday to Saturday.');
            setLoading(false);
            return;
        }
        if (form.preferred_date && isSlotTaken(form.preferred_time)) {
            setError('That time slot is already taken for the selected duration.');
            setLoading(false);
            return;
        }
        try {
            const res = await portalClient.post('/portal/book', form);
            setMessage(res.data.message || 'Your appointment request has been sent!');
            setForm({
                preferred_date: '',
                preferred_time: DEFAULT_TIME,
                service: 'Checkup',
                notes: '',
            });
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send appointment request');
        } finally {
            setLoading(false);
        }
    };

    const handleDateChange = (value) => {
        setMessage('');
        if (isSundayDate(value)) {
            setBookedIntervals([]);
            setError('Sunday bookings are unavailable. Please choose Monday to Saturday.');
            setForm((f) => ({ ...f, preferred_date: '', preferred_time: DEFAULT_TIME }));
            return;
        }

        setError('');
        setForm((f) => ({ ...f, preferred_date: value, preferred_time: DEFAULT_TIME }));
    };

    const slotOptions = timeSlots.map((value) => ({ value, taken: isSlotTaken(value) }));
    const selectedSlotOpen = Boolean(form.preferred_date)
        && slotOptions.some(slot => slot.value === form.preferred_time && !slot.taken);
    const summary = form.preferred_date
        ? `${formatLongDate(form.preferred_date)}${selectedSlotOpen ? ` · ${formatSlotLabel(form.preferred_time)}` : ''} · ${form.service}`
        : 'Choose a day and a time';

    return (
        <div className="max-w-5xl space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-3xl font-semibold text-text-primary">Book a visit</h2>
                    <p className="mt-1 text-lg text-text-secondary">Choose a service, a day and a time. The clinic confirms every request by text.</p>
                </div>
                <Link to="/portal/dashboard" className="btn-secondary w-full sm:w-auto">Back to home</Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <fieldset className="card">
                    <legend className="text-lg font-semibold mb-3">What do you need?</legend>
                    <div className="flex flex-wrap gap-2">
                        {SERVICES.map(service => {
                            const active = form.service === service;
                            return (
                                <button
                                    key={service}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setForm(f => ({ ...f, service }))}
                                    className={`min-h-[44px] px-4 rounded-md text-base transition-colors duration-150 ${
                                        active
                                            ? 'border-2 border-primary bg-primary-50 text-primary font-semibold'
                                            : 'border border-slate-200 bg-white text-text-primary font-medium hover:border-primary-200'
                                    }`}
                                >
                                    {service}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                <div className="space-y-2">
                    <DateTimePicker
                        date={form.preferred_date}
                        onDateChange={handleDateChange}
                        time={form.preferred_time}
                        onTimeChange={(value) => setForm(f => ({ ...f, preferred_time: value }))}
                        slots={slotOptions}
                        loadingSlots={loadingSlots}
                        isDayClosed={isSundayDate}
                        closedLabel="clinic closed"
                    />
                    <p className="text-sm text-slate-500">The clinic is open Monday to Saturday.</p>
                </div>

                <div className="card">
                    <label htmlFor="booking-notes" className="form-label">
                        Notes for the dentist <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <textarea
                        id="booking-notes"
                        rows="3"
                        maxLength={500}
                        placeholder="e.g. Tooth hurts when drinking cold water"
                        className="form-textarea"
                        value={form.notes}
                        onChange={(e) => setForm(f => ({ ...f, notes: e.target.value }))}
                    />
                    <p className="form-help text-right">{form.notes.length} / 500</p>
                </div>

                {error && <div role="alert" className="alert-danger">{error}</div>}
                {message && <div role="status" className="alert-success">{message}</div>}

                <div className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-base font-semibold text-text-primary">{summary}</p>
                    <button
                        type="submit"
                        disabled={loading || !selectedSlotOpen}
                        className="btn-primary w-full sm:w-auto min-h-[52px] px-6 text-lg"
                    >
                        {loading ? 'Sending…' : 'Send request'}
                    </button>
                </div>
            </form>
        </div>
    );
}
